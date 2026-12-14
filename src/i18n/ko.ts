import type { TranslationContent } from './types';

export const ko: TranslationContent = {
  meta: {
    title: 'PixelPerch — Windows 11용 무료 다이나믹 아일랜드 & 글래스 독 (Rust 오픈소스)',
    description:
      'Windows 11용 PixelPerch 다운로드: 2MB Rust 다이나믹 아일랜드로 음악 가사, Alt+Space 검색, AI 런처, 파일 선반, 오프라인 파일 변환, 클립보드 기록, 선택형 글래스 독을 한 번에 사용하세요.',
  },
  nav: {
    island: '아일랜드',
    dock: '글래스 독',
    tools: '도구·단축키',
    install: '설치 방법',
    privacy: '개인정보',
    faq: 'FAQ',
    github: 'GitHub',
    languageLabel: '언어',
  },
  hero: {
    headline: 'Windows 11을 위한 다이나믹 아일랜드와 글래스 독.',
    subheadline:
      'Rust로 만든 2MB 단일 파일. 화면 상단 알약 바에 마우스를 올리면 음악, Alt+Space 검색, AI 바로가기, 파일 선반, 클립보드 기록, 빠른 설정이 바로 열립니다.',
    downloadExe: 'PixelPerch-Setup.exe 다운로드',
    microsoftStore: 'Microsoft Store에서 받기',
    githubRepo: 'GitHub 소스 보기 (MIT)',
    filmCaption:
      'PixelPerch 실제 구동 화면: 음악과 함께 아일랜드가 열리고, 알림 입력과 파일 선반 드롭, 하단 글래스 독 탐색이 매끄럽게 이어집니다.',
    closedCaption: '평소에는 Windows 11 상단 중앙에 시간과 날짜만 조용히 표시합니다.',
    pillars: [
      {
        title: '초경량 (~2 MB)',
        body: '평상시 메모리 15~40 MB, CPU 점유율은 거의 0에 가깝습니다. 웹 래퍼 없는 순수 네이티브 Rust 앱입니다.',
      },
      {
        title: '기본 로컬 프라이버시',
        body: '계정 로그인, 광고, 추적이 전혀 없습니다. 설정, 메모, 클립보드 기록은 PC의 단일 폴더에만 보관됩니다.',
      },
      {
        title: '방해 없는 자동 숨김',
        body: '전체 화면 게임·동영상에서는 자동으로 숨고, 최대화 창 위에서는 얇은 선으로 줄어듭니다.',
      },
    ],
  },
  island: {
    heading: '아일랜드: 상단 알약 하나에 담긴 14개 모듈 탭.',
    subheading:
      '상단 알약에 커서를 올리면 열립니다. 시계 옆 PixelPerch 아이콘을 우클릭해 설정에서 원하는 탭만 켜거나 끌 수 있습니다.',
    extrasNote:
      '자연어 날짜를 지원하는 Todo, 볼륨·밝기·마이크·Caps Lock 순간 팝업, 바탕화면 색상을 자동 추출하는 Wallpaper 테마도 포함되어 있습니다.',
    tabs: [
      {
        id: 'music',
        label: '음악',
        title: '음악 제어 및 동기화 가사',
        description:
          'PC에서 재생 중인 오디오를 물결형 탐색 바, 볼륨 슬라이더, 선택형 LRCLIB 동기화 가사와 함께 제어합니다.',
        image: '/assets/pixelperch/music.png',
      },
      {
        id: 'search',
        label: '검색',
        title: '통합 글로벌 검색',
        description:
          '앱, Windows 설정, 로컬 파일을 즉시 찾습니다. 아무것도 입력하지 않으면 최근 연 10개 항목을 바로 보여줍니다.',
        image: '/assets/pixelperch/search.png',
        shortcut: 'Alt + Space',
      },
      {
        id: 'ai',
        label: 'AI',
        title: '원클릭 AI 런처',
        description:
          'ChatGPT, Claude, Gemini 등 자주 쓰는 AI 도구를 상단 아일랜드에서 클릭 한 번으로 브라우저에 엽니다.',
        image: '/assets/pixelperch/ai.png',
      },
      {
        id: 'calendar',
        label: '캘린더',
        title: '캘린더 및 자연어 알림',
        description:
          '월간 달력 확인, Google 캘린더·Outlook·Todoist 비공개 링크 연동, "call mum 6pm" 같은 자연어 알림 입력을 지원합니다.',
        image: '/assets/pixelperch/calendar.png',
      },
      {
        id: 'notes',
        label: '메모',
        title: '빠른 스크래치 메모',
        description:
          '별도 메모장을 열지 않고 바로 기록하세요. 작성한 내용은 로컬에 자동 저장됩니다.',
        image: '/assets/pixelperch/notes.png',
      },
      {
        id: 'shelf',
        label: '파일 선반',
        title: '드래그 앤 드롭 파일 선반',
        description:
          '파일을 아일랜드에 잠시 올려두고 다른 폴더나 앱으로 이동한 뒤 복사 또는 이동 모드로 다시 끌어다 놓으세요.',
        image: '/assets/pixelperch/shelf.png',
      },
      {
        id: 'widgets',
        label: '위젯',
        title: '날씨·드라이브·타이머',
        description:
          'Open-Meteo 실시간 날씨, 로컬 디스크 용량 확인, 내장 타이머를 한 화면에서 확인합니다.',
        image: '/assets/pixelperch/widgets.png',
      },
      {
        id: 'wallpapers',
        label: '배경화면',
        title: '큐레이션 및 일일 배경화면',
        description:
          'Calm, Nature, Space 등 해상도에 맞춘 배경화면을 탐색하거나 Daily를 켜 매일 새 바탕화면을 적용하세요.',
        image: '/assets/pixelperch/wallpapers.png',
      },
      {
        id: 'tools',
        label: '도구',
        title: '스크린샷 및 오프라인 변환기',
        description:
          'Ctrl+Print Screen으로 화면을 캡처하고 이미지·오디오·비디오·PDF·오피스 문서를 오프라인으로 변환합니다.',
        image: '/assets/pixelperch/tools.png',
        shortcut: 'Ctrl + PrtSc',
      },
      {
        id: 'taskmgr',
        label: '작업 관리',
        title: '미니 작업 관리자',
        description:
          '현재 PC 리소스 상태를 확인하고 응답 없는 앱을 닫기 버튼 하나로 바로 종료할 수 있습니다.',
        image: '/assets/pixelperch/taskmgr.png',
      },
      {
        id: 'screentime',
        label: '사용 시간',
        title: '로컬 스크린 타임',
        description:
          '오늘과 최근 7일간 앱별 사용 시간을 확인합니다. 기록은 외부로 전송되지 않으며 언제든 삭제할 수 있습니다.',
        image: '/assets/pixelperch/screentime.png',
      },
      {
        id: 'clipboard',
        label: '클립보드',
        title: '클립보드 기록',
        description:
          '최대 200개의 복사 항목을 검색·고정·붙여넣기·드래그할 수 있으며 비밀번호 관리자 복사본은 암호화됩니다.',
        image: '/assets/pixelperch/clipboard.png',
      },
      {
        id: 'notifications',
        label: '알림',
        title: 'Windows 알림 피드',
        description:
          'Windows 알림 센터에 도착하는 알림을 아일랜드 안에서 바로 확인하고 관리합니다.',
        image: '/assets/pixelperch/notifications.png',
      },
      {
        id: 'controls',
        label: '빠른 제어',
        title: '시스템 빠른 설정',
        description:
          '음량, 밝기, Wi-Fi, 블루투스, 비행기 모드, 야간 모드, 접근성, 화면 캐스팅을 즉시 조작합니다.',
        image: '/assets/pixelperch/controls.png',
      },
    ],
  },
  dock: {
    heading: 'Windows 11 작업 표시줄을 대체하는 선택형 글래스 독.',
    subheading:
      '초기에는 꺼져 있습니다. 설정 → 작업 표시줄에서 켜면 기본 작업 표시줄을 반투명 글래스 독으로 교체할 수 있습니다.',
    caption: '고정 앱, 활성 표시기, 읽지 않은 알림 배지, 배터리, 마이크, 시계가 표시된 PixelPerch 공식 글래스 독.',
    features: [
      '고정 앱, 실행 중인 앱 및 열린 창의 실시간 미리보기 지원',
      '시스템 트레이 아이콘, 배터리 잔량, 마이크 표시 및 선택형 시계',
      '앱 아이콘 위에 읽지 않은 알림 개수 배지 표시',
      '하단·상단·좌측·우측 배치 및 단일/전체 모니터 선택 가능',
      '화면 가장자리에 붙이거나 플로팅 스타일로 자유롭게 배치',
      '최대화 시 자동 숨김, 드래그 순서 변경, 앱 아이콘에 파일 드롭해 바로 열기 지원',
    ],
    recoveryNote:
      '안전한 작업 표시줄 복구: 독을 우클릭해 언제든 Windows 기본 작업 표시줄로 되돌릴 수 있으며, 예기치 않게 종료되어도 기본 작업 표시줄이 자동 복원됩니다.',
  },
  utilities: {
    heading: '오프라인 파일 변환기, Space 미리보기 및 단축키.',
    subheading:
      '파일을 외부 웹사이트에 업로드하지 않고 내 Windows 11 PC에서 바로 실행되는 일상 유틸리티입니다.',
    keysTitle: '핵심 단축키',
    keys: [
      { key: 'Alt + Space', action: '통합 검색 (Enter 열기, Ctrl+Enter 폴더 열기, Esc 닫기)' },
      { key: 'Ctrl + Print Screen', action: '영역 또는 창 스크린샷 (Enter 전체 화면 캡처)' },
      { key: '탐색기에서 Space', action: '빠른 파일 미리보기 (방향키로 이동, Space/Esc 닫기)' },
      { key: 'Win + 1 ~ Win + 9', action: '글래스 독에 배치된 앱 실행 및 전환' },
    ],
    converterTitle: '로컬 파일 포맷 변환기',
    converterNote:
      '파일을 아일랜드의 "Convert"에 드롭하거나 도구 탭에서 선택하세요. 원본 파일은 절대 덮어쓰지 않으며 모든 변환이 PC 내에서 처리됩니다.',
    converterFromHeader: '원본 형식',
    converterIntoHeader: '변환 가능 형식',
    conversions: [
      { from: '이미지', into: 'PNG, JPG, TIFF, BMP 또는 여러 장을 하나의 PDF로' },
      { from: '오디오', into: 'MP3, M4A, WAV, FLAC' },
      { from: '비디오', into: 'MP4, 용량 축소 MP4 또는 오디오만 추출' },
      { from: 'PDF', into: 'Word, 텍스트 또는 각 페이지 이미지' },
      { from: 'Word, RTF, ODT, 텍스트', into: 'PDF, Word, 텍스트, RTF 또는 이미지' },
      { from: 'Excel, ODS, CSV', into: 'PDF, Excel 또는 시트별 CSV 파일' },
      { from: 'PowerPoint, ODP', into: 'PDF, PowerPoint 또는 슬라이드 이미지' },
    ],
    remindersTitle: '자연어 알림 입력',
    remindersNote: '캘린더 탭에 할 일과 시간을 입력하면 Enter를 누르기 전에 인식된 시각을 미리 보여줍니다.',
    reminders: [
      { input: 'call mum 6pm', output: '오늘 18:00 (또는 선택한 날짜)' },
      { input: 'dentist tomorrow 9:30', output: '내일 09:30' },
      { input: 'report friday 10am', output: '다음 금요일 10:00' },
      { input: 'tea in 5 min', output: '지금으로부터 5분 뒤' },
    ],
  },
  install: {
    heading: 'Windows 11에 PixelPerch 설치하기.',
    subheading:
      'MIT 라이선스 무료 오픈소스입니다. 아래 두 가지 방법 중 하나만 선택해 설치하세요.',
    storeTitle: '방법 1: Microsoft Store (권장)',
    storeBody:
      'Microsoft Store에서 PixelPerch를 열고 받기를 클릭하세요. SmartScreen 경고 없이 바로 설치되며 Store가 자동으로 최신 버전을 유지합니다.',
    storeCta: 'Microsoft Store에서 열기',
    exeTitle: '방법 2: GitHub 설치 파일 (PixelPerch-Setup.exe)',
    exeSteps: [
      'GitHub Releases에서 PixelPerch-Setup.exe를 다운로드해 실행합니다.',
      '유료 인증서 미서명으로 인해 "Windows의 PC 보호"가 뜨면 추가 정보 → 실행을 클릭하세요.',
      '설치 폴더를 선택하고 설치를 누릅니다. 아일랜드에서 Windows 알림을 보려면 권한 요청에 예를 선택하세요.',
      '10분마다 GitHub 새 버전을 확인하며 사용자가 원클릭 업데이트를 누를 때만 설치합니다.',
    ],
    exeCta: 'PixelPerch-Setup.exe 다운로드',
    permissionTitle: '설치 시 한 번의 권한 요청이 필요한 이유는?',
    permissionBody:
      'Windows는 패키지 앱에만 시스템 알림 읽기를 허용합니다. PixelPerch는 서명 직후 개인키를 폐기한 일회성 로컬 인증서 패키지를 사용하며, 제거 시 인증서도 함께 삭제됩니다.',
    setupCaption: 'Windows 11용 PixelPerch 공식 설치 창.',
  },
  privacy: {
    heading: '투명한 네트워크 통신과 로컬 데이터.',
    subheading:
      '계정, 분석, 파일 업로드가 전혀 없습니다. 외부 통신은 사용자가 기능을 켤 때만 발생합니다.',
    onlineTitle: '온라인으로 전송되는 항목',
    onlineHeaders: ['서비스', '시점', '전송 내용'],
    onlineRows: [
      ['GitHub', 'Setup.exe 버전에서 업데이트 확인이 켜진 경우 10분마다', '최신 버전 확인 요청'],
      ['Open-Meteo', '위젯 탭에서 지역을 입력한 경우', '입력한 지역명'],
      ['Wallhaven, Picsum, Bing', '배경화면 탭 또는 일일 배경화면 사용 시', '선택한 카테고리'],
      ['LRCLIB', '동기화 가사(기본 꺼짐)를 켜고 음악 재생 시', '곡 제목과 아티스트'],
      ['Google Calendar / Outlook / Todoist', '비공개 링크 등록 후 30분마다', '캘린더 읽기 요청'],
      ['Google', '"웹에서 검색..."을 직접 클릭한 경우에만', '입력한 검색어'],
    ],
    dataTitle: '로컬 데이터 폴더 구조',
    dataPathNote:
      'pixelperch.exe 옆 data 폴더(%LOCALAPPDATA%\\Programs\\PixelPerch\\data)에 저장됩니다. 비밀번호 관리자 클립보드와 캘린더 링크는 Windows 계정으로 암호화됩니다.',
    dataRows: [
      { file: 'config.toml', detail: '설정, 독 켜기/끄기, 활성 탭 및 테마' },
      { file: 'clipboard\\', detail: '클립보드 기록 최대 200개 (이미지 최대 200 MB)' },
      { file: 'notes.json & reminders.json', detail: '로컬 메모 및 활성 알림 목록' },
      { file: 'calendars.json', detail: '암호화된 캘린더 비공개 링크 (일정 내용 미저장)' },
      { file: 'shelf.json & screentime.json', detail: '파일 선반 참조 및 최근 14일 앱 사용 기록' },
    ],
  },
  faq: {
    heading: '자주 묻는 질문.',
    subheading: 'Windows 11 설치 및 사용 중 가장 자주 묻는 질문에 대한 빠른 해결책입니다.',
    items: [
      {
        q: 'PixelPerch는 완전 무료 오픈소스인가요?',
        a: '네. 광고나 유료 플랜이 전혀 없는 무료 소프트웨어이며, Rover1218이 MIT 라이선스로 GitHub에 Rust 전체 소스를 공개했습니다.',
      },
      {
        q: '알림이 두 번씩 뜹니다. 어떻게 해결하나요?',
        a: 'Windows 기본 알림 배너가 함께 뜨기 때문입니다. Windows 설정 → 시스템 → 알림에서 "알림 배너 표시"를 끄면 아일랜드에서만 깔끔하게 볼 수 있습니다.',
      },
      {
        q: '음악 탭에 재생 중인 곡이 나타나지 않습니다.',
        a: '재생 중인 앱이 Windows 기본 미디어 컨트롤을 지원해야 합니다. 브라우저, Spotify 등 대부분의 플레이어는 자동으로 연동됩니다.',
      },
      {
        q: '게임 성능에 영향을 주거나 전체 화면 영상을 가리나요?',
        a: '아니요. 네이티브 Rust(~2 MB, 메모리 15~40 MB)로 매우 가볍고, 전체 화면 게임과 영상에서는 자동으로 숨어 전혀 방해하지 않습니다.',
      },
      {
        q: 'PixelPerch를 깔끔하게 제거하려면 어떻게 하나요?',
        a: 'Windows 설정 → 앱 → 설치된 앱 → PixelPerch → 제거에서 삭제할 수 있습니다. Setup 버전은 설정 유지/삭제를 선택할 수 있습니다.',
      },
    ],
  },
  footer: {
    license: 'PixelPerch는 MIT 라이선스 오픈소스 소프트웨어입니다.',
    disclaimer:
      'Rover1218/PixelPerch를 기반으로 PixelPerch Labs가 제작한 다국어 소개 사이트입니다. Microsoft 또는 Apple과 무관합니다.',
    repoLink: 'GitHub 저장소',
    releasesLink: '최신 릴리스',
    issuesLink: '이슈 제보',
    storeLink: 'Microsoft Store',
  },
};
