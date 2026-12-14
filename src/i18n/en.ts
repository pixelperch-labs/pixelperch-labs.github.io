import type { TranslationContent } from './types';

export const en: TranslationContent = {
  meta: {
    title: 'PixelPerch | Dynamic Island & Glass Dock for Windows 11',
    description:
      'Open-source, Rust-powered Dynamic Island and optional glass dock for Windows 11. Lightweight, local-first, and free under the MIT license.',
  },
  nav: {
    features: 'Features',
    dock: 'Glass Dock',
    privacy: 'Privacy',
    download: 'Download',
    github: 'GitHub',
    languageLabel: 'Language',
  },
  hero: {
    headline: 'A quiet Dynamic Island for Windows 11.',
    subheadline:
      'Music controls, Alt+Space search, file shelf, clipboard history, and an optional glass dock in a 2 MB Rust binary.',
    primaryCta: 'Download for Windows 11',
  },
  simulator: {
    hint: 'Click any tab inside the island or toggle the bottom Glass Dock.',
    collapsedLabel: 'Hover or click to expand',
    dockToggleOn: 'Glass Dock: Visible',
    dockToggleOff: 'Glass Dock: Hidden',
    tabs: {
      music: 'Music',
      search: 'Search',
      shelf: 'Shelf',
      clipboard: 'Clipboard',
      calendar: 'Calendar',
      controls: 'Controls',
    },
    music: {
      track: 'Midnight Telemetry',
      artist: 'Kiasmos',
      lyric: 'Soft synth pulse across the desktop',
    },
    search: {
      placeholder: 'Alt + Space to search apps, settings, files...',
      recentLabel: 'Recent items',
      items: ['Display Settings', 'Terminal', 'config.toml', 'Calculator: 24 * 60 = 1440'],
    },
    shelf: {
      title: 'Temporary File Shelf',
      hint: 'Drop files here, switch folders, and drag them right back out.',
      files: [
        { name: 'design-spec-v2.pdf', size: '4.2 MB' },
        { name: 'release-notes.md', size: '18 KB' },
      ],
    },
    clipboard: {
      title: 'Encrypted Local Clipboard',
      pinned: 'Pinned',
      items: [
        'winget install Rover1218.PixelPerch',
        'https://github.com/Rover1218/PixelPerch',
        'cargo build --release',
      ],
    },
    calendar: {
      title: 'Schedule & Natural Reminders',
      inputPlaceholder: 'Type "call mom 6pm" to add a reminder',
      events: [
        { time: '14:30', title: 'Design Review', source: 'Google Calendar' },
        { time: '18:00', title: 'Call mom', source: 'Reminder' },
      ],
    },
    controls: {
      wifi: 'Wi-Fi',
      bluetooth: 'Bluetooth',
      nightLight: 'Night Light',
      volume: 'Volume',
      brightness: 'Brightness',
    },
  },
  modules: {
    heading: 'Everything lives inside one top pill.',
    subheading:
      'Hover over the clock at the top of your screen to open modular tools without switching windows.',
    items: [
      {
        id: 'music',
        title: 'Media & Synced Lyrics',
        description:
          'Control playback, scrub the seek bar, adjust volume, and follow optional synced lyrics for any audio playing on your PC.',
      },
      {
        id: 'search',
        title: 'Instant Global Search',
        description:
          'Launch apps, jump into Windows settings, locate files, run quick calculations, or reopen your last 10 items.',
        shortcut: 'Alt + Space',
      },
      {
        id: 'shelf',
        title: 'Drag-and-Drop File Shelf',
        description:
          'Park files on the island while you navigate between folders or apps, then drag them out whenever you are ready.',
      },
      {
        id: 'clipboard',
        title: 'Clipboard History',
        description:
          'Search, pin, paste, or drag out previously copied text and items. Stored locally with encryption.',
      },
      {
        id: 'calendar',
        title: 'Calendar & Plain-Text Reminders',
        description:
          'Connect Google Calendar, Outlook, or Todoist via secret links, or type natural reminders like "call mom 6pm".',
      },
      {
        id: 'utilities',
        title: 'Built-in Daily Utilities',
        description:
          'Includes quick controls for Wi-Fi, Bluetooth, brightness, and night light, plus format conversion, Pomodoro timer, notes, weather, and screen time.',
      },
    ],
  },
  dock: {
    heading: 'An optional Glass Dock that replaces the taskbar.',
    subheading:
      'Toggle the translucent dock in settings to hide the native Windows 11 taskbar and keep your desktop uncluttered.',
    points: [
      {
        title: 'Modular tab control',
        body: 'Enable only the island tabs you use and hide the rest for a minimal top bar.',
      },
      {
        title: 'Daily wallpapers & themes',
        body: 'Pair translucent surfaces with custom themes and optional daily wallpaper refreshes.',
      },
      {
        title: 'Auto-hide in fullscreen',
        body: 'Steps aside automatically during fullscreen games, videos, and presentations.',
      },
    ],
  },
  privacy: {
    heading: 'Native Rust speed. Zero telemetry.',
    subheading:
      'Built without web wrappers, user accounts, or background trackers. Every byte of your notes and clipboard stays on your drive.',
    metrics: [
      { label: 'Standalone binary', value: '~2 MB', detail: 'Fast download and instant startup' },
      { label: 'Memory footprint', value: '15-40 MB', detail: 'Lighter than a single browser tab' },
      { label: 'Tracking & ads', value: '0', detail: 'No accounts, no cloud sync required' },
    ],
    filesTitle: 'Portable local folder layout',
    filesBody:
      'Configuration and state sit right next to the executable so you can back up or inspect everything easily.',
    files: [
      { name: 'config.toml', role: 'Dock toggle, active tabs, theme, and calendar links' },
      { name: 'notes.json', role: 'Encrypted local notes and quick reminders' },
      { name: 'shelf.json', role: 'Temporary file shelf state and pinned items' },
    ],
  },
  download: {
    heading: 'Ready for Windows 11.',
    subheading:
      'Install directly from the Microsoft Store or download the standalone release from GitHub.',
    storeBtn: 'Get from Microsoft Store',
    githubBtn: 'GitHub Releases',
    shortcutsHeading: 'Essential interactions',
    shortcuts: [
      { keys: 'Alt + Space', action: 'Open global app, file, and settings search' },
      { keys: 'Hover Top Pill', action: 'Expand Dynamic Island tabs' },
      { keys: 'Drag to Island', action: 'Store files temporarily on the File Shelf' },
    ],
  },
  footer: {
    license: 'MIT License. Free and open-source software.',
    credit: 'Project by Rover1218. Showcase site by PixelPerch Labs.',
    repoLink: 'GitHub Repository',
    releasesLink: 'Releases',
  },
};
