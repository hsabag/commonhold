interface TranslationData {
  [key: string]: string | TranslationData;
}

interface SupportedLanguages {
  he: 'עברית';
  en: 'English';
}

type LanguageCode = keyof SupportedLanguages;

class TranslationService {
  private currentLanguage: LanguageCode = 'he'; // Default to Hebrew
  private translations: Record<LanguageCode, TranslationData> = {
    he: {},
    en: {}
  };
  private fallbackLanguage: LanguageCode = 'en';

  constructor() {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('preferred-language') as LanguageCode;
    if (savedLanguage && this.isValidLanguage(savedLanguage)) {
      this.currentLanguage = savedLanguage;
    }
    
    // Set HTML lang and dir attributes
    this.updateDocumentLanguage();
  }

  private isValidLanguage(lang: string): lang is LanguageCode {
    return lang === 'he' || lang === 'en';
  }

  private updateDocumentLanguage() {
    document.documentElement.lang = this.currentLanguage;
    document.documentElement.dir = this.currentLanguage === 'he' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-language', this.currentLanguage);
  }

  setLanguage(language: LanguageCode) {
    this.currentLanguage = language;
    localStorage.setItem('preferred-language', language);
    this.updateDocumentLanguage();
    
    // Trigger a custom event for components to listen to
    window.dispatchEvent(new CustomEvent('languageChanged', { 
      detail: { language } 
    }));
  }

  getCurrentLanguage(): LanguageCode {
    return this.currentLanguage;
  }

  getSupportedLanguages(): SupportedLanguages {
    return {
      he: 'עברית',
      en: 'English'
    };
  }

  loadTranslations(language: LanguageCode, translations: TranslationData) {
    this.translations[language] = translations;
  }

  translate(key: string, params?: Record<string, string | number>): string {
    const translation = this.getNestedValue(
      this.translations[this.currentLanguage], 
      key
    ) || this.getNestedValue(
      this.translations[this.fallbackLanguage], 
      key
    ) || key;

    // Replace parameters in translation
    if (params && typeof translation === 'string') {
      return Object.entries(params).reduce(
        (text, [paramKey, value]) => text.replace(`{{${paramKey}}}`, String(value)),
        translation
      );
    }

    return typeof translation === 'string' ? translation : key;
  }

  private getNestedValue(obj: TranslationData, path: string): string | undefined {
    const keys = path.split('.');
    let current: string | TranslationData | undefined = obj;
    
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        return undefined;
      }
    }
    
    return typeof current === 'string' ? current : undefined;
  }

  // Short alias for translate
  t = (key: string, params?: Record<string, string | number>) => this.translate(key, params);
}

export const translationService = new TranslationService();
export type { LanguageCode, TranslationData };