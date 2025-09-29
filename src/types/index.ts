export interface CandidateProfile {
  fullName: string;
  email: string;
  phone: string;
  currentLocation: string;
  educationLevel: string;
  skills: string[];
  sectorInterests: string[];
  preferredLocations: string[];
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  sector: string;
  location: string;
  duration: number;
  stipend: number;
  description: string;
  skillsRequired: string[];
  educationLevel: string[];
  applyUrl: string;
}

export interface RecommendationResponse {
  recommendations: Internship[];
  totalMatches: number;
}