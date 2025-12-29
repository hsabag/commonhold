import { translationService } from '../services/translationService';
import { hebrewTranslations } from './hebrew';
import { englishTranslations } from './english';

// Initialize translations
translationService.loadTranslations('he', hebrewTranslations);
translationService.loadTranslations('en', englishTranslations);

export { translationService };
export { hebrewTranslations, englishTranslations };