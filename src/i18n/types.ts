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

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  shortcut?: string;
}

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    features: string;
    dock: string;
    privacy: string;
    download: string;
    github: string;
    languageLabel: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
  };
  simulator: {
    hint: string;
    collapsedLabel: string;
    dockToggleOn: string;
    dockToggleOff: string;
    tabs: {
      music: string;
      search: string;
      shelf: string;
      clipboard: string;
      calendar: string;
      controls: string;
    };
    music: {
      track: string;
      artist: string;
      lyric: string;
    };
    search: {
      placeholder: string;
      recentLabel: string;
      items: string[];
    };
    shelf: {
      title: string;
      hint: string;
      files: { name: string; size: string }[];
    };
    clipboard: {
      title: string;
      pinned: string;
      items: string[];
    };
    calendar: {
      title: string;
      inputPlaceholder: string;
      events: { time: string; title: string; source: string }[];
    };
    controls: {
      wifi: string;
      bluetooth: string;
      nightLight: string;
      volume: string;
      brightness: string;
    };
  };
  modules: {
    heading: string;
    subheading: string;
    items: FeatureItem[];
  };
  dock: {
    heading: string;
    subheading: string;
    points: { title: string; body: string }[];
  };
  privacy: {
    heading: string;
    subheading: string;
    metrics: { label: string; value: string; detail: string }[];
    filesTitle: string;
    filesBody: string;
    files: { name: string; role: string }[];
  };
  download: {
    heading: string;
    subheading: string;
    storeBtn: string;
    githubBtn: string;
    shortcutsHeading: string;
    shortcuts: { keys: string; action: string }[];
  };
  footer: {
    license: string;
    credit: string;
    repoLink: string;
    releasesLink: string;
  };
}
