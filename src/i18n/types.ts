export type Locale = 'en' | 'es' | 'ko' | 'ja' | 'zh-tw';

export interface LocaleInfo {
  code: Locale;
  htmlLang: string;
  label: string;
  path: string;
}

export const LOCALES: LocaleInfo[] = [
  { code: 'en', htmlLang: 'en', label: 'English', path: '/' },
  { code: 'es', htmlLang: 'es', label: 'Español', path: '/es/' },
  { code: 'ko', htmlLang: 'ko', label: '한국어', path: '/ko/' },
  { code: 'ja', htmlLang: 'ja', label: '日本語', path: '/ja/' },
  { code: 'zh-tw', htmlLang: 'zh-TW', label: '繁體中文', path: '/zh-tw/' },
];

export interface IslandTabItem {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  shortcut?: string;
}

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    island: string;
    dock: string;
    tools: string;
    install: string;
    privacy: string;
    faq: string;
    github: string;
    languageLabel: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    downloadExe: string;
    microsoftStore: string;
    githubRepo: string;
    filmCaption: string;
    closedCaption: string;
    pillars: { title: string; body: string }[];
  };
  island: {
    heading: string;
    subheading: string;
    extrasNote: string;
    tabs: IslandTabItem[];
  };
  dock: {
    heading: string;
    subheading: string;
    caption: string;
    features: string[];
    recoveryNote: string;
  };
  utilities: {
    heading: string;
    subheading: string;
    keysTitle: string;
    keys: { key: string; action: string }[];
    converterTitle: string;
    converterNote: string;
    converterFromHeader: string;
    converterIntoHeader: string;
    conversions: { from: string; into: string }[];
    remindersTitle: string;
    remindersNote: string;
    reminders: { input: string; output: string }[];
  };
  install: {
    heading: string;
    subheading: string;
    storeTitle: string;
    storeBody: string;
    storeCta: string;
    exeTitle: string;
    exeSteps: string[];
    exeCta: string;
    permissionTitle: string;
    permissionBody: string;
    setupCaption: string;
  };
  privacy: {
    heading: string;
    subheading: string;
    onlineTitle: string;
    onlineHeaders: [string, string, string];
    onlineRows: [string, string, string][];
    dataTitle: string;
    dataPathNote: string;
    dataRows: { file: string; detail: string }[];
  };
  faq: {
    heading: string;
    subheading: string;
    items: { q: string; a: string }[];
  };
  footer: {
    license: string;
    disclaimer: string;
    repoLink: string;
    releasesLink: string;
    issuesLink: string;
    storeLink: string;
  };
}
