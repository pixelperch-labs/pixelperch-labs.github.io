import type { TranslationContent } from './types';

export const es: TranslationContent = {
  meta: {
    title: 'PixelPerch — Dynamic Island y Glass Dock gratis para Windows 11 (Rust, Código Abierto)',
    description:
      'Descarga PixelPerch para Windows 11: Dynamic Island de 2 MB en Rust con letras de música, búsqueda Alt+Space, accesos de IA, bandeja de archivos, conversor offline, portapapeles y dock de cristal opcional.',
  },
  nav: {
    island: 'La Isla',
    dock: 'Glass Dock',
    tools: 'Herramientas',
    install: 'Instalar',
    privacy: 'Privacidad',
    faq: 'FAQ',
    github: 'GitHub',
    languageLabel: 'Idioma',
  },
  hero: {
    headline: 'Una Dynamic Island y un dock de cristal para Windows 11.',
    subheadline:
      'Un pequeño archivo de 2 MB escrito en Rust. Apunta a la píldora superior para abrir música, búsqueda Alt+Space, accesos a IA, bandeja de archivos, portapapeles y controles rápidos.',
    downloadExe: 'Descargar PixelPerch-Setup.exe',
    microsoftStore: 'Obtener en Microsoft Store',
    githubRepo: 'Código en GitHub (MIT)',
    filmCaption:
      'Captura real de PixelPerch: la isla se abre con música, se escribe un recordatorio, se suelta un archivo en la bandeja y el cursor recorre el dock de cristal.',
    closedCaption: 'Píldora cerrada en la parte superior central de Windows 11 mostrando hora y fecha.',
    pillars: [
      {
        title: 'Ligero (~2 MB)',
        body: 'Consume habitualmente entre 15 y 40 MB de memoria y casi nada de procesador. Rust nativo sin capas web.',
      },
      {
        title: 'Privado por defecto',
        body: 'Sin cuentas, sin anuncios y sin rastreo. Ajustes, notas y portapapeles se guardan en una sola carpeta local.',
      },
      {
        title: 'Nunca estorba',
        body: 'Se oculta automáticamente en juegos y vídeos a pantalla completa, y se reduce a una línea fina sobre ventanas maximizadas.',
      },
    ],
  },
  island: {
    heading: 'La isla: 14 pestañas modulares en una sola píldora superior.',
    subheading:
      'Apunta a la píldora para abrirla. Haz clic derecho en el icono de PixelPerch junto al reloj para abrir Ajustes y activar o desactivar cada pestaña.',
    extrasNote:
      'También incluye Todo con fechas naturales, avisos emergentes de volumen, brillo, micrófono y Bloq Mayús, y temas de color adaptados al fondo de pantalla.',
    tabs: [
      {
        id: 'music',
        label: 'Música',
        title: 'Música y letras sincronizadas',
        description:
          'Controla lo que suena en tu PC con barra de progreso ondulada, volumen y letras sincronizadas opcionales mediante LRCLIB.',
        image: '/assets/pixelperch/music.png',
      },
      {
        id: 'search',
        label: 'Buscar',
        title: 'Búsqueda global',
        description:
          'Encuentra aplicaciones, ajustes de Windows y archivos locales al instante. Sin escribir nada, muestra los últimos 10 elementos abiertos.',
        image: '/assets/pixelperch/search.png',
        shortcut: 'Alt + Space',
      },
      {
        id: 'ai',
        label: 'IA',
        title: 'Lanzador rápido de IA',
        description:
          'Abre ChatGPT, Claude, Gemini y otros asistentes en tu navegador a un clic desde la isla superior.',
        image: '/assets/pixelperch/ai.png',
      },
      {
        id: 'calendar',
        label: 'Calendario',
        title: 'Calendario y recordatorios',
        description:
          'Consulta el mes, sincroniza Google Calendar, Outlook o Todoist con enlace secreto y escribe recordatorios en texto natural.',
        image: '/assets/pixelperch/calendar.png',
      },
      {
        id: 'notes',
        label: 'Notas',
        title: 'Notas rápidas',
        description:
          'Anota cualquier idea sin abrir otro programa. Cada nota se guarda automáticamente en tu equipo.',
        image: '/assets/pixelperch/notes.png',
      },
      {
        id: 'shelf',
        label: 'Bandeja',
        title: 'Bandeja de archivos arrastrable',
        description:
          'Suelta archivos en la isla, cambia de carpeta o aplicación y vuelve a arrastrarlos en modo Copiar o Mover.',
        image: '/assets/pixelperch/shelf.png',
      },
      {
        id: 'widgets',
        label: 'Widgets',
        title: 'Clima, discos y temporizador',
        description:
          'Consulta el clima con Open-Meteo, supervisa el espacio de tus unidades y utiliza el temporizador integrado.',
        image: '/assets/pixelperch/widgets.png',
      },
      {
        id: 'wallpapers',
        label: 'Fondos',
        title: 'Fondos curados y diarios',
        description:
          'Explora colecciones como Calm, Nature y Space adaptadas a tu pantalla, o activa Daily para estrenar fondo cada día.',
        image: '/assets/pixelperch/wallpapers.png',
      },
      {
        id: 'tools',
        label: 'Herramientas',
        title: 'Capturas y conversor offline',
        description:
          'Captura regiones o ventanas con Ctrl+Impr Pant y convierte imágenes, audio, vídeo, PDF y documentos sin conexión.',
        image: '/assets/pixelperch/tools.png',
        shortcut: 'Ctrl + PrtSc',
      },
      {
        id: 'taskmgr',
        label: 'Tareas',
        title: 'Mini administrador de tareas',
        description:
          'Observa el estado de tu PC al instante y cierra aplicaciones bloqueadas con un clic.',
        image: '/assets/pixelperch/taskmgr.png',
      },
      {
        id: 'screentime',
        label: 'Uso',
        title: 'Tiempo de pantalla local',
        description:
          'Revisa cuánto tiempo usaste cada aplicación hoy y en los últimos 7 días. Los datos nunca salen de tu PC.',
        image: '/assets/pixelperch/screentime.png',
      },
      {
        id: 'clipboard',
        label: 'Portapapeles',
        title: 'Historial del portapapeles',
        description:
          'Guarda hasta 200 elementos copiados para pegar, fijar, buscar o arrastrar. Las copias de gestores de contraseñas se cifran.',
        image: '/assets/pixelperch/clipboard.png',
      },
      {
        id: 'notifications',
        label: 'Avisos',
        title: 'Centro de notificaciones',
        description:
          'Consulta y gestiona las mismas notificaciones del centro de Windows directamente en la isla.',
        image: '/assets/pixelperch/notifications.png',
      },
      {
        id: 'controls',
        label: 'Controles',
        title: 'Controles rápidos del sistema',
        description:
          'Ajusta volumen, brillo, redes Wi-Fi, dispositivos Bluetooth, modo avión, luz nocturna, accesibilidad y proyección.',
        image: '/assets/pixelperch/controls.png',
      },
    ],
  },
  dock: {
    heading: 'Un Glass Dock opcional que sustituye la barra de tareas.',
    subheading:
      'Desactivado al inicio. Actívalo en Ajustes, Barra de tareas para sustituir la barra nativa de Windows 11 por un dock translúcido.',
    caption: 'Glass Dock oficial de PixelPerch con apps fijadas, indicador activo, contador de avisos, batería, micrófono y reloj.',
    features: [
      'Aplicaciones fijadas, abiertas y vistas previas en vivo de cada ventana',
      'Iconos de bandeja del sistema, batería, micrófono y reloj opcional',
      'Contador de notificaciones sin leer sobre cada aplicación',
      'Ubicación abajo, arriba, izquierda o derecha, en una o todas las pantallas',
      'Anclado al borde como la isla o flotando libremente',
      'Ocultación automática con ventanas maximizadas, reordenar arrastrando y soltar archivos sobre una app para abrirlos',
    ],
    recoveryNote:
      'Recuperación segura: haz clic derecho en el dock para devolver la barra de Windows en cualquier momento; si PixelPerch se detiene inesperadamente, la barra nativa regresa sola.',
  },
  utilities: {
    heading: 'Conversor offline, vista previa con Espacio y atajos.',
    subheading:
      'Utilidades diarias integradas que se ejecutan en tu Windows 11 sin subir archivos a páginas externas.',
    keysTitle: 'Atajos de teclado',
    keys: [
      { key: 'Alt + Space', action: 'Búsqueda global (Enter abre, Ctrl+Enter abre la carpeta, Esc cierra)' },
      { key: 'Ctrl + Print Screen', action: 'Captura de región o ventana (Enter captura pantalla completa)' },
      { key: 'Space en Explorador', action: 'Vista previa rápida de archivo (flechas cambian, Space/Esc cierra)' },
      { key: 'Win + 1 a Win + 9', action: 'Abre o cambia a las aplicaciones del Glass Dock' },
    ],
    converterTitle: 'Conversor local de formatos',
    converterNote:
      'Arrastra archivos a "Convert" en la isla o selecciónalos en Herramientas. El archivo original nunca se sobrescribe. Todo ocurre en tu PC.',
    converterFromHeader: 'Origen',
    converterIntoHeader: 'Convierte a',
    conversions: [
      { from: 'Imágenes', into: 'PNG, JPG, TIFF, BMP o un único PDF combinado' },
      { from: 'Audio', into: 'MP3, M4A, WAV, FLAC' },
      { from: 'Vídeo', into: 'MP4, MP4 comprimido o solo audio' },
      { from: 'PDF', into: 'Word, texto plano o imagen por cada página' },
      { from: 'Word, RTF, ODT, Texto', into: 'PDF, Word, texto, RTF o imágenes' },
      { from: 'Excel, ODS, CSV', into: 'PDF, Excel o CSV (un archivo por hoja)' },
      { from: 'PowerPoint, ODP', into: 'PDF, PowerPoint o imágenes de diapositivas' },
    ],
    remindersTitle: 'Recordatorios en lenguaje natural',
    remindersNote: 'Escribe qué y cuándo en Calendario; PixelPerch te muestra lo que entendió antes de pulsar Enter.',
    reminders: [
      { input: 'call mum 6pm', output: 'Hoy a las 18:00 (o en el día elegido)' },
      { input: 'dentist tomorrow 9:30', output: 'Mañana a las 09:30' },
      { input: 'report friday 10am', output: 'Próximo viernes a las 10:00' },
      { input: 'tea in 5 min', output: 'Dentro de cinco minutos' },
    ],
  },
  install: {
    heading: 'Instala PixelPerch en Windows 11.',
    subheading:
      'Gratis y de código abierto bajo MIT. Elige uno de los dos métodos siguientes (solo se ejecuta una copia a la vez).',
    storeTitle: 'Opción 1: Microsoft Store (Recomendado)',
    storeBody:
      'Abre PixelPerch en Microsoft Store y pulsa Obtener. Windows no muestra avisos de SmartScreen y las actualizaciones son automáticas.',
    storeCta: 'Abrir en Microsoft Store',
    exeTitle: 'Opción 2: Instalador de GitHub (PixelPerch-Setup.exe)',
    exeSteps: [
      'Descarga PixelPerch-Setup.exe desde GitHub Releases y ábrelo.',
      'Si Windows muestra "Windows protegió tu PC" (binario open-source sin certificado de pago), pulsa Más información y luego Ejecutar de todas formas.',
      'Elige carpeta y pulsa Instalar. Acepta una vez el permiso si deseas ver notificaciones de Windows en la isla.',
      'Comprueba GitHub cada 10 minutos y muestra un botón Actualizar solo cuando tú decides instalar.',
    ],
    exeCta: 'Descargar PixelPerch-Setup.exe',
    permissionTitle: '¿Para qué sirve ese único permiso?',
    permissionBody:
      'Windows solo permite leer notificaciones a apps empaquetadas. PixelPerch incluye un pequeño paquete firmado con un certificado local de un solo uso cuya clave se destruyó tras firmar. Al desinstalar se eliminan ambos.',
    setupCaption: 'Ventana oficial del instalador de PixelPerch en Windows 11.',
  },
  privacy: {
    heading: 'Red transparente y datos locales.',
    subheading:
      'Cero cuentas, cero analíticas y cero subidas de archivos. Cada conexión externa responde únicamente a funciones que activas.',
    onlineTitle: 'Qué se conecta a internet',
    onlineHeaders: ['Servicio', 'Cuándo', 'Qué recibe'],
    onlineRows: [
      ['GitHub', 'Solo con Setup.exe, cada 10 min si está activo', 'Consulta de última versión'],
      ['Open-Meteo', 'Pestaña Widgets al escribir una ciudad', 'Nombre de la ciudad'],
      ['Wallhaven, Picsum, Bing', 'Pestaña Fondos o fondo diario', 'Categoría seleccionada'],
      ['LRCLIB', 'Con música y letras sincronizadas activas', 'Título y artista de la canción'],
      ['Google Calendar / Outlook / Todoist', 'Cada 30 min tras pegar tu enlace privado', 'Lectura del calendario'],
      ['Google', 'Solo al elegir "Buscar en la web..."', 'Texto de búsqueda'],
    ],
    dataTitle: 'Tu carpeta local de datos',
    dataPathNote:
      'Guardada junto a pixelperch.exe (%LOCALAPPDATA%\\Programs\\PixelPerch\\data). Las copias de gestores de contraseñas y enlaces de calendario se cifran con tu cuenta de Windows.',
    dataRows: [
      { file: 'config.toml', detail: 'Ajustes, dock, pestañas activas y tema' },
      { file: 'clipboard\\', detail: 'Hasta 200 elementos copiados (imágenes máx. 200 MB)' },
      { file: 'notes.json & reminders.json', detail: 'Notas rápidas y recordatorios locales' },
      { file: 'calendars.json', detail: 'Enlaces privados cifrados de tus calendarios' },
      { file: 'shelf.json & screentime.json', detail: 'Referencias de bandeja y uso local de 14 días' },
    ],
  },
  faq: {
    heading: 'Preguntas frecuentes.',
    subheading: 'Respuestas directas a las dudas más comunes sobre instalación y uso en Windows 11.',
    items: [
      {
        q: '¿PixelPerch es gratuito y de código abierto?',
        a: 'Sí. Es totalmente gratuito, sin anuncios ni versiones de pago, y su código Rust está publicado en GitHub bajo licencia MIT por Rover1218.',
      },
      {
        q: 'Veo cada notificación dos veces en Windows 11. ¿Cómo lo soluciono?',
        a: 'Windows sigue mostrando su propio banner. Ve a Configuración de Windows → Sistema → Notificaciones y desactiva "Mostrar banners de notificación".',
      },
      {
        q: '¿Por qué no aparece una canción en la pestaña Música?',
        a: 'El reproductor debe integrarse con los controles multimedia nativos de Windows. Navegadores, Spotify y la mayoría de reproductores funcionan automáticamente.',
      },
      {
        q: '¿Afecta al rendimiento en juegos o molesta en vídeos a pantalla completa?',
        a: 'No. Escrito en Rust nativo (~2 MB, 15–40 MB de RAM), se oculta automáticamente en juegos y vídeos a pantalla completa y se contrae en ventanas maximizadas.',
      },
      {
        q: '¿Cómo desinstalar PixelPerch por completo?',
        a: 'Abre Configuración de Windows → Aplicaciones → Aplicaciones instaladas → PixelPerch → Desinstalar. En la versión Setup puedes elegir si conservar o borrar tus datos.',
      },
    ],
  },
  footer: {
    license: 'PixelPerch es software de código abierto bajo Licencia MIT.',
    disclaimer:
      'Sitio multilingüe de presentación por PixelPerch Labs basado en Rover1218/PixelPerch. No afiliado a Microsoft ni Apple.',
    repoLink: 'Repositorio GitHub',
    releasesLink: 'Últimas versiones',
    issuesLink: 'Reportar problema',
    storeLink: 'Microsoft Store',
  },
};
