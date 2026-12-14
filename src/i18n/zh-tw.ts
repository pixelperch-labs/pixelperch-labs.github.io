import type { TranslationContent } from './types';

export const zhTw: TranslationContent = {
  meta: {
    title: 'PixelPerch — 免費 Windows 11 動態島與毛玻璃 Dock（Rust 開源工具）',
    description:
      '下載 Windows 11 專用 PixelPerch：約 2 MB 原生 Rust 動態島，整合同步歌詞音樂控制、Alt+Space 全域搜尋、AI 快捷啟動、檔案暫存架、離線格式轉換、剪貼簿歷史與可選毛玻璃工作列 Dock。',
  },
  nav: {
    island: '頂部動態島',
    dock: '毛玻璃 Dock',
    tools: '工具與快捷鍵',
    install: '下載安裝',
    privacy: '隱私透明',
    faq: '常見問題',
    github: 'GitHub',
    languageLabel: '語言',
  },
  hero: {
    headline: '為 Windows 11 打造的動態島與毛玻璃 Dock。',
    subheadline:
      '僅約 2 MB 的原生 Rust 執行檔。滑鼠移至螢幕頂部膠囊即可開啟音樂控制、Alt+Space 搜尋、AI 入口、檔案暫存架、剪貼簿歷史與系統快捷設定。',
    downloadExe: '下載 PixelPerch-Setup.exe',
    microsoftStore: '從 Microsoft Store 取得',
    githubRepo: 'GitHub 原始碼 (MIT)',
    filmCaption:
      'PixelPerch 實機錄製：展開音樂動態島、輸入自然語言提醒、拖放檔案至暫存架，以及底部毛玻璃 Dock 互動效果。',
    closedCaption: '平時收合於 Windows 11 螢幕正上方，僅安靜顯示時間與日期。',
    pillars: [
      {
        title: '極致輕量（約 2 MB）',
        body: '日常僅佔用 15–40 MB 記憶體，幾乎零 CPU 負擔。純原生 Rust 編寫，無任何網頁外殼封裝。',
      },
      {
        title: '預設本地隱私',
        body: '免註冊帳號、零廣告、零追蹤。所有設定、筆記與剪貼簿歷史皆保存於本機單一資料夾。',
      },
      {
        title: '全螢幕自動退讓',
        body: '進入全螢幕遊戲與影片時自動隱藏；視窗最大化時自動縮為極細線條，絕不干擾操作。',
      },
    ],
  },
  island: {
    heading: '頂部動態島：14 個模組化分頁收斂於一顆膠囊。',
    subheading:
      '游標移至頂部膠囊即可展開；於系統匣右鍵點擊 PixelPerch 圖示進入設定，每個分頁都能自由開啟或關閉。',
    extrasNote:
      '另內建支援自然日期的 Todo 清單、音量／亮度／麥克風／Caps Lock 即時彈窗提示，以及可隨桌布自動取色的 Wallpaper 主題配色。',
    tabs: [
      {
        id: 'music',
        label: '音樂',
        title: '音樂控制與同步歌詞',
        description:
          '支援系統正在播放的任何音訊，具備波浪形進度條、音量滑桿，並可選開啟 LRCLIB 同步歌詞顯示。',
        image: '/assets/pixelperch/music.png',
      },
      {
        id: 'search',
        label: '搜尋',
        title: '全域快速搜尋',
        description:
          '即時搜尋應用程式、Windows 設定與本機檔案；未輸入關鍵字時直接列出最近開啟的 10 個項目。',
        image: '/assets/pixelperch/search.png',
        shortcut: 'Alt + Space',
      },
      {
        id: 'ai',
        label: 'AI',
        title: '一鍵 AI 助手啟動器',
        description:
          '在動態島內一鍵於瀏覽器開啟 ChatGPT、Claude、Gemini 等常用 AI 工具。',
        image: '/assets/pixelperch/ai.png',
      },
      {
        id: 'calendar',
        label: '行事曆',
        title: '行事曆與自然語言提醒',
        description:
          '檢視月曆、透過私密連結同步 Google 日曆、Outlook 或 Todoist，並支援直接輸入「call mum 6pm」建立提醒。',
        image: '/assets/pixelperch/calendar.png',
      },
      {
        id: 'notes',
        label: '筆記',
        title: '隨手快速筆記',
        description:
          '無需另外開啟編輯器即可隨時記下靈感，所有內容即時自動儲存於本機。',
        image: '/assets/pixelperch/notes.png',
      },
      {
        id: 'shelf',
        label: '暫存架',
        title: '跨視窗檔案暫存架',
        description:
          '將檔案拖放至動態島暫存，切換資料夾或軟體後再以「複製」或「移動」模式直接拖出。',
        image: '/assets/pixelperch/shelf.png',
      },
      {
        id: 'widgets',
        label: '小工具',
        title: '天氣、磁碟與計時器',
        description:
          '透過 Open-Meteo 檢視即時天氣、監控本機磁碟剩餘空間，並內建倒數計時器。',
        image: '/assets/pixelperch/widgets.png',
      },
      {
        id: 'wallpapers',
        label: '桌布',
        title: '精選與每日自動桌布',
        description:
          '內建 Calm、Nature、Space 等符合螢幕比例的桌布分類，開啟 Daily 即可每天自動更換桌布。',
        image: '/assets/pixelperch/wallpapers.png',
      },
      {
        id: 'tools',
        label: '工具',
        title: '螢幕截圖與離線轉檔',
        description:
          '按下 Ctrl+Print Screen 進行區域或視窗截圖，並支援圖片、音訊、影片、PDF 與 Office 檔案完全離線轉換。',
        image: '/assets/pixelperch/tools.png',
        shortcut: 'Ctrl + PrtSc',
      },
      {
        id: 'taskmgr',
        label: '工作管理',
        title: '迷你工作管理員',
        description:
          '即時掌握電腦運作狀態，遇上無回應程式可直接點擊關閉按鈕結束處理程序。',
        image: '/assets/pixelperch/taskmgr.png',
      },
      {
        id: 'screentime',
        label: '使用時間',
        title: '本機螢幕使用時間',
        description:
          '統計今天與過去 7 天各應用程式使用時長；紀錄絕不上傳，隨時可一鍵清除。',
        image: '/assets/pixelperch/screentime.png',
      },
      {
        id: 'clipboard',
        label: '剪貼簿',
        title: '剪貼簿歷史紀錄',
        description:
          '保留最多 200 筆文字與圖片複製紀錄，支援搜尋、釘選、貼上與拖出；來自密碼管理器的內容會自動加密。',
        image: '/assets/pixelperch/clipboard.png',
      },
      {
        id: 'notifications',
        label: '通知',
        title: 'Windows 通知動態',
        description:
          '直接在動態島中閱讀與管理來自 Windows 通知中心的系統通知。',
        image: '/assets/pixelperch/notifications.png',
      },
      {
        id: 'controls',
        label: '快捷控制',
        title: '系統快捷控制中心',
        description:
          '快速調整音量、亮度、Wi-Fi 網路、藍牙裝置、飛航模式、夜間光線、協助工具與螢幕投放。',
        image: '/assets/pixelperch/controls.png',
      },
    ],
  },
  dock: {
    heading: '可取代 Windows 11 原生工作列的毛玻璃 Dock。',
    subheading:
      '預設為關閉狀態；於「設定 → 工作列」開啟後，即可將原生工作列替換為半透明毛玻璃 Dock。',
    caption: 'PixelPerch 官方毛玻璃 Dock：整合釘選程式、執行指示燈、未讀通知紅點、電量、麥克風與時鐘。',
    features: [
      '支援釘選程式、執行中應用程式與開啟視窗的即時縮圖預覽',
      '整合系統匣圖示、電池電量、麥克風狀態與可選時鐘顯示',
      '直接在應用程式圖示上顯示未讀通知數量徽章',
      '可放置於底部、頂部、左側或右側，支援單螢幕或全螢幕顯示',
      '可選擇如動態島般貼齊邊緣，或自由懸浮於桌面',
      '支援視窗最大化時自動隱藏、拖曳排序，以及將檔案直接拖放到圖示上開啟',
    ],
    recoveryNote:
      '安全還原機制：隨時右鍵點擊 Dock 即可切回 Windows 原生工作列；若 PixelPerch 意外中止，系統原生工作列也會自動恢復。',
  },
  utilities: {
    heading: '離線檔案轉檔、空白鍵預覽與核心快捷鍵。',
    subheading:
      '所有日常效率工具皆直接於你的 Windows 11 本機執行，無需將檔案上傳至任何線上轉檔網站。',
    keysTitle: '常用快捷鍵',
    keys: [
      { key: 'Alt + Space', action: '全域搜尋（Enter 開啟、Ctrl+Enter 開啟所在資料夾、Esc 關閉）' },
      { key: 'Ctrl + Print Screen', action: '區域或視窗截圖（Enter 擷取全螢幕、Esc 取消）' },
      { key: '檔案總管按 Space', action: '快速預覽檔案（方向鍵切換上下個檔案，Space 或 Esc 關閉）' },
      { key: 'Win + 1 至 Win + 9', action: '快速開啟或切換毛玻璃 Dock 上的應用程式' },
    ],
    converterTitle: '本機離線格式轉換支援表',
    converterNote:
      '將檔案拖放至動態島的「Convert」區域或於工具分頁選取即可轉換；原始檔案絕不會被覆寫，全程本機處理。',
    converterFromHeader: '來源格式',
    converterIntoHeader: '可轉換為',
    conversions: [
      { from: '圖片', into: 'PNG、JPG、TIFF、BMP，或將多張圖片合併為單一 PDF' },
      { from: '音訊', into: 'MP3、M4A、WAV、FLAC' },
      { from: '影片', into: 'MP4、壓縮精簡版 MP4，或僅擷取音訊' },
      { from: 'PDF', into: 'Word、純文字，或逐頁輸出為圖片' },
      { from: 'Word、RTF、ODT、純文字', into: 'PDF、Word、純文字、RTF 或圖片' },
      { from: 'Excel、ODS、CSV', into: 'PDF、Excel 或依工作表拆分的 CSV' },
      { from: 'PowerPoint、ODP', into: 'PDF、PowerPoint 或投影片圖片' },
    ],
    remindersTitle: '自然語言提醒範例',
    remindersNote: '在行事曆分頁輸入事項與時間，按下 Enter 前上方會即時預覽系統解析出的時間。',
    reminders: [
      { input: 'call mum 6pm', output: '今天 18:00（或行事曆所選日期）' },
      { input: 'dentist tomorrow 9:30', output: '明天 09:30' },
      { input: 'report friday 10am', output: '下週五 10:00' },
      { input: 'tea in 5 min', output: '五分鐘後' },
    ],
  },
  install: {
    heading: '在 Windows 11 上安裝 PixelPerch。',
    subheading:
      '採用 MIT 授權完全免費開源。請從以下兩種安裝方式任選一種（系統同時僅執行一個版本）。',
    storeTitle: '方式一：Microsoft Store（推薦）',
    storeBody:
      '於 Microsoft Store 開啟 PixelPerch 並點擊取得。Windows 不會跳出 SmartScreen 警告，且由商店自動維持最新版本。',
    storeCta: '前往 Microsoft Store',
    exeTitle: '方式二：GitHub 安裝檔（PixelPerch-Setup.exe）',
    exeSteps: [
      '從 GitHub Releases 下載 PixelPerch-Setup.exe 並開啟執行。',
      '因開源執行檔未購買付費憑證，若出現「Windows 已保護您的電腦」，請點擊「其他資訊」→「仍要執行」。',
      '選擇安裝路徑並點擊安裝；若希望在動態島顯示系統通知，於權限提示點選「是」即可。',
      '每 10 分鐘檢查一次 GitHub 新版本，僅在您點擊動態島內的 Update 按鈕時才會安裝更新。',
    ],
    exeCta: '下載 PixelPerch-Setup.exe',
    permissionTitle: '為什麼安裝時會詢問一次權限？',
    permissionBody:
      'Windows 僅允許具備套件簽章的程式讀取系統通知。PixelPerch 內附以一次性憑證簽署的小型套件，私鑰於簽署完成後即銷毀；解除安裝時會一併移除程式與憑證。',
    setupCaption: 'Windows 11 上的 PixelPerch 官方安裝程式畫面。',
  },
  privacy: {
    heading: '完全透明的連線清單與本地資料夾。',
    subheading:
      '無帳號系統、無行為分析、不上傳任何檔案。所有對外連線皆僅在使用者啟用對應功能時觸發。',
    onlineTitle: '哪些功能會連網',
    onlineHeaders: ['服務', '觸發時機', '傳送內容'],
    onlineRows: [
      ['GitHub', '僅 Setup.exe 版開啟更新檢查時，每 10 分鐘', '查詢最新版本號'],
      ['Open-Meteo', '在小工具分頁輸入城市名稱後', '您輸入的地點名稱'],
      ['Wallhaven, Picsum, Bing', '瀏覽桌布分頁或開啟每日桌布時', '所選分類名稱'],
      ['LRCLIB', '開啟同步歌詞（預設關閉）並播放音樂時', '歌曲名稱與演出者'],
      ['Google 日曆 / Outlook / Todoist', '貼上私人連結後每 30 分鐘', '唯讀行事曆事件抓取'],
      ['Google', '僅當點擊「在網路上搜尋…」時', '您輸入的搜尋關鍵字'],
    ],
    dataTitle: '您的本機資料夾結構',
    dataPathNote:
      '存放於 pixelperch.exe 旁的 data 資料夾（%LOCALAPPDATA%\\Programs\\PixelPerch\\data）。來自密碼管理器的剪貼簿內容與行事曆連結皆以 Windows 帳號加密保存。',
    dataRows: [
      { file: 'config.toml', detail: '偏好設定、Dock 開關、啟用分頁與主題' },
      { file: 'clipboard\\', detail: '最多 200 筆剪貼簿紀錄（圖片上限 200 MB）' },
      { file: 'notes.json & reminders.json', detail: '本機筆記與待觸發提醒事項' },
      { file: 'calendars.json', detail: '加密保存的行事曆私人連結（不留存事件內容）' },
      { file: 'shelf.json & screentime.json', detail: '檔案暫存架路徑參照與 14 天本機使用時長' },
    ],
  },
  faq: {
    heading: '常見問題解答。',
    subheading: '整理 Windows 11 安裝、通知設定與日常使用中最常遇到的疑問。',
    items: [
      {
        q: 'PixelPerch 是完全免費且開源的嗎？',
        a: '是的。PixelPerch 完全免費、無廣告也無付費解鎖項目，由 Rover1218 以 MIT 授權在 GitHub 公開全部 Rust 原始碼。',
      },
      {
        q: '為什麼 Windows 11 的通知會重複顯示兩次？',
        a: '因為 Windows 系統本身的通知橫幅仍在顯示。前往 Windows 設定 → 系統 → 通知，關閉「顯示通知橫幅」即可只在動態島顯示。',
      },
      {
        q: '為什麼正在播放的歌曲沒有出現在音樂分頁？',
        a: '播放軟體需支援 Windows 原生媒體控制介面（SMTC）。主流瀏覽器、Spotify 與多數桌面播放器皆可自動支援。',
      },
      {
        q: '開啟 PixelPerch 會影響遊戲幀數或擋住全螢幕影片嗎？',
        a: '不會。原生 Rust 編寫（約 2 MB、15–40 MB 記憶體），且會在全螢幕遊戲與影片播放時自動隱藏，視窗最大化時也會自動縮窄。',
      },
      {
        q: '如何完整解除安裝 PixelPerch？',
        a: '前往 Windows 設定 → 應用程式 → 已安裝的應用程式 → PixelPerch → 解除安裝。使用 Setup 安裝檔版本時可自由選擇保留或刪除設定檔。',
      },
    ],
  },
  footer: {
    license: 'PixelPerch 為採用 MIT 授權的免費開源軟體。',
    disclaimer:
      '本多語言介紹頁由 PixelPerch Labs 依據 Rover1218/PixelPerch 整理製作，與 Microsoft 或 Apple 無關。',
    repoLink: 'GitHub 原始碼倉庫',
    releasesLink: '最新版本下載',
    issuesLink: '回報問題',
    storeLink: 'Microsoft Store',
  },
};
