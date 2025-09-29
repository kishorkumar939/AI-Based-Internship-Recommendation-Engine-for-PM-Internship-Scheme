import React from 'react';
import { Globe, User } from 'lucide-react';
import { useLanguage, Language } from '../contexts/LanguageContext';

const languageOptions: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'or', name: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  { code: 'as', name: 'অসমীয়া', flag: '🇮🇳' },
  { code: 'ur', name: 'اردو', flag: '🇮🇳' }
];

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-white text-blue-600 rounded-full p-2 font-bold text-lg">
              PM
            </div>
            <div>
              <h1 className="text-xl font-bold">{t('title')}</h1>
              <p className="text-blue-100 text-sm hidden sm:block">{t('subtitle')}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <button className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-400 px-3 py-2 rounded-lg transition-colors">
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {languageOptions.find(lang => lang.code === language)?.name}
                </span>
                <span className="sm:hidden">
                  {languageOptions.find(lang => lang.code === language)?.flag}
                </span>
              </button>
              
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2 max-h-64 overflow-y-auto">
                  {languageOptions.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={`w-full text-left px-4 py-2 text-gray-800 hover:bg-blue-50 flex items-center space-x-3 ${
                        language === lang.code ? 'bg-blue-100 text-blue-600' : ''
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span className="text-sm">{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <button className="flex items-center space-x-2 bg-purple-500 hover:bg-purple-400 px-3 py-2 rounded-lg transition-colors">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">{t('profile')}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;