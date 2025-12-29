import { useState, useEffect, useCallback } from 'react';
import { translationService, LanguageCode } from '../services/translationService';

export function useTranslation() {
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>(
    translationService.getCurrentLanguage()
  );

  useEffect(() => {
    const handleLanguageChange = (event: CustomEvent<{ language: LanguageCode }>) => {
      setCurrentLanguage(event.detail.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange as EventListener);
    
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange as EventListener);
    };
  }, []);

  const t = useCallback((key: string, params?: Record<string, string | number>) => {
    return translationService.translate(key, params);
  }, [currentLanguage]); // eslint-disable-line react-hooks/exhaustive-deps

  const switchLanguage = useCallback((language: LanguageCode) => {
    translationService.setLanguage(language);
  }, []);

  const getSupportedLanguages = useCallback(() => {
    return translationService.getSupportedLanguages();
  }, []);

  return {
    t,
    currentLanguage,
    switchLanguage,
    getSupportedLanguages,
    isRTL: currentLanguage === 'he'
  };
}