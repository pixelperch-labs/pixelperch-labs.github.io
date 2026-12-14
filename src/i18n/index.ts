import { en } from './en';
import { es } from './es';
import { ko } from './ko';
import { ja } from './ja';
import { zhTw } from './zh-tw';
import { LOCALES, type Locale, type TranslationContent } from './types';

const translations: Record<Locale, TranslationContent> = {
  en,
  es,
  ko,
  ja,
  'zh-tw': zhTw,
};

export function getTranslation(locale: Locale): TranslationContent {
  return translations[locale] ?? en;
}

export function getLocaleInfo(locale: Locale) {
  return LOCALES.find((item) => item.code === locale) ?? LOCALES[0];
}

export { LOCALES, type Locale, type TranslationContent };
