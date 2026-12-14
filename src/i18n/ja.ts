import type { TranslationContent } from './types';

export const ja: TranslationContent = {
  meta: {
    title: 'PixelPerch | Windows 11向け Dynamic Island & Glass Dock',
    description:
      'Rust製の軽量オープンソース Windows 11 用 Dynamic Island とオプションのガラスドック。ローカル完結・MITライセンスで無料。',
  },
  nav: {
    features: '機能',
    dock: 'Glass Dock',
    privacy: 'プライバシー',
    download: 'ダウンロード',
    github: 'GitHub',
    languageLabel: '言語',
  },
  hero: {
    headline: 'Windows 11のための静かなDynamic Island。',
    subheadline:
      '音楽コントロール、Alt+Space検索、ファイルシェルフ、クリップボード履歴、ガラスドックを約2MBのRustバイナリに凝縮。',
    primaryCta: 'Windows 11版をダウンロード',
  },
  simulator: {
    hint: '上部のアイランド内のタブをクリック、または下部のGlass Dockを切り替えて体験できます。',
    collapsedLabel: 'ホバーまたはクリックで展開',
    dockToggleOn: 'Glass Dock: 表示',
    dockToggleOff: 'Glass Dock: 非表示',
    tabs: {
      music: '音楽',
      search: '検索',
      shelf: 'シェルフ',
      clipboard: 'クリップボード',
      calendar: 'カレンダー',
      controls: 'コントロール',
    },
    music: {
      track: 'Midnight Telemetry',
      artist: 'Kiasmos',
      lyric: 'デスクトップに広がる静かなシンセのパルス',
    },
    search: {
      placeholder: 'Alt + Space でアプリ・設定・ファイルを検索...',
      recentLabel: '最近の項目',
      items: ['ディスプレイ設定', 'ターミナル', 'config.toml', '電卓: 24 * 60 = 1440'],
    },
    shelf: {
      title: '一時ファイルシェルフ',
      hint: 'ここにファイルをドロップし、別フォルダへ移動してから取り出せます。',
      files: [
        { name: 'design-spec-v2.pdf', size: '4.2 MB' },
        { name: 'release-notes.md', size: '18 KB' },
      ],
    },
    clipboard: {
      title: '暗号化ローカルクリップボード',
      pinned: 'ピン留め',
      items: [
        'winget install Rover1218.PixelPerch',
        'https://github.com/Rover1218/PixelPerch',
        'cargo build --release',
      ],
    },
    calendar: {
      title: '予定と自然言語リマインダー',
      inputPlaceholder: '「18時に母へ電話」と入力してリマインダー追加',
      events: [
        { time: '14:30', title: 'デザインレビュー', source: 'Google カレンダー' },
        { time: '18:00', title: '母へ電話', source: 'リマインダー' },
      ],
    },
    controls: {
      wifi: 'Wi-Fi',
      bluetooth: 'Bluetooth',
      nightLight: '夜間モード',
      volume: '音量',
      brightness: '明るさ',
    },
  },
  modules: {
    heading: 'すべてが画面上部のピルひとつに。',
    subheading:
      '画面最上部の時計にカーソルを合わせるだけで、ウィンドウを切り替えずに必要なツールを開けます。',
    items: [
      {
        id: 'music',
        title: 'メディア操作と同期歌詞',
        description:
          'PCで再生中の音声の再生・シーク・音量調整に加え、オプションで同期歌詞の表示にも対応します。',
      },
      {
        id: 'search',
        title: '高速グローバル検索',
        description:
          'アプリの起動、Windows設定への移動、ファイル検索、簡易計算、最近開いた10件の再アクセスが可能です。',
        shortcut: 'Alt + Space',
      },
      {
        id: 'shelf',
        title: 'ドラッグ＆ドロップ ファイルシェルフ',
        description:
          'フォルダやアプリ間を移動する間、ファイルをアイランドに一時保管し、必要なときにすぐ引き出せます。',
      },
      {
        id: 'clipboard',
        title: 'クリップボード履歴',
        description:
          '過去にコピーしたテキストや項目を検索・ピン留め・貼り付け・ドラッグ可能。暗号化してローカルに保存されます。',
      },
      {
        id: 'calendar',
        title: 'カレンダー＆自然言語リマインダー',
        description:
          'Googleカレンダー、Outlook、Todoistの非公開リンク連携や、「18時に母へ電話」のような自然な入力に対応。',
      },
      {
        id: 'utilities',
        title: '内蔵デイリーユーティリティ',
        description:
          'Wi-Fi、Bluetooth、明るさ、夜間モードの操作に加え、ファイル形式変換、ポモドーロタイマー、メモ、天気、スクリーンタイムを搭載。',
      },
    ],
  },
  dock: {
    heading: 'タスクバーを置き換えるオプションのGlass Dock。',
    subheading:
      '設定から半透明ドックを有効にすると、標準のWindows 11タスクバーを隠してデスクトップをすっきり保てます。',
    points: [
      {
        title: 'モジュラーなタブ管理',
        body: '使うタブだけを有効にして不要な機能を隠し、ミニマルな上部バーを保てます。',
      },
      {
        title: 'デイリー壁紙とテーマ',
        body: '半透明ガラスの質感に合わせたカスタムテーマと、日替わり壁紙の自動更新に対応。',
      },
      {
        title: 'フルスクリーン時の自動非表示',
        body: '全画面のゲーム、動画再生、プレゼンテーション中は自動的に画面から退避します。',
      },
    ],
  },
  privacy: {
    heading: 'ネイティブRustの軽快さ。テレメトリーはゼロ。',
    subheading:
      'Webラッパーやアカウント登録、バックグラウンドの追跡処理は一切ありません。メモやクリップボードはすべてローカルに留まります。',
    metrics: [
      { label: '単体バイナリ', value: '~2 MB', detail: '高速ダウンロードと即時起動' },
      { label: 'メモリ使用量', value: '15-40 MB', detail: 'ブラウザの1タブよりも軽量' },
      { label: '追跡と広告', value: '0', detail: 'アカウント不要・クラウド同期なし' },
    ],
    filesTitle: 'ポータブルなローカル構成',
    filesBody:
      '設定ファイルと状態データは実行ファイルと同じフォルダに保存され、バックアップや確認が簡単です。',
    files: [
      { name: 'config.toml', role: 'ドック設定、有効なタブ、テーマ、カレンダーURL' },
      { name: 'notes.json', role: '暗号化されたローカルメモとクイックリマインダー' },
      { name: 'shelf.json', role: '一時ファイルシェルフの状態とピン留め項目' },
    ],
  },
  download: {
    heading: 'Windows 11ですぐに使える。',
    subheading:
      'Microsoft Storeから直接インストールするか、GitHub Releasesから単体版をダウンロードできます。',
    storeBtn: 'Microsoft Storeで入手',
    githubBtn: 'GitHub Releases',
    shortcutsHeading: '基本操作',
    shortcuts: [
      { keys: 'Alt + Space', action: 'アプリ・ファイル・設定のグローバル検索を開く' },
      { keys: '上部ピルにホバー', action: 'Dynamic Islandのタブを展開する' },
      { keys: 'アイランドへドロップ', action: 'ファイルシェルフに一時保管する' },
    ],
  },
  footer: {
    license: 'MITライセンス。無料のオープンソースソフトウェアです。',
    credit: 'Rover1218 によるプロジェクト。PixelPerch Labs 紹介サイト。',
    repoLink: 'GitHub リポジトリ',
    releasesLink: 'リリース一覧',
  },
};
