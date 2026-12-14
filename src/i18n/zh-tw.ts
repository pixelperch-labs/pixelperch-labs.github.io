import type { TranslationContent } from './types';

export const zhTw: TranslationContent = {
  meta: {
    title: 'PixelPerch | 專為 Windows 11 打造的動態島與毛玻璃 Dock',
    description:
      '基於 Rust 開發的開源 Windows 11 動態島與可選毛玻璃 Dock 工具。極致輕量、本地優先、無追蹤廣告，採用 MIT 開源授權。',
  },
  nav: {
    features: '核心功能',
    dock: '毛玻璃 Dock',
    privacy: '隱私架構',
    download: '立即下載',
    github: 'GitHub',
    languageLabel: '語言',
  },
  hero: {
    headline: '為 Windows 11 而生的靜謐動態島。',
    subheadline:
      '將音樂控制、Alt+Space 全域搜尋、檔案暫存架、剪貼簿歷史與可選毛玻璃 Dock 濃縮於約 2 MB 的原生 Rust 執行檔中。',
    primaryCta: '下載 Windows 11 版本',
  },
  simulator: {
    hint: '點擊頂部動態島的任意分頁，或切換底部的毛玻璃 Dock 預覽效果。',
    collapsedLabel: '滑鼠懸停或點擊展開',
    dockToggleOn: '毛玻璃 Dock：顯示中',
    dockToggleOff: '毛玻璃 Dock：已隱藏',
    tabs: {
      music: '音樂',
      search: '搜尋',
      shelf: '暫存架',
      clipboard: '剪貼簿',
      calendar: '行事曆',
      controls: '快捷控制',
    },
    music: {
      track: 'Midnight Telemetry',
      artist: 'Kiasmos',
      lyric: '流淌在桌面頂端的細膩合成器節奏',
    },
    search: {
      placeholder: '按下 Alt + Space 搜尋應用程式、設定與檔案...',
      recentLabel: '最近開啟',
      items: ['顯示器設定', '終端機', 'config.toml', '計算機: 24 * 60 = 1440'],
    },
    shelf: {
      title: '臨時檔案暫存架',
      hint: '將檔案拖放至此，切換資料夾或視窗後再直接拖出使用。',
      files: [
        { name: 'design-spec-v2.pdf', size: '4.2 MB' },
        { name: 'release-notes.md', size: '18 KB' },
      ],
    },
    clipboard: {
      title: '加密本地剪貼簿',
      pinned: '已釘選',
      items: [
        'winget install Rover1218.PixelPerch',
        'https://github.com/Rover1218/PixelPerch',
        'cargo build --release',
      ],
    },
    calendar: {
      title: '行程與自然語言提醒',
      inputPlaceholder: '輸入「晚上6點打給媽媽」快速建立提醒',
      events: [
        { time: '14:30', title: '設計評審會議', source: 'Google 日曆' },
        { time: '18:00', title: '打給媽媽', source: '本地提醒' },
      ],
    },
    controls: {
      wifi: 'Wi-Fi',
      bluetooth: '藍牙',
      nightLight: '夜間光線',
      volume: '音量',
      brightness: '亮度',
    },
  },
  modules: {
    heading: '所有高頻工具，收斂於頂部膠囊之中。',
    subheading:
      '將滑鼠移至螢幕頂端時鐘處即可展開模組化面板，無需頻繁切換視窗。',
    items: [
      {
        id: 'music',
        title: '媒體控制與同步歌詞',
        description:
          '支援系統正在播放的任何音訊，提供進度條拖曳、音量調整以及可選的同步歌詞顯示。',
      },
      {
        id: 'search',
        title: '即時全域搜尋',
        description:
          '快速啟動應用程式、跳轉 Windows 設定、搜尋本機檔案、即時算式計算，或重新開啟最近 10 個項目。',
        shortcut: 'Alt + Space',
      },
      {
        id: 'shelf',
        title: '跨視窗檔案暫存架',
        description:
          '在切換資料夾或應用程式時，先將檔案拖放暫存在動態島上，到達目標位置後隨時拖出。',
      },
      {
        id: 'clipboard',
        title: '剪貼簿歷史紀錄',
        description:
          '支援搜尋、釘選、貼上或直接拖出過往複製的文字與內容，所有紀錄皆於本機加密保存。',
      },
      {
        id: 'calendar',
        title: '行事曆與純文字提醒',
        description:
          '透過私人連結同步 Google 日曆、Outlook 或 Todoist，也可直接輸入如「晚上6點打給媽媽」建立提醒。',
      },
      {
        id: 'utilities',
        title: '內建日常效率工具組',
        description:
          '整合 Wi-Fi、藍牙、亮度與夜間模式快捷控制，並附帶圖片/音訊/影片/文件格式轉換、番茄鐘、筆記、天氣與螢幕使用時間統計。',
      },
    ],
  },
  dock: {
    heading: '可替換原生工作列的毛玻璃 Dock。',
    subheading:
      '在設定中一鍵開啟半透明 Glass Dock，隱藏預設的 Windows 11 工作列，還原純淨開闊的桌面空間。',
    points: [
      {
        title: '模組化分頁開關',
        body: '僅啟用你真正需要的動態島分頁，隱藏其餘項目，維持頂部列俐落清爽。',
      },
      {
        title: '每日桌布與主題自訂',
        body: '半透明玻璃質感可搭配多款視覺主題，並支援可選的每日桌布自動更換。',
      },
      {
        title: '全螢幕自動退讓',
        body: '當你進入全螢幕遊戲、觀看影片或簡報時，動態島與 Dock 會自動隱藏不干擾。',
      },
    ],
  },
  privacy: {
    heading: '原生 Rust 效能。零遙測追蹤。',
    subheading:
      '無任何網頁外殼封裝、無需註冊帳號、無背景統計回傳。你的筆記與剪貼簿完全留在自己的硬碟中。',
    metrics: [
      { label: '單一獨立執行檔', value: '~2 MB', detail: '極速下載，點擊即啟動' },
      { label: '記憶體佔用', value: '15-40 MB', detail: '比瀏覽器單一分頁更輕盈' },
      { label: '廣告與追蹤', value: '0', detail: '免登入帳號，無需雲端同步' },
    ],
    filesTitle: '可攜式本地資料夾結構',
    filesBody:
      '所有設定與狀態檔皆存放於執行檔同級目錄，方便隨時備份、遷移或檢視。',
    files: [
      { name: 'config.toml', role: 'Dock 開關、啟用分頁、主題與行事曆連結設定' },
      { name: 'notes.json', role: '本機加密筆記與快速提醒事項' },
      { name: 'shelf.json', role: '臨時檔案暫存架狀態與已釘選項目' },
    ],
  },
  download: {
    heading: '立即為 Windows 11 裝上動態島。',
    subheading:
      '透過 Microsoft Store 一鍵安裝，或前往 GitHub Releases 下載獨立執行版本。',
    storeBtn: '從 Microsoft Store 取得',
    githubBtn: 'GitHub Releases',
    shortcutsHeading: '核心操作方式',
    shortcuts: [
      { keys: 'Alt + Space', action: '開啟應用程式、檔案與系統設定全域搜尋' },
      { keys: '懸停頂部膠囊', action: '展開動態島各項功能分頁' },
      { keys: '拖曳檔案至動態島', action: '將檔案暫存於檔案暫存架中' },
    ],
  },
  footer: {
    license: 'MIT 開源授權。免費且開放原始碼的軟體。',
    credit: '由 Rover1218 開發。展示網站由 PixelPerch Labs 維護。',
    repoLink: 'GitHub 原始碼倉庫',
    releasesLink: '版本發佈',
  },
};
