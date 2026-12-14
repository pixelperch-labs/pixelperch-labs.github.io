import type { TranslationContent } from './types';

export const en: TranslationContent = {
  meta: {
    title: 'PixelPerch — Free Dynamic Island & Glass Dock for Windows 11 (Rust, Open Source)',
    description:
      'Download PixelPerch for Windows 11: a 2 MB Rust Dynamic Island pill with music lyrics, Alt+Space search, AI launcher, file shelf, offline file converter, clipboard history, and optional glass taskbar dock.',
  },
  nav: {
    island: 'The Island',
    dock: 'Glass Dock',
    tools: 'Tools & Keys',
    install: 'Install',
    privacy: 'Privacy',
    faq: 'FAQ',
    github: 'GitHub',
    languageLabel: 'Language',
  },
  hero: {
    headline: 'A Dynamic Island and a glass dock for Windows 11.',
    subheadline:
      'One small 2 MB file, written in Rust. Point at the top pill for music, Alt+Space search, AI shortcuts, file shelf, clipboard history, and quick controls.',
    downloadExe: 'Download PixelPerch-Setup.exe',
    microsoftStore: 'Get from Microsoft Store',
    githubRepo: 'Source on GitHub (MIT)',
    filmCaption:
      'Live capture from PixelPerch: the island opens with music, a reminder is typed, a file drops on the shelf, and the pointer moves along the glass dock.',
    closedCaption: 'Closed pill at the top center of Windows 11 showing the time and date.',
    pillars: [
      {
        title: 'Light (~2 MB)',
        body: 'Usually takes 15 to 40 MB of memory and next to no processor time. Native Rust with zero web wrappers.',
      },
      {
        title: 'Private by default',
        body: 'No account, no ads, and no tracking. Settings, notes, and clipboard history stay in one local folder on your PC.',
      },
      {
        title: 'Out of the way',
        body: 'Hides automatically for fullscreen games and videos, and shrinks to a thin line over maximised windows.',
      },
    ],
  },
  island: {
    heading: 'The island: 14 modular tabs in one top pill.',
    subheading:
      'Point at the pill to open it. Right-click PixelPerch near the clock for Settings, where every tab can be switched on or off.',
    extrasNote:
      'Also includes Todo with natural dates ("pay rent friday"), transient popups for volume, brightness, mic, and Caps Lock, plus Wallpaper-adaptive colour themes.',
    tabs: [
      {
        id: 'music',
        label: 'Music',
        title: 'Music & Synced Lyrics',
        description:
          'Controls whatever plays on your PC with a wavy seek bar, volume slider, and optional synced lyrics via LRCLIB.',
        image: '/assets/pixelperch/music.png',
      },
      {
        id: 'search',
        label: 'Search',
        title: 'Global Search',
        description:
          'Find apps, Windows settings, and local files instantly. With nothing typed, jump straight back into the last 10 things you opened.',
        image: '/assets/pixelperch/search.png',
        shortcut: 'Alt + Space',
      },
      {
        id: 'ai',
        label: 'AI',
        title: 'One-Click AI Launcher',
        description:
          'Open ChatGPT, Claude, Gemini, and other AI assistants in your browser directly from the top island.',
        image: '/assets/pixelperch/ai.png',
      },
      {
        id: 'calendar',
        label: 'Calendar',
        title: 'Calendar & Natural Reminders',
        description:
          'View the month, sync Google Calendar, Outlook, or Todoist via secret link, and type plain reminders like "call mum 6pm".',
        image: '/assets/pixelperch/calendar.png',
      },
      {
        id: 'notes',
        label: 'Notes',
        title: 'Quick Scratchpad Notes',
        description:
          'Jot something down at any moment without opening a separate editor. Every note saves automatically to local storage.',
        image: '/assets/pixelperch/notes.png',
      },
      {
        id: 'shelf',
        label: 'File Shelf',
        title: 'Drag-and-Drop File Shelf',
        description:
          'Drop files on the island, switch folders or apps, and drag them out again in either Copy or Move mode.',
        image: '/assets/pixelperch/shelf.png',
      },
      {
        id: 'widgets',
        label: 'Widgets',
        title: 'Weather, Drives & Timer',
        description:
          'Check live weather via Open-Meteo, monitor your local storage drives, and run a built-in countdown timer.',
        image: '/assets/pixelperch/widgets.png',
      },
      {
        id: 'wallpapers',
        label: 'Wallpapers',
        title: 'Curated & Daily Wallpapers',
        description:
          'Browse Calm, Nature, and Space collections cut to your display resolution, or switch on Daily for a fresh desktop every day.',
        image: '/assets/pixelperch/wallpapers.png',
      },
      {
        id: 'tools',
        label: 'Tools',
        title: 'Screenshots & Offline Converter',
        description:
          'Capture regions or windows with Ctrl+Print Screen and convert images, audio, video, PDF, and Office files offline.',
        image: '/assets/pixelperch/tools.png',
        shortcut: 'Ctrl + PrtSc',
      },
      {
        id: 'taskmgr',
        label: 'Task Manager',
        title: 'Mini Task Manager',
        description:
          'See what your PC is doing right now and click the close button to end unresponsive apps without leaving your screen.',
        image: '/assets/pixelperch/taskmgr.png',
      },
      {
        id: 'screentime',
        label: 'Screen Time',
        title: 'Local Screen Time',
        description:
          'Track how long you used each app today and over the last 7 days. Counts stay strictly on your PC and can be cleared anytime.',
        image: '/assets/pixelperch/screentime.png',
      },
      {
        id: 'clipboard',
        label: 'Clipboard',
        title: 'Clipboard History',
        description:
          'Browse up to 200 copied text items and images to paste, pin, search, or drag out. Password manager copies are encrypted.',
        image: '/assets/pixelperch/clipboard.png',
      },
      {
        id: 'notifications',
        label: 'Notifications',
        title: 'Windows Notification Feed',
        description:
          'Read and manage the same notifications from Windows notification centre directly inside the island.',
        image: '/assets/pixelperch/notifications.png',
      },
      {
        id: 'controls',
        label: 'Quick Controls',
        title: 'Quick System Controls',
        description:
          'Adjust volume, brightness, Wi-Fi networks, Bluetooth devices, airplane mode, night light, accessibility, and casting.',
        image: '/assets/pixelperch/controls.png',
      },
    ],
  },
  dock: {
    heading: 'An optional Glass Dock to replace the Windows 11 taskbar.',
    subheading:
      'Off at first. Switch it on in Settings, Taskbar to swap out the native taskbar for a translucent glass dock.',
    caption: 'Official PixelPerch Glass Dock with pinned apps, active indicator, unread badge, battery, mic, and clock.',
    features: [
      'Pinned apps, running apps, and live previews of open windows',
      'System tray icons, battery level, microphone indicator, and optional clock',
      'Unread notification count badges right on app icons',
      'Place at the bottom, top, left, or right, on one monitor or all',
      'Hang from the screen edge like the island, or float freely',
      'Auto-hide while a window is maximised, always, or never, plus drag-to-reorder and drop files to open',
    ],
    recoveryNote:
      'Safe taskbar handoff: right-click the dock anytime to restore Windows taskbar, and if PixelPerch ever stops unexpectedly, the native taskbar comes back automatically.',
  },
  utilities: {
    heading: 'Offline file converter, Quick Look preview, and shortcuts.',
    subheading:
      'Built-in everyday tools that run locally on your Windows 11 PC without uploading files to web converters.',
    keysTitle: 'Keyboard shortcuts',
    keys: [
      { key: 'Alt + Space', action: 'Global Search (Enter opens, Ctrl+Enter opens folder, Esc closes)' },
      { key: 'Ctrl + Print Screen', action: 'Screenshot region or window (Enter captures whole screen)' },
      { key: 'Space in Explorer', action: 'Quick file preview (Arrow keys next/prev, Space or Esc closes)' },
      { key: 'Win + 1 to Win + 9', action: 'Launch or switch to apps on the Glass Dock' },
    ],
    converterTitle: 'Local file format converter',
    converterNote:
      'Drop files on "Convert" in the island or pick them in Tools. Originals are never overwritten. Office docs use Microsoft Office or LibreOffice; media and PDF pages need nothing extra.',
    converterFromHeader: 'From',
    converterIntoHeader: 'Converts into',
    conversions: [
      { from: 'Pictures', into: 'PNG, JPG, TIFF, BMP, or one combined PDF' },
      { from: 'Audio', into: 'MP3, M4A, WAV, FLAC' },
      { from: 'Video', into: 'MP4, compressed smaller MP4, or audio-only' },
      { from: 'PDF', into: 'Word, plain text, or an image of each page' },
      { from: 'Word, RTF, ODT, Text', into: 'PDF, Word, text, RTF, or images' },
      { from: 'Excel, ODS, CSV', into: 'PDF, Excel, or CSV (one file per sheet)' },
      { from: 'PowerPoint, ODP', into: 'PDF, PowerPoint, or slide images' },
    ],
    remindersTitle: 'Natural-language reminders',
    remindersNote: 'Type what and when in the Calendar tab; PixelPerch shows what it understood before you press Enter.',
    reminders: [
      { input: 'call mum 6pm', output: 'Today at 18:00 (or selected calendar day)' },
      { input: 'dentist tomorrow 9:30', output: 'Tomorrow at 09:30' },
      { input: 'report friday 10am', output: 'Next Friday at 10:00' },
      { input: 'tea in 5 min', output: 'Five minutes from now' },
    ],
  },
  install: {
    heading: 'Install PixelPerch on Windows 11.',
    subheading:
      'Free and open-source under MIT. Pick one installation method below (only one copy runs at a time).',
    storeTitle: 'Option 1: Microsoft Store (Recommended)',
    storeBody:
      'Open PixelPerch in the Microsoft Store and click Get. Windows shows no SmartScreen warning, and the Store handles updates automatically.',
    storeCta: 'Open in Microsoft Store',
    exeTitle: 'Option 2: GitHub Setup File (PixelPerch-Setup.exe)',
    exeSteps: [
      'Download PixelPerch-Setup.exe from GitHub Releases and run it.',
      'If Windows SmartScreen says "Windows protected your PC" (unsigned open-source binary), click More info, then Run anyway.',
      'Pick an install folder and click Install. Say Yes once if you want Windows notifications inside the island.',
      'Checks GitHub every 10 minutes and shows a one-click Update button only when you choose to install.',
    ],
    exeCta: 'Download PixelPerch-Setup.exe',
    permissionTitle: 'Why does the setup ask for one permission?',
    permissionBody:
      'Windows only lets packaged apps read system notifications. PixelPerch includes a tiny local package signed by a single-use certificate whose private key was destroyed after signing. Uninstalling removes both the app and certificate.',
    setupCaption: 'Official PixelPerch setup window on Windows 11.',
  },
  privacy: {
    heading: 'Transparent networking and local data.',
    subheading:
      'Zero accounts, zero analytics, and zero file uploads. Every external request is strictly opt-in or feature-triggered.',
    onlineTitle: 'What goes online',
    onlineHeaders: ['Service', 'When', 'What it receives'],
    onlineRows: [
      ['GitHub', 'Setup.exe only, every 10 min if update check is on', 'Latest version check'],
      ['Open-Meteo', 'Widgets tab, after you type a city', 'City name'],
      ['Wallhaven, Picsum, Bing', 'Wallpapers tab or Daily wallpaper', 'Selected category'],
      ['LRCLIB', 'While music plays with Synced lyrics enabled (off by default)', 'Song title and artist'],
      ['Google Calendar / Outlook / Todoist', 'Every 30 min after pasting your secret link', 'Read-only calendar fetch'],
      ['Google', 'Only when clicking "Search the web for..."', 'Your search query'],
    ],
    dataTitle: 'Your local data folder',
    dataPathNote:
      'Stored next to pixelperch.exe (%LOCALAPPDATA%\\Programs\\PixelPerch\\data). Password-manager clipboard entries and calendar links are encrypted to your Windows account.',
    dataRows: [
      { file: 'config.toml', detail: 'Settings, dock toggle, active tabs, and theme' },
      { file: 'clipboard\\', detail: 'Up to 200 clipboard items (images capped at 200 MB)' },
      { file: 'notes.json & reminders.json', detail: 'Local scratchpad notes and active reminders' },
      { file: 'calendars.json', detail: 'Encrypted private calendar links (events are not stored)' },
      { file: 'shelf.json & screentime.json', detail: 'File shelf references and 14-day local app usage' },
    ],
  },
  faq: {
    heading: 'Frequently asked questions.',
    subheading: 'Quick answers to the most common Windows 11 setup and troubleshooting questions.',
    items: [
      {
        q: 'Is PixelPerch free and open source?',
        a: 'Yes. PixelPerch is completely free with no ads or paid tiers, and its Rust source code is published on GitHub under the MIT license by Rover1218.',
      },
      {
        q: 'I see every notification twice on Windows 11. How do I fix it?',
        a: 'Windows still displays its own banner alongside PixelPerch. Open Windows Settings → System → Notifications and turn off "Show notification banners".',
      },
      {
        q: 'Why does a song not show up in the Music tab?',
        a: 'The media player must integrate with Windows native media controls (SMTC). Web browsers, Spotify, Apple Music, and most modern desktop players work automatically.',
      },
      {
        q: 'Does PixelPerch slow down games or stay over fullscreen videos?',
        a: 'No. Written natively in Rust (~2 MB download, 15–40 MB RAM), PixelPerch automatically hides during fullscreen games and videos, and shrinks to a thin line over maximised windows.',
      },
      {
        q: 'How do I uninstall PixelPerch cleanly?',
        a: 'Open Windows Settings → Apps → Installed apps → PixelPerch → Uninstall. With the setup version you can choose whether to keep or delete your settings; with the Store version, copy any screenshots you want to keep first.',
      },
    ],
  },
  footer: {
    license: 'PixelPerch is open-source software under the MIT License.',
    disclaimer:
      'Independent multilingual introduction site by PixelPerch Labs referencing Rover1218/PixelPerch. Not affiliated with Microsoft or Apple.',
    repoLink: 'GitHub Repository',
    releasesLink: 'Latest Releases',
    issuesLink: 'Report an Issue',
    storeLink: 'Microsoft Store',
  },
};
