import React, { useState } from 'react';
import { User, GraduationCap, Briefcase, Target, MapPin, Send } from 'lucide-react';
import { CandidateProfile } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface CandidateFormProps {
  onSubmit: (profile: CandidateProfile) => void;
  loading: boolean;
}

const CandidateForm: React.FC<CandidateFormProps> = ({ onSubmit, loading }) => {
  const { t } = useLanguage();
  
  const [profile, setProfile] = useState<CandidateProfile>({
    fullName: '',
    email: '',
    phone: '',
    currentLocation: '',
    educationLevel: '',
    skills: [],
    sectorInterests: [],
    preferredLocations: []
  });

  const educationLevels = [
    'undergraduate',
    'graduate', 
    'postgraduate',
    'diploma',
    'doctorate'
  ];

  const skillsList = [
    'javascript', 'python', 'react', 'nodejs', 'dataAnalysis', 'msExcel',
    'socialMedia', 'contentCreation', 'customerService', 'finance',
    'healthcare', 'agriculture', 'research', 'writing', 'communication',
    'marketing', 'sales', 'teaching', 'design', 'photography'
  ];

  const sectors = [
    'informationTechnology',
    'bankingFinance',
    'healthcareSector',
    'mediaEntertainment',
    'agricultureSector',
    'government'
  ];

  const locations = [
    'delhi', 'mumbai', 'bangalore', 'chennai', 'kolkata', 'hyderabad',
    'pune', 'jaipur', 'lucknow', 'bhopal', 'patna', 'guwahati',
    'bhubaneswar', 'chandigarh', 'gandhinagar'
  ];

  const handleSkillToggle = (skill: string) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleSectorToggle = (sector: string) => {
    setProfile(prev => ({
      ...prev,
      sectorInterests: prev.sectorInterests.includes(sector)
        ? prev.sectorInterests.filter(s => s !== sector)
        : [...prev.sectorInterests, sector]
    }));
  };

  const handleLocationToggle = (location: string) => {
    setProfile(prev => ({
      ...prev,
      preferredLocations: prev.preferredLocations.includes(location)
        ? prev.preferredLocations.filter(l => l !== location)
        : [...prev.preferredLocations, location]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(profile);
  };

  const isFormValid = profile.fullName && profile.email && profile.phone && 
                     profile.currentLocation && profile.educationLevel &&
                     profile.skills.length > 0 && profile.sectorInterests.length > 0 &&
                     profile.preferredLocations.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('findInternship')}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t('fillProfile')}</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-8">
          {/* Personal Information */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <User className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">{t('personalInfo')}</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('fullName')} *
                </label>
                <input
                  type="text"
                  required
                  value={profile.fullName}
                  onChange={(e) => setProfile(prev => ({ ...prev, fullName: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder={t('enterName')}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('email')} *
                </label>
                <input
                  type="email"
                  required
                  value={profile.email}
                  onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder={t('enterEmail')}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('phone')} *
                </label>
                <input
                  type="tel"
                  required
                  value={profile.phone}
                  onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder={t('enterPhone')}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('currentLocation')} *
                </label>
                <select
                  required
                  value={profile.currentLocation}
                  onChange={(e) => setProfile(prev => ({ ...prev, currentLocation: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="">{t('selectLocation')}</option>
                  {locations.map(location => (
                    <option key={location} value={location}>{t(location)}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Education Level */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <GraduationCap className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">{t('educationLevel')}</h2>
            </div>
            
            <select
              required
              value={profile.educationLevel}
              onChange={(e) => setProfile(prev => ({ ...prev, educationLevel: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">{t('selectEducation')}</option>
              {educationLevels.map(level => (
                <option key={level} value={level}>{t(level)}</option>
              ))}
            </select>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <Briefcase className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">{t('skills')}</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {skillsList.map(skill => (
                <label key={skill} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.skills.includes(skill)}
                    onChange={() => handleSkillToggle(skill)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{t(skill)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Sector Interests */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <Target className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">{t('sectorInterests')}</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {sectors.map(sector => (
                <label key={sector} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.sectorInterests.includes(sector)}
                    onChange={() => handleSectorToggle(sector)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{t(sector)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Preferred Locations */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <MapPin className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">{t('preferredLocations')}</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {locations.map(location => (
                <label key={location} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.preferredLocations.includes(location)}
                    onChange={() => handleLocationToggle(location)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{t(location)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={!isFormValid || loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>{t('getRecommendations')}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CandidateForm;