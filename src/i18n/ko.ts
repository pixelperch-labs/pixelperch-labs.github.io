import type { TranslationContent } from './types';

export const ko: TranslationContent = {
  meta: {
    title: 'PixelPerch | Windows 11용 다이나믹 아일랜드 & 글래스 독',
    description:
      'Rust로 제작된 오픈소스 Windows 11용 다이나믹 아일랜드 및 선택형 글래스 독. 가볍고 로컬 우선이며 MIT 라이선스로 무료 제공됩니다.',
  },
  nav: {
    features: '기능',
    dock: '글래스 독',
    privacy: '개인정보',
    download: '다운로드',
    github: 'GitHub',
    languageLabel: '언어',
  },
  hero: {
    headline: 'Windows 11을 위한 조용한 다이나믹 아일랜드.',
    subheadline:
      '음악 제어, Alt+Space 검색, 파일 선반, 클립보드 기록, 선택형 글래스 독을 단 2MB의 Rust 바이너리에 담았습니다.',
    primaryCta: 'Windows 11용 다운로드',
  },
  simulator: {
    hint: '상단 아일랜드의 탭을 클릭하거나 하단 글래스 독을 전환해 보세요.',
    collapsedLabel: '마우스를 올리거나 클릭하여 펼치기',
    dockToggleOn: '글래스 독: 표시',
    dockToggleOff: '글래스 독: 숨김',
    tabs: {
      music: '음악',
      search: '검색',
      shelf: '파일 선반',
      clipboard: '클립보드',
      calendar: '캘린더',
      controls: '빠른 제어',
    },
    music: {
      track: 'Midnight Telemetry',
      artist: 'Kiasmos',
      lyric: '데스크톱 위로 흐르는 부드러운 신스 사운드',
    },
    search: {
      placeholder: 'Alt + Space로 앱, 설정, 파일 검색...',
      recentLabel: '최근 항목',
      items: ['디스플레이 설정', '터미널', 'config.toml', '계산기: 24 * 60 = 1440'],
    },
    shelf: {
      title: '임시 파일 선반',
      hint: '파일을 여기에 올려두고 폴더를 이동한 뒤 다시 드래그해 꺼내세요.',
      files: [
        { name: 'design-spec-v2.pdf', size: '4.2 MB' },
        { name: 'release-notes.md', size: '18 KB' },
      ],
    },
    clipboard: {
      title: '암호화된 로컬 클립보드',
      pinned: '고정됨',
      items: [
        'winget install Rover1218.PixelPerch',
        'https://github.com/Rover1218/PixelPerch',
        'cargo build --release',
      ],
    },
    calendar: {
      title: '일정 및 자연어 알림',
      inputPlaceholder: '"오후 6시 엄마에게 전화" 입력으로 알림 추가',
      events: [
        { time: '14:30', title: '디자인 리뷰', source: 'Google 캘린더' },
        { time: '18:00', title: '엄마에게 전화', source: '알림' },
      ],
    },
    controls: {
      wifi: 'Wi-Fi',
      bluetooth: '블루투스',
      nightLight: '야간 모드',
      volume: '음량',
      brightness: '밝기',
    },
  },
  modules: {
    heading: '모든 도구가 상단 알약 바 하나에.',
    subheading:
      '화면 상단 시계 위에 마우스를 올리면 창을 전환하지 않고도 필요한 모듈을 바로 열 수 있습니다.',
    items: [
      {
        id: 'music',
        title: '미디어 제어 및 동기화 가사',
        description:
          'PC에서 재생 중인 오디오의 재생 제어, 탐색 바 이동, 볼륨 조절과 선택형 동기화 가사를 지원합니다.',
      },
      {
        id: 'search',
        title: '즉각적인 통합 검색',
        description:
          '앱 실행, Windows 설정 이동, 파일 찾기, 빠른 계산, 최근 실행한 10개 항목 재오픈을 지원합니다.',
        shortcut: 'Alt + Space',
      },
      {
        id: 'shelf',
        title: '드래그 앤 드롭 파일 선반',
        description:
          '폴더나 앱 사이를 이동하는 동안 파일을 아일랜드에 잠시 올려두고 필요할 때 다시 끌어다 놓으세요.',
      },
      {
        id: 'clipboard',
        title: '클립보드 기록',
        description:
          '복사한 텍스트와 항목을 검색, 고정, 붙여넣기 또는 드래그할 수 있으며 로컬에 암호화되어 저장됩니다.',
      },
      {
        id: 'calendar',
        title: '캘린더 및 자연어 알림',
        description:
          'Google 캘린더, Outlook, Todoist 비공개 링크를 연동하거나 "오후 6시 엄마에게 전화"처럼 간단히 입력해 알림을 만드세요.',
      },
      {
        id: 'utilities',
        title: '일상 유틸리티 내장',
        description:
          'Wi-Fi, 블루투스, 밝기, 야간 모드 빠른 제어와 파일 포맷 변환기, 뽀모도로 타이머, 메모, 날씨, 스크린 타임을 제공합니다.',
      },
    ],
  },
  dock: {
    heading: '작업 표시줄을 대체하는 선택형 글래스 독.',
    subheading:
      '설정에서 반투명 독을 켜면 기본 Windows 11 작업 표시줄을 숨기고 깔끔한 데스크톱을 유지할 수 있습니다.',
    points: [
      {
        title: '모듈형 탭 구성',
        body: '사용하는 아일랜드 탭만 켜고 나머지는 숨겨 상단 바를 간결하게 유지합니다.',
      },
      {
        title: '일일 배경화면 및 테마',
        body: '반투명 유리 질감에 맞춤 테마와 선택형 일일 배경화면 변경 기능을 결합했습니다.',
      },
      {
        title: '전체 화면 자동 숨김',
        body: '전체 화면 게임, 동영상 감상, 프레젠테이션 중에는 자동으로 모습을 감춥니다.',
      },
    ],
  },
  privacy: {
    heading: '네이티브 Rust 속도. 원격 측정 제로.',
    subheading:
      '웹 래퍼, 계정 로그인, 백그라운드 추적기 없이 제작되었습니다. 메모와 클립보드의 모든 데이터는 내 드라이브에만 남습니다.',
    metrics: [
      { label: '단독 실행 파일', value: '~2 MB', detail: '빠른 다운로드와 즉각적인 실행' },
      { label: '메모리 점유율', value: '15-40 MB', detail: '브라우저 탭 하나보다 가벼운 리소스' },
      { label: '추적 및 광고', value: '0', detail: '계정이나 클라우드 동기화 불필요' },
    ],
    filesTitle: '휴대용 로컬 폴더 구조',
    filesBody:
      '설정과 상태 파일이 실행 파일 바로 옆에 저장되어 백업이나 확인이 간편합니다.',
    files: [
      { name: 'config.toml', role: '독 설정, 활성 탭, 테마 및 캘린더 링크' },
      { name: 'notes.json', role: '암호화된 로컬 메모 및 빠른 알림' },
      { name: 'shelf.json', role: '임시 파일 선반 상태 및 고정 항목' },
    ],
  },
  download: {
    heading: 'Windows 11에서 바로 시작하세요.',
    subheading:
      'Microsoft Store에서 직접 설치하거나 GitHub에서 단독 실행 버전을 다운로드할 수 있습니다.',
    storeBtn: 'Microsoft Store에서 받기',
    githubBtn: 'GitHub Releases',
    shortcutsHeading: '핵심 조작법',
    shortcuts: [
      { keys: 'Alt + Space', action: '앱, 파일 및 설정 통합 검색 열기' },
      { keys: '상단 바 호버', action: '다이나믹 아일랜드 탭 펼치기' },
      { keys: '아일랜드로 드래그', action: '파일 선반에 임시 보관하기' },
    ],
  },
  footer: {
    license: 'MIT 라이선스. 무료 오픈소스 소프트웨어.',
    credit: 'Rover1218 개발 프로젝트. PixelPerch Labs 소개 페이지.',
    repoLink: 'GitHub 저장소',
    releasesLink: '릴리스',
  },
};
