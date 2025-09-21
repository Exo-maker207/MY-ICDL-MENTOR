import React from 'react';
import type { Translations } from '../types';
import type { Language } from '../App';

interface HeaderProps {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: Translations;
}

const BrainIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C9.25 2 7 4.25 7 7C7 8.67 7.84 10.13 9 11V12.5C9 13.05 8.55 13.5 8 13.5C7.45 13.5 7 13.05 7 12.5V11.75C6.46 11.58 6 11.07 6 10.5C6 9.67 6.67 9 7.5 9C8.33 9 9 9.67 9 10.5V11C10.16 9.87 11 8.33 11 7C11 4.79 12.79 3 15 3C17.21 3 19 4.79 19 7C19 8.33 18.16 9.87 17 11V12.5C17 13.05 16.55 13.5 16 13.5C15.45 13.5 15 13.05 15 12.5V11.75C14.46 11.58 14 11.07 14 10.5C14 9.67 14.67 9 15.5 9C16.33 9 17 9.67 17 10.5V11C15.84 10.13 15 8.67 15 7C15 5.34 13.66 4 12 4C10.34 4 9 5.34 9 7C9 8.67 10.34 10 12 10C13.66 10 15 8.67 15 7H17C17 9.21 15.21 11 13 11C10.79 11 9 9.21 9 7H7C7 9.76 9.24 12 12 12C14.76 12 17 9.76 17 7V6.5C17 5.12 15.88 4 14.5 4S12 5.12 12 6.5V7C10.34 7 9 8.34 9 10C9 11.66 10.34 13 12 13C13.66 13 15 11.66 15 10V9.5C15 8.12 16.12 7 17.5 7S20 8.12 20 9.5V12C20 14.76 17.76 17 15 17H13V19H15C15.55 19 16 19.45 16 20C16 20.55 15.55 21 15 21H9C8.45 21 8 20.55 8 20C8 19.45 8.45 19 9 19H11V17H9C6.24 17 4 14.76 4 12V9.5C4 6.81 6.13 4.54 8.82 4.09C8.3 3.32 8 2.43 8 1.5C8 0.67 8.67 0 9.5 0C10.33 0 11 0.67 11 1.5V2.09C11.32 2.03 11.66 2 12 2Z"/>
    </svg>
);


const Header: React.FC<HeaderProps> = ({ language, setLanguage, t }) => {
  const languages: { key: Language; label: keyof Translations }[] = [
      { key: 'en', label: 'languageEnglish' },
      { key: 'fr', label: 'languageFrench' },
      { key: 'ar', label: 'languageArabic' }
  ];

  return (
    <header className="bg-slate-900/80 backdrop-blur-lg sticky top-0 z-10 border-b border-slate-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
                <BrainIcon className="h-8 w-8 text-sky-500 me-3" />
                <h1 className="text-2xl font-bold text-slate-200 tracking-tight">
                    {t.appTitle}
                </h1>
            </div>
            <div className="flex items-center gap-2">
                {languages.map(lang => (
                    <button 
                        key={lang.key}
                        onClick={() => setLanguage(lang.key)}
                        className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                            language === lang.key 
                            ? 'bg-sky-600 text-white' 
                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        }`}
                    >
                        {t[lang.label]}
                    </button>
                ))}
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
