import type { TranslationContent } from './types';

export const ja: TranslationContent = {
  meta: {
    title: 'PixelPerch — Windows 11向け無料 Dynamic Island & Glass Dock（Rust・オープンソース）',
    description:
      'Windows 11用PixelPerchをダウンロード：約2MBのRust製Dynamic Islandで音楽歌詞、Alt+Space検索、AIランチャー、ファイルシェルフ、オフライン変換、クリップボード履歴、ガラスドックを軽快に利用。',
  },
  nav: {
    island: 'アイランド',
    dock: 'Glass Dock',
    tools: 'ツール・操作',
    install: 'インストール',
    privacy: 'プライバシー',
    faq: 'FAQ',
    github: 'GitHub',
    languageLabel: '言語',
  },
  hero: {
    headline: 'Windows 11に、Dynamic Islandとガラスドックを。',
    subheadline:
      'Rustで書かれた約2MBの小さなファイルひとつ。画面上部のピルにカーソルを合わせるだけで、音楽、Alt+Space検索、AI起動、ファイルシェルフ、クリップボード履歴、クイック設定が開きます。',
    downloadExe: 'PixelPerch-Setup.exe をダウンロード',
    microsoftStore: 'Microsoft Store で入手',
    githubRepo: 'GitHub ソース (MIT)',
    filmCaption:
      'PixelPerchの実機キャプチャ：音楽再生中のアイランド展開、リマインダー入力、ファイルシェルフへのドロップ、ガラスドック操作まで。',
    closedCaption: '通常時はWindows 11上部中央に時刻と日付だけを静かに表示します。',
    pillars: [
      {
        title: '軽量（約2 MB）',
        body: 'メモリ消費は通常15〜40 MB、CPU負荷はほぼゼロ。Webラッパーを使わないネイティブRust製です。',
      },
      {
        title: 'ローカル完結のプライバシー',
        body: 'アカウント不要・広告なし・追跡なし。設定・メモ・クリップボード履歴はPC内の1フォルダだけに保存されます。',
      },
      {
        title: '作業の邪魔をしない',
        body: '全画面ゲームや動画再生時は自動で非表示になり、最大化ウィンドウの上では細い線に収まります。',
      },
    ],
  },
  island: {
    heading: 'アイランド：上部ピルひとつに収まる14のモジュール。',
    subheading:
      'ピルにカーソルを合わせると開きます。時計近くのPixelPerchアイコンを右クリックして設定を開けば、すべてのタブを個別にオン／オフできます。',
    extrasNote:
      '自然言語の日付対応Todo、音量・明るさ・マイク・Caps Lockの一時ポップアップ、壁紙から自動配色するWallpaperカラーテーマも搭載しています。',
    tabs: [
      {
        id: 'music',
        label: '音楽',
        title: '音楽コントロール＆同期歌詞',
        description:
          'PCで再生中の音声を波形シークバーと音量スライダーで操作。オプションでLRCLIBによる同期歌詞も表示できます。',
        image: '/assets/pixelperch/music.png',
      },
      {
        id: 'search',
        label: '検索',
        title: 'グローバル検索',
        description:
          'アプリ、Windows設定、ローカルファイルを即座に検索。未入力時は最近開いた10件へワンクリックで戻れます。',
        image: '/assets/pixelperch/search.png',
        shortcut: 'Alt + Space',
      },
      {
        id: 'ai',
        label: 'AI',
        title: 'ワンクリックAIランチャー',
        description:
          'ChatGPT、Claude、GeminiなどのAIアシスタントをアイランドから1クリックでブラウザ起動できます。',
        image: '/assets/pixelperch/ai.png',
      },
      {
        id: 'calendar',
        label: 'カレンダー',
        title: 'カレンダー＆自然言語リマインダー',
        description:
          '月間表示やGoogleカレンダー・Outlook・Todoistの非公開リンク連携に加え、「call mum 6pm」のような自然な入力に対応。',
        image: '/assets/pixelperch/calendar.png',
      },
      {
        id: 'notes',
        label: 'メモ',
        title: 'クイックメモ',
        description:
          '別アプリを開かずに思いついた内容をすぐメモ。入力した内容は自動でローカル保存されます。',
        image: '/assets/pixelperch/notes.png',
      },
      {
        id: 'shelf',
        label: 'シェルフ',
        title: 'ドラッグ＆ドロップ ファイルシェルフ',
        description:
          'ファイルをアイランドに一時保管し、別のフォルダやアプリへ移動してからコピーまたは移動モードで取り出せます。',
        image: '/assets/pixelperch/shelf.png',
      },
      {
        id: 'widgets',
        label: 'ウィジェット',
        title: '天気・ドライブ・タイマー',
        description:
          'Open-Meteoの天気予報、ローカルドライブ容量の確認、内蔵カウントダウンタイマーをひと目で把握できます。',
        image: '/assets/pixelperch/widgets.png',
      },
      {
        id: 'wallpapers',
        label: '壁紙',
        title: '厳選＆デイリー壁紙',
        description:
          'Calm・Nature・Spaceなど画面解像度に合わせた壁紙を収録。Dailyをオンにすると毎日新しい壁紙に切り替わります。',
        image: '/assets/pixelperch/wallpapers.png',
      },
      {
        id: 'tools',
        label: 'ツール',
        title: 'スクリーンショット＆オフライン変換',
        description:
          'Ctrl+Print Screenで領域・ウィンドウを撮影し、画像・音声・動画・PDF・Office文書をオフラインで変換できます。',
        image: '/assets/pixelperch/tools.png',
        shortcut: 'Ctrl + PrtSc',
      },
      {
        id: 'taskmgr',
        label: 'タスク管理',
        title: 'ミニタスクマネージャー',
        description:
          'PCの動作状況を確認し、応答しないアプリを×ボタンで素早く終了できます。',
        image: '/assets/pixelperch/taskmgr.png',
      },
      {
        id: 'screentime',
        label: '使用時間',
        title: 'ローカルスクリーンタイム',
        description:
          '今日と過去7日間のアプリ使用時間を確認可能。記録はPC外に出ず、いつでも削除できます。',
        image: '/assets/pixelperch/screentime.png',
      },
      {
        id: 'clipboard',
        label: 'クリップボード',
        title: 'クリップボード履歴',
        description:
          '最大200件のコピー履歴を検索・ピン留め・貼り付け・ドラッグ可能。パスワード管理アプリからのコピーは暗号化されます。',
        image: '/assets/pixelperch/clipboard.png',
      },
      {
        id: 'notifications',
        label: '通知',
        title: 'Windows通知フィード',
        description:
          'Windows通知センターと同じ通知をアイランド内で直接確認・管理できます。',
        image: '/assets/pixelperch/notifications.png',
      },
      {
        id: 'controls',
        label: '操作',
        title: 'クイックシステムコントロール',
        description:
          '音量、明るさ、Wi-Fi、Bluetooth、機内モード、夜間モード、アクセシビリティ、キャストを素早く切り替えられます。',
        image: '/assets/pixelperch/controls.png',
      },
    ],
  },
  dock: {
    heading: 'Windows 11のタスクバーを置き換えるGlass Dock。',
    subheading:
      '初期状態ではオフ。設定 → タスクバーからオンにすると、標準タスクバーを半透明のガラスドックへ切り替えられます。',
    caption: 'ピン留めアプリ、アクティブ表示、未読バッジ、バッテリー、マイク、時計を備えたPixelPerch公式Glass Dock。',
    features: [
      'ピン留めアプリ、起動中アプリ、ウィンドウのライブプレビュー表示',
      'システムトレイ、バッテリー残量、マイク状態、オプション時計を統合',
      'アプリアイコン上に未読通知件数バッジを表示',
      '下・上・左・右の任意の位置に配置可能（単一または全モニター対応）',
      '画面端に吸着するスタイルまたはフローティング表示を選択可能',
      '最大化時の自動非表示、ドラッグ並び替え、アプリへのファイルドロップ起動に対応',
    ],
    recoveryNote:
      '安心のタスクバー復元：ドックを右クリックすればいつでも標準タスクバーへ戻せます。万一PixelPerchが停止しても標準タスクバーは自動復帰します。',
  },
  utilities: {
    heading: 'オフラインファイル変換、Spaceプレビュー、ショートカット。',
    subheading:
      '外部の変換サイトへファイルをアップロードせず、Windows 11上で完結する実用ツールを標準内蔵しています。',
    keysTitle: 'キーボードショートカット',
    keys: [
      { key: 'Alt + Space', action: 'グローバル検索（Enterで開く、Ctrl+Enterでフォルダ表示、Escで閉じる）' },
      { key: 'Ctrl + Print Screen', action: '範囲・ウィンドウ撮影（Enterで全画面キャプチャ）' },
      { key: 'エクスプローラーで Space', action: 'クイックファイルプレビュー（矢印キーで次へ、Space/Escで閉じる）' },
      { key: 'Win + 1 〜 Win + 9', action: 'Glass Dock上のアプリを起動・切り替え' },
    ],
    converterTitle: 'ローカルファイル形式変換',
    converterNote:
      'ファイルをアイランドの「Convert」へドロップするかツールタブで選択します。元ファイルは変更・上書きされず、すべてPC内で完了します。',
    converterFromHeader: '変換元',
    converterIntoHeader: '変換先',
    conversions: [
      { from: '画像', into: 'PNG、JPG、TIFF、BMP、または複数枚を1つのPDFへ' },
      { from: '音声', into: 'MP3、M4A、WAV、FLAC' },
      { from: '動画', into: 'MP4、軽量圧縮MP4、または音声のみ抽出' },
      { from: 'PDF', into: 'Word、テキスト、または各ページの画像' },
      { from: 'Word、RTF、ODT、テキスト', into: 'PDF、Word、テキスト、RTF、画像' },
      { from: 'Excel、ODS、CSV', into: 'PDF、Excel、またはシート別CSV' },
      { from: 'PowerPoint、ODP', into: 'PDF、PowerPoint、スライド画像' },
    ],
    remindersTitle: '自然言語リマインダー',
    remindersNote: 'カレンダー欄に内容と時刻を入力すると、Enterを押す前に解釈結果がプレビュー表示されます。',
    reminders: [
      { input: 'call mum 6pm', output: '今日の18:00（または選択した日付）' },
      { input: 'dentist tomorrow 9:30', output: '明日の09:30' },
      { input: 'report friday 10am', output: '次の金曜日の10:00' },
      { input: 'tea in 5 min', output: '今から5分後' },
    ],
  },
  install: {
    heading: 'Windows 11へのインストール方法。',
    subheading:
      'MITライセンスの無料オープンソースです。以下のいずれか1つの方法をお選びください（同時起動は1コピーのみ）。',
    storeTitle: '方法 1：Microsoft Store（おすすめ）',
    storeBody:
      'Microsoft StoreでPixelPerchを開き「入手」をクリック。SmartScreen警告は表示されず、更新もStoreが自動で行います。',
    storeCta: 'Microsoft Store で開く',
    exeTitle: '方法 2：GitHubインストーラー（PixelPerch-Setup.exe）',
    exeSteps: [
      'GitHub ReleasesからPixelPerch-Setup.exeをダウンロードして実行します。',
      '有料証明書未署名のため「WindowsによってPCが保護されました」が出た場合は「詳細情報」→「実行」をクリックします。',
      'フォルダを選んでインストール。アイランドでWindows通知を見る場合は権限確認で「はい」を選択します。',
      '10分ごとにGitHubの最新版を確認し、ワンクリックのUpdateボタンを押したときのみ更新されます。',
    ],
    exeCta: 'PixelPerch-Setup.exe をダウンロード',
    permissionTitle: 'インストール時に1回だけ権限確認が出る理由は？',
    permissionBody:
      'Windowsの仕様上、通知を読み取るにはパッケージ化と信頼済み証明書が必要です。PixelPerchは署名直後に秘密鍵を破棄した専用証明書を使っており、アンインストール時に両方削除されます。',
    setupCaption: 'Windows 11上のPixelPerch公式セットアップ画面。',
  },
  privacy: {
    heading: '透明な通信仕様とローカルデータ管理。',
    subheading:
      'アカウント登録、解析、ファイル送信は一切なし。外部通信は明示的に利用する機能でのみ行われます。',
    onlineTitle: 'インターネットと通信する場面',
    onlineHeaders: ['サービス', 'タイミング', '送信される情報'],
    onlineRows: [
      ['GitHub', 'Setup.exe版で更新確認オン時、10分ごと', '最新バージョンの確認'],
      ['Open-Meteo', 'ウィジェットタブで地名を入力したとき', '入力した地名'],
      ['Wallhaven, Picsum, Bing', '壁紙タブ閲覧またはDaily壁紙オン時', '選択したカテゴリ'],
      ['LRCLIB', '同期歌詞オン（初期オフ）で音楽再生中', '曲名とアーティスト名'],
      ['Google Calendar / Outlook / Todoist', '非公開リンク登録後、30分ごと', '読み取り専用の予定取得'],
      ['Google', '「Webで検索…」を選んだときのみ', '入力した検索語句'],
    ],
    dataTitle: 'ローカルデータフォルダ',
    dataPathNote:
      'pixelperch.exeと同じ場所のdataフォルダ（%LOCALAPPDATA%\\Programs\\PixelPerch\\data）に保存。パスワード管理ツールのコピーとカレンダーURLはWindowsアカウントで暗号化されます。',
    dataRows: [
      { file: 'config.toml', detail: '設定、ドック切替、有効なタブ、テーマ' },
      { file: 'clipboard\\', detail: 'クリップボード履歴最大200件（画像上限200 MB）' },
      { file: 'notes.json & reminders.json', detail: 'ローカルメモと有効なリマインダー' },
      { file: 'calendars.json', detail: '暗号化されたカレンダー非公開リンク' },
      { file: 'shelf.json & screentime.json', detail: 'シェルフ参照情報と過去14日間のアプリ使用時間' },
    ],
  },
  faq: {
    heading: 'よくある質問。',
    subheading: 'Windows 11での導入やトラブル解決に関するよくある質問をまとめました。',
    items: [
      {
        q: 'PixelPerchは本当に無料でオープンソースですか？',
        a: 'はい。広告や有料プランは一切なく、Rover1218によりMITライセンスでRustソースコードがGitHubに公開されています。',
      },
      {
        q: 'Windows 11で通知が二重に表示されます。対処法は？',
        a: 'Windows標準の通知バナーも同時に表示されているためです。Windowsの設定 → システム → 通知で「通知バナーを表示する」をオフにしてください。',
      },
      {
        q: '再生中の曲が音楽タブに表示されません。',
        a: '再生アプリがWindows標準のメディアコントロールに対応している必要があります。ブラウザやSpotifyなど主要プレイヤーは自動対応します。',
      },
      {
        q: 'ゲームの動作が重くなったり、全画面動画を邪魔したりしませんか？',
        a: 'いいえ。ネイティブRust（約2 MB・メモリ15〜40 MB）で極めて軽量なうえ、全画面ゲームや動画再生時は自動的に隠れます。',
      },
      {
        q: 'PixelPerchをきれいにアンインストールするには？',
        a: 'Windowsの設定 → アプリ → インストールされているアプリ → PixelPerch → アンインストールから削除できます。Setup版は設定の保持／削除を選べます。',
      },
    ],
  },
  footer: {
    license: 'PixelPerchはMITライセンスのオープンソースソフトウェアです。',
    disclaimer:
      'Rover1218/PixelPerchを参考にPixelPerch Labsが制作した多言語紹介ページです。MicrosoftおよびAppleとは無関係です。',
    repoLink: 'GitHub リポジトリ',
    releasesLink: '最新リリース',
    issuesLink: '不具合を報告',
    storeLink: 'Microsoft Store',
  },
};
