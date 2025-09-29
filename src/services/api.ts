import { CandidateProfile, Internship, RecommendationResponse } from '../types';
import internshipsData from '../data/internships.json';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock recommendation algorithm
export const getRecommendations = async (profile: CandidateProfile): Promise<RecommendationResponse> => {
  await delay(1500); // Simulate API call

  const internships = internshipsData as Internship[];
  
  // Score each internship based on candidate profile
  const scoredInternships = internships.map(internship => {
    let score = 0;
    
    // Education level compatibility (40% weight)
    if (internship.educationLevel.includes(profile.educationLevel)) {
      score += 40;
    }
    
    // Skills match (30% weight)
    const skillMatches = internship.skillsRequired.filter(skill => 
      profile.skills.some(candidateSkill => 
        candidateSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(candidateSkill.toLowerCase())
      )
    ).length;
    
    if (skillMatches > 0) {
      score += (skillMatches / internship.skillsRequired.length) * 30;
    }
    
    // Sector interest match (20% weight)
    const sectorMatch = profile.sectorInterests.some(interest => {
      const sectorMapping: { [key: string]: string } = {
        'informationTechnology': 'Information Technology',
        'bankingFinance': 'Banking & Finance',
        'healthcareSector': 'Healthcare',
        'mediaEntertainment': 'Media & Entertainment',
        'agricultureSector': 'Agriculture',
        'government': 'Government'
      };
      return sectorMapping[interest] === internship.sector;
    });
    
    if (sectorMatch) {
      score += 20;
    }
    
    // Location preference match (10% weight)
    const locationMatch = profile.preferredLocations.some(location => 
      internship.location.toLowerCase() === location.toLowerCase()
    );
    
    if (locationMatch) {
      score += 10;
    }
    
    return { ...internship, score };
  });
  
  // Sort by score and return top 5
  const recommendations = scoredInternships
    .filter(internship => internship.score > 20) // Minimum threshold
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(({ score, ...internship }) => internship);
  
  return {
    recommendations,
    totalMatches: recommendations.length
  };
};