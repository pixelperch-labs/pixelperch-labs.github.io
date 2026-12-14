import type { TranslationContent } from './types';

export const es: TranslationContent = {
  meta: {
    title: 'PixelPerch | Dynamic Island y Glass Dock para Windows 11',
    description:
      'Dynamic Island de código abierto en Rust y dock translúcido opcional para Windows 11. Ligero, local y gratuito bajo licencia MIT.',
  },
  nav: {
    features: 'Funciones',
    dock: 'Glass Dock',
    privacy: 'Privacidad',
    download: 'Descargar',
    github: 'GitHub',
    languageLabel: 'Idioma',
  },
  hero: {
    headline: 'Una Dynamic Island discreta para Windows 11.',
    subheadline:
      'Controles de música, búsqueda Alt+Space, bandeja de archivos, historial del portapapeles y un dock de cristal opcional en un binario Rust de 2 MB.',
    primaryCta: 'Descargar para Windows 11',
  },
  simulator: {
    hint: 'Haz clic en cualquier pestaña de la isla o alterna el Glass Dock inferior.',
    collapsedLabel: 'Pasa el cursor o haz clic para expandir',
    dockToggleOn: 'Glass Dock: Visible',
    dockToggleOff: 'Glass Dock: Oculto',
    tabs: {
      music: 'Música',
      search: 'Buscar',
      shelf: 'Archivos',
      clipboard: 'Portapapeles',
      calendar: 'Calendario',
      controls: 'Controles',
    },
    music: {
      track: 'Midnight Telemetry',
      artist: 'Kiasmos',
      lyric: 'Pulso suave de sintetizador sobre el escritorio',
    },
    search: {
      placeholder: 'Alt + Space para buscar apps, ajustes o archivos...',
      recentLabel: 'Elementos recientes',
      items: ['Configuración de pantalla', 'Terminal', 'config.toml', 'Calculadora: 24 * 60 = 1440'],
    },
    shelf: {
      title: 'Bandeja temporal de archivos',
      hint: 'Suelta archivos aquí, cambia de carpeta y arrástralos fuera cuando quieras.',
      files: [
        { name: 'design-spec-v2.pdf', size: '4.2 MB' },
        { name: 'release-notes.md', size: '18 KB' },
      ],
    },
    clipboard: {
      title: 'Portapapeles local cifrado',
      pinned: 'Fijado',
      items: [
        'winget install Rover1218.PixelPerch',
        'https://github.com/Rover1218/PixelPerch',
        'cargo build --release',
      ],
    },
    calendar: {
      title: 'Agenda y recordatorios',
      inputPlaceholder: 'Escribe "llamar a mamá 6pm" para añadir un recordatorio',
      events: [
        { time: '14:30', title: 'Revisión de diseño', source: 'Google Calendar' },
        { time: '18:00', title: 'Llamar a mamá', source: 'Recordatorio' },
      ],
    },
    controls: {
      wifi: 'Wi-Fi',
      bluetooth: 'Bluetooth',
      nightLight: 'Luz nocturna',
      volume: 'Volumen',
      brightness: 'Brillo',
    },
  },
  modules: {
    heading: 'Todo vive dentro de una píldora superior.',
    subheading:
      'Pasa el cursor sobre el reloj en la parte superior de la pantalla para abrir herramientas sin cambiar de ventana.',
    items: [
      {
        id: 'music',
        title: 'Multimedia y letras sincronizadas',
        description:
          'Controla la reproducción, mueve la barra de progreso, ajusta el volumen y sigue letras sincronizadas para cualquier audio en tu PC.',
      },
      {
        id: 'search',
        title: 'Búsqueda global al instante',
        description:
          'Abre aplicaciones, entra en ajustes de Windows, encuentra archivos, haz cálculos rápidos o recupera tus últimos 10 elementos.',
        shortcut: 'Alt + Space',
      },
      {
        id: 'shelf',
        title: 'Bandeja de archivos arrastrable',
        description:
          'Deja archivos en la isla mientras navegas entre carpetas o programas y vuelve a arrastrarlos cuando los necesites.',
      },
      {
        id: 'clipboard',
        title: 'Historial del portapapeles',
        description:
          'Busca, fija, pega o arrastra textos y elementos copiados anteriormente. Guardado de forma local y cifrada.',
      },
      {
        id: 'calendar',
        title: 'Calendario y texto natural',
        description:
          'Conecta Google Calendar, Outlook o Todoist mediante enlaces privados, o escribe recordatorios simples como "llamar a mamá 6pm".',
      },
      {
        id: 'utilities',
        title: 'Utilidades diarias integradas',
        description:
          'Incluye controles rápidos de Wi-Fi, Bluetooth, brillo y luz nocturna, además de conversor de archivos, temporizador Pomodoro, notas, clima y tiempo de uso.',
      },
    ],
  },
  dock: {
    heading: 'Un Glass Dock opcional que reemplaza la barra de tareas.',
    subheading:
      'Activa el dock translúcido en ajustes para ocultar la barra nativa de Windows 11 y mantener un escritorio limpio.',
    points: [
      {
        title: 'Control modular de pestañas',
        body: 'Activa solo las pestañas que usas y oculta el resto para una barra superior mínima.',
      },
      {
        title: 'Fondos diarios y temas',
        body: 'Combina superficies translúcidas con temas personalizados y renovación diaria de fondos.',
      },
      {
        title: 'Ocultación automática en pantalla completa',
        body: 'Desaparece automáticamente durante juegos, vídeos y presentaciones a pantalla completa.',
      },
    ],
  },
  privacy: {
    heading: 'Velocidad nativa en Rust. Cero telemetría.',
    subheading:
      'Construido sin capas web, cuentas de usuario ni rastreadores en segundo plano. Cada byte de tus notas y portapapeles se queda en tu disco.',
    metrics: [
      { label: 'Binario independiente', value: '~2 MB', detail: 'Descarga rápida y arranque inmediato' },
      { label: 'Consumo de memoria', value: '15-40 MB', detail: 'Más ligero que una sola pestaña del navegador' },
      { label: 'Rastreo y anuncios', value: '0', detail: 'Sin cuentas ni sincronización en la nube' },
    ],
    filesTitle: 'Estructura portátil en carpeta local',
    filesBody:
      'La configuración y el estado viven junto al ejecutable para respaldar o revisar todo fácilmente.',
    files: [
      { name: 'config.toml', role: 'Estado del dock, pestañas activas, tema y calendario' },
      { name: 'notes.json', role: 'Notas locales cifradas y recordatorios rápidos' },
      { name: 'shelf.json', role: 'Estado de la bandeja temporal y elementos fijados' },
    ],
  },
  download: {
    heading: 'Listo para Windows 11.',
    subheading:
      'Instálalo directamente desde Microsoft Store o descarga la versión independiente en GitHub.',
    storeBtn: 'Obtener en Microsoft Store',
    githubBtn: 'GitHub Releases',
    shortcutsHeading: 'Interacciones esenciales',
    shortcuts: [
      { keys: 'Alt + Space', action: 'Abrir búsqueda global de apps, archivos y ajustes' },
      { keys: 'Cursor en la píldora', action: 'Expandir las pestañas de la Dynamic Island' },
      { keys: 'Arrastrar a la isla', action: 'Guardar archivos temporalmente en la bandeja' },
    ],
  },
  footer: {
    license: 'Licencia MIT. Software libre y de código abierto.',
    credit: 'Proyecto de Rover1218. Sitio de presentación por PixelPerch Labs.',
    repoLink: 'Repositorio en GitHub',
    releasesLink: 'Versiones',
  },
};
