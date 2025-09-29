import React from 'react';
import { ArrowLeft, MapPin, Clock, DollarSign, Building, ExternalLink, CheckCircle } from 'lucide-react';
import { Internship } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface RecommendationResultsProps {
  recommendations: Internship[];
  onBack: () => void;
}

const RecommendationResults: React.FC<RecommendationResultsProps> = ({ 
  recommendations, 
  onBack 
}) => {
  const { t } = useLanguage();

  const getSectorColor = (sector: string) => {
    const colors = {
      'Information Technology': 'bg-blue-100 text-blue-800',
      'Banking & Finance': 'bg-green-100 text-green-800',
      'Healthcare': 'bg-red-100 text-red-800',
      'Media & Entertainment': 'bg-purple-100 text-purple-800',
      'Agriculture': 'bg-yellow-100 text-yellow-800',
      'Government': 'bg-gray-100 text-gray-800'
    };
    return colors[sector as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{t('backToForm')}</span>
          </button>
          
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('recommendations')}</h1>
            <p className="text-lg text-gray-600 mb-6">{t('basedOnProfile')}</p>
            
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">{recommendations.length} {t('perfectMatches')}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {recommendations.map((internship) => (
            <div
              key={internship.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {internship.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-gray-600 mb-2">
                      <Building className="w-4 h-4" />
                      <span className="text-sm">{internship.company}</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSectorColor(internship.sector)}`}>
                    {internship.sector === 'Information Technology' ? 'IT' : 
                     internship.sector === 'Banking & Finance' ? 'Banking' :
                     internship.sector === 'Media & Entertainment' ? 'Media' :
                     internship.sector}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {internship.description}
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{t(internship.location.toLowerCase())}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">
                      {internship.duration} {internship.duration === 1 ? t('month') : t('months')}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-green-600">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm font-medium">₹{internship.stipend.toLocaleString()}/{t('month')}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">{t('skillsRequired')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {internship.skillsRequired.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md"
                      >
                        {t(skill.toLowerCase().replace(/\s+/g, ''))}
                      </span>
                    ))}
                    {internship.skillsRequired.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                        +{internship.skillsRequired.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => window.open(internship.applyUrl, '_blank')}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2 group"
                >
                  <span>{t('applyNow')}</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {recommendations.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Building className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No recommendations found</h3>
            <p className="text-gray-600">Try adjusting your preferences and search again.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendationResults;