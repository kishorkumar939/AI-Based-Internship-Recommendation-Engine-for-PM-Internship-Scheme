import React, { useState } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import CandidateForm from './components/CandidateForm';
import RecommendationResults from './components/RecommendationResults';
import { CandidateProfile, Internship } from './types';
import { getRecommendations } from './services/api';

function App() {
  const [currentView, setCurrentView] = useState<'form' | 'results'>('form');
  const [recommendations, setRecommendations] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (profile: CandidateProfile) => {
    setLoading(true);
    try {
      const response = await getRecommendations(profile);
      setRecommendations(response.recommendations);
      setCurrentView('results');
    } catch (error) {
      console.error('Error getting recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToForm = () => {
    setCurrentView('form');
    setRecommendations([]);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        {currentView === 'form' ? (
          <CandidateForm onSubmit={handleFormSubmit} loading={loading} />
        ) : (
          <RecommendationResults 
            recommendations={recommendations}
            onBack={handleBackToForm}
          />
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;