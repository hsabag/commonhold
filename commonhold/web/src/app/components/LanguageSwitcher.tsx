import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { LanguageCode } from '../services/translationService';

interface LanguageSwitcherProps {
  className?: string;
  showLabels?: boolean;
}

export function LanguageSwitcher({ className = '', showLabels = true }: LanguageSwitcherProps) {
  const { currentLanguage, switchLanguage, getSupportedLanguages } = useTranslation();
  const supportedLanguages = getSupportedLanguages();

  // Debug: console.log('LanguageSwitcher rendered:', { currentLanguage, supportedLanguages });

  return (
    <div className={`language-switcher ${className}`} style={{ 
      backgroundColor: '#f8fafc', 
      border: '1px solid #e2e8f0',
      borderRadius: '0.75rem',
      padding: '0.5rem',
      display: 'flex',
      gap: '0.5rem',
      boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      minWidth: '120px'
    }}>
      {Object.entries(supportedLanguages).map(([code, label]) => (
        <button
          key={code}
          onClick={() => switchLanguage(code as LanguageCode)}
          className={`language-button ${currentLanguage === code ? 'active' : ''}`}
          type="button"
          aria-label={`Switch to ${label}`}
          style={{
            padding: '0.5rem 0.75rem',
            border: 'none',
            borderRadius: '0.5rem',
            backgroundColor: currentLanguage === code ? '#3b82f6' : 'transparent',
            color: currentLanguage === code ? '#ffffff' : '#64748b',
            fontSize: '0.875rem',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          {showLabels ? label : code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}