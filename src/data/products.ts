export interface Product {
  id: string
  name: string
  accent: 'cyan' | 'magenta' | 'orange'
  tagline: { es: string; en: string }
  description: { es: string; en: string }
  category: { es: string; en: string }
  version: string
  size: string
  platforms: string[]
  downloads: string
  image: string
  screenshots: string[]
  downloadUrl: string
  features: { es: string[]; en: string[] }
  manual: { es: string[]; en: string[] }
}

const IMG = {
  swirl:
    'https://images.unsplash.com/photo-1643139863038-7355941e9e89?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMG5lb24lMjAzZCUyMHNoYXBlc3xlbnwwfHx8fDE3ODY3OTA2OTN8MA&ixlib=rb-4.1.0&q=85',
  phone:
    'https://images.unsplash.com/photo-1672080070762-764c74ee1227?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwzfHxhYnN0cmFjdCUyMG5lb24lMjAzZCUyMHNoYXBlc3xlbnwwfHx8fDE3ODY3OTA2OTN8MA&ixlib=rb-4.1.0&q=85',
  city:
    'https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NjV8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBuZW9uJTIwdGVjaG5vbG9neXxlbnwwfHx8fDE3ODY3OTA2OTN8MA&ixlib=rb-4.1.0&q=85',
  havana:
    'https://images.unsplash.com/photo-1762856901108-aaf5f48515da?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxjdWJhbiUyMGNpdHlzY2FwZSUyMG5pZ2h0fGVufDB8fHx8MTc4Njc5MDY5M3ww&ixlib=rb-4.1.0&q=85',
}

export const CONTACT = {
  whatsapp: 'https://wa.me/5351234567',
  telegram: 'https://t.me/kubatek',
  email: 'jcmachadoh93@gmail.com'
}

export const products: Product[] = [
  {
    id: 'ahora_no',
    name: 'Ahora No',
    accent: 'cyan',
    tagline: {
      es: 'Bloqueo y gestion de llamadas.',
      en: 'Offline maps and transit routes across the island.',
    },
    description: {
      es: 'RutaCuba guarda los mapas de tu provincia directamente en el teléfono y traza rutas de guaguas, taxis y trenes sin gastar un mega. Ideal para moverte por La Habana, Santiago o cualquier municipio sin depender de la señal.',
      en: 'RutaCuba stores your province’s maps right on your phone and plots bus, taxi and train routes without spending a single megabyte. Ideal for getting around Havana, Santiago or any municipality without relying on signal.',
    },
    category: { es: 'Transporte', en: 'Transport' },
    version: '3.2.1',
    size: '24 MB',
    platforms: ['Android 8+'],
    downloads: '12.4k',
    image: IMG.city,
    screenshots: [IMG.city, IMG.phone, IMG.swirl],
    downloadUrl: '#',
    features: {
      es: [
        'Mapas de las 15 provincias descargables por separado',
        'Rutas de guaguas, boteros y trenes con paradas exactas',
        'Cálculo de rutas a pie y en bici sin conexión',
        'Lugares de interés marcados por la comunidad',
        'Modo nocturno de bajo consumo de batería',
      ],
      en: [
        'Maps of all 15 provinces, downloadable separately',
        'Bus, shared-taxi and train routes with exact stops',
        'Walking and cycling directions fully offline',
        'Points of interest marked by the community',
        'Low-battery night mode',
      ],
    },
    manual: {
      es: [
        'Descarga el APK e instálalo activando «orígenes desconocidos» en tu Android.',
        'Abre la app y elige tu provincia para bajar el mapa (hazlo con WiFi).',
        'Marca como favoritas las rutas que usas a diario.',
        'Consulta paradas y horarios sin conexión, directo desde el mapa.',
        'Actualiza los mapas una vez al mes cuando tengas WiFi.',
      ],
      en: [
        'Download the APK and install it allowing «unknown sources» on your Android.',
        'Open the app and pick your province to download the map (do it over WiFi).',
        'Bookmark the routes you use every day.',
        'Check stops and schedules offline, straight from the map.',
        'Update maps once a month whenever you have WiFi.',
      ],
    },
  },
  {
    id: 'enlace',
    name: 'Enlace P2P',
    accent: 'magenta',
    tagline: {
      es: 'Mensajería sin internet: Bluetooth y WiFi Direct.',
      en: 'Messaging without internet: Bluetooth and WiFi Direct.',
    },
    description: {
      es: 'Enlace crea una red entre teléfonos cercanos para chatear, mandar fotos y compartir archivos sin gastar datos. Perfecto para la escuela, el barrio o el viaje en guagua: si estás cerca, estás conectado.',
      en: 'Enlace builds a network between nearby phones to chat, send photos and share files without using any data. Perfect for school, the neighborhood or the bus ride: if you are close, you are connected.',
    },
    category: { es: 'Comunicación', en: 'Communication' },
    version: '2.0.7',
    size: '11 MB',
    platforms: ['Android 8+'],
    downloads: '9.1k',
    image: IMG.swirl,
    screenshots: [IMG.swirl, IMG.phone, IMG.city],
    downloadUrl: '#',
    features: {
      es: [
        'Chats uno a uno y salas de grupo por proximidad',
        'Envío de fotos, audio y APKs sin datos móviles',
        'Alcance extendido saltando de teléfono en teléfono',
        'Cifrado de extremo a extremo en cada mensaje',
        'Sin registro: eliges un apodo y listo',
      ],
      en: [
        'One-to-one chats and proximity group rooms',
        'Send photos, audio and APKs with zero mobile data',
        'Extended range hopping phone to phone',
        'End-to-end encryption on every message',
        'No sign-up: pick a nickname and go',
      ],
    },
    manual: {
      es: [
        'Instala el APK y abre Enlace con Bluetooth y WiFi encendidos.',
        'Elige tu apodo; no necesitas correo ni número de teléfono.',
        'Pulsa «Buscar» para ver los teléfonos cercanos con la app.',
        'Toca un contacto para chatear o arrastra un archivo para enviarlo.',
        'Crea una sala de grupo e invita a los que estén cerca.',
      ],
      en: [
        'Install the APK and open Enlace with Bluetooth and WiFi on.',
        'Pick your nickname; no email or phone number needed.',
        'Tap «Scan» to see nearby phones running the app.',
        'Tap a contact to chat or drag a file to send it.',
        'Create a group room and invite whoever is nearby.',
      ],
    },
  },
  {
    id: 'conectate',
    name: 'Conéctate',
    accent: 'orange',
    tagline: {
      es: 'Gestiona tus sesiones de WiFi público en un toque.',
      en: 'Manage your public WiFi sessions in one tap.',
    },
    description: {
      es: 'Conéctate automatiza el inicio de sesión en los parques y zonas WiFi: guarda tu cuenta, detecta el portal y entra con un solo toque. Además mide tu saldo y te avisa antes de que se acabe el tiempo.',
      en: 'Conéctate automates sign-in at WiFi parks and hotspots: it stores your account, detects the captive portal and logs you in with a single tap. It also tracks your balance and warns you before time runs out.',
    },
    category: { es: 'Utilidades', en: 'Utilities' },
    version: '4.5.0',
    size: '8 MB',
    platforms: ['Android 8+'],
    downloads: '7.8k',
    image: IMG.havana,
    screenshots: [IMG.havana, IMG.city, IMG.phone],
    downloadUrl: '#',
    features: {
      es: [
        'Auto-login en portales cautivos con un toque',
        'Contador de tiempo y saldo en pantalla flotante',
        'Perfiles múltiples para toda la familia',
        'Mapa comunitario de zonas WiFi activas',
        'Widget de apagado automático para ahorrar saldo',
      ],
      en: [
        'One-tap auto-login on captive portals',
        'Floating time and balance counter',
        'Multiple profiles for the whole family',
        'Community map of active WiFi zones',
        'Auto-disconnect widget to save balance',
      ],
    },
    manual: {
      es: [
        'Instala la app y agrega tu cuenta de navegación en «Perfiles».',
        'Activa el permiso de accesibilidad que la app te solicita.',
        'Al llegar a una zona WiFi, abre Conéctate y pulsa el botón grande.',
        'Vigila tu tiempo restante en la burbuja flotante.',
        'Pulsa «Cortar» al terminar para no gastar saldo de más.',
      ],
      en: [
        'Install the app and add your browsing account under «Profiles».',
        'Grant the accessibility permission the app asks for.',
        'At a WiFi zone, open Conéctate and press the big button.',
        'Watch your remaining time in the floating bubble.',
        'Tap «Cut» when done so you do not waste balance.',
      ],
    },
  },
  {
    id: 'cubamarket',
    name: 'CubaMarket',
    accent: 'cyan',
    tagline: {
      es: 'Clasificados que sincronizan cuando hay red.',
      en: 'Classifieds that sync whenever there is signal.',
    },
    description: {
      es: 'CubaMarket es una tienda de anuncios pensada para la conectividad cubana: redacta tu anuncio offline y se publica solo cuando el teléfono agarre señal. Compra y vende de todo, con fotos comprimidas para gastar lo mínimo.',
      en: 'CubaMarket is a classifieds board built for Cuban connectivity: draft your listing offline and it auto-publishes the moment your phone catches signal. Buy and sell anything, with compressed photos that use almost no data.',
    },
    category: { es: 'Comercio', en: 'Commerce' },
    version: '1.9.3',
    size: '15 MB',
    platforms: ['Android 8+'],
    downloads: '5.6k',
    image: IMG.phone,
    screenshots: [IMG.phone, IMG.swirl, IMG.havana],
    downloadUrl: '#',
    features: {
      es: [
        'Redacción de anuncios 100% offline con publicación automática',
        'Fotos comprimidas inteligentes (menos de 100 KB)',
        'Búsqueda por provincia, municipio y categoría',
        'Chat integrado con mensajes en cola sin conexión',
        'Alertas de precio para lo que estás buscando',
      ],
      en: [
        'Fully offline listing drafts with auto-publish',
        'Smart photo compression (under 100 KB)',
        'Search by province, municipality and category',
        'Built-in chat with offline message queue',
        'Price alerts for what you are hunting',
      ],
    },
    manual: {
      es: [
        'Instala el APK y crea tu perfil con solo un apodo y tu provincia.',
        'Pulsa «+» para redactar tu anuncio; no necesitas conexión.',
        'Adjunta fotos: la app las comprime sola para ahorrar datos.',
        'El anuncio se publica automáticamente cuando haya red.',
        'Responde ofertas desde el chat; los mensajes se encolan offline.',
      ],
      en: [
        'Install the APK and set up your profile with just a nickname and province.',
        'Tap «+» to draft your listing; no connection needed.',
        'Attach photos: the app compresses them to save data.',
        'Your listing auto-publishes as soon as there is signal.',
        'Reply to offers in chat; messages queue while offline.',
      ],
    },
  },
  {
    id: 'islabooks',
    name: 'IslaBooks',
    accent: 'magenta',
    tagline: {
      es: 'Contabilidad sencilla para mipymes y cuentapropistas.',
      en: 'Simple bookkeeping for small businesses and the self-employed.',
    },
    description: {
      es: 'IslaBooks lleva las cuentas de tu negocio sin contador ni Excel: ventas, gastos, inventario e impuestos en CUP y MLC, todo en el teléfono y sin internet. Exporta reportes listos para la ONAT cuando los necesites.',
      en: 'IslaBooks runs your business books with no accountant and no spreadsheets: sales, expenses, inventory and taxes in CUP and MLC, all on your phone and fully offline. Export ONAT-ready reports whenever you need them.',
    },
    category: { es: 'Finanzas', en: 'Finance' },
    version: '2.4.0',
    size: '18 MB',
    platforms: ['Android 8+', 'Windows'],
    downloads: '3.9k',
    image: IMG.city,
    screenshots: [IMG.city, IMG.havana, IMG.phone],
    downloadUrl: '#',
    features: {
      es: [
        'Registro de ventas y gastos en CUP, MLC y USD',
        'Inventario con alertas de stock bajo',
        'Cálculo automático del impuesto sobre ingresos',
        'Reportes mensuales exportables en PDF',
        'Multi-moneda con tasa de cambio editable',
      ],
      en: [
        'Sales and expense tracking in CUP, MLC and USD',
        'Inventory with low-stock alerts',
        'Automatic income-tax calculation',
        'Monthly reports exportable to PDF',
        'Multi-currency with an editable exchange rate',
      ],
    },
    manual: {
      es: [
        'Instala la app y crea tu negocio con nombre y tipo de actividad.',
        'Configura tus monedas y la tasa de cambio que uses.',
        'Registra cada venta desde el botón verde; toma 5 segundos.',
        'Agrega tus productos al inventario para descuentar stock solo.',
        'En «Reportes», exporta el PDF del mes para tu declaración.',
      ],
      en: [
        'Install the app and create your business with name and activity type.',
        'Set up your currencies and the exchange rate you use.',
        'Log each sale from the green button; it takes 5 seconds.',
        'Add products to inventory so stock deducts itself.',
        'Under «Reports», export the month’s PDF for your tax filing.',
      ],
    },
  },
  {
    id: 'sonear',
    name: 'Sonear',
    accent: 'orange',
    tagline: {
      es: 'Tu música y el paquete, ordenados y sin anuncios.',
      en: 'Your music and weekly package, organized and ad-free.',
    },
    description: {
      es: 'Sonear es un reproductor offline que entiende cómo se consume música en Cuba: organiza carpetas sueltas, detecta el paquete semanal nuevo, crea listas por carpeta y suena sin anuncios ni conexión, con ecualizador incluido.',
      en: 'Sonear is an offline player that understands how music is enjoyed in Cuba: it organizes loose folders, detects the new weekly package, builds playlists from folders and plays ad-free with no connection, EQ included.',
    },
    category: { es: 'Música', en: 'Music' },
    version: '5.1.2',
    size: '9 MB',
    platforms: ['Android 8+'],
    downloads: '8.3k',
    image: IMG.swirl,
    screenshots: [IMG.swirl, IMG.city, IMG.havana],
    downloadUrl: '#',
    features: {
      es: [
        'Reproducción 100% offline de cualquier carpeta',
        'Detector automático del paquete semanal nuevo',
        'Ecualizador de 10 bandas con presets cubanos',
        'Listas inteligentes por carpeta, artista o año',
        'Temporizador de apagado para dormir',
      ],
      en: [
        'Fully offline playback from any folder',
        'Auto-detection of the new weekly package',
        '10-band equalizer with Cuban presets',
        'Smart playlists by folder, artist or year',
        'Sleep timer',
      ],
    },
    manual: {
      es: [
        'Instala el APK y concede permiso de acceso a archivos.',
        'Sonear escaneará tu memoria y agrupará la música sola.',
        'Marca la carpeta del paquete para detectar lo nuevo cada semana.',
        'Abre el ecualizador desde el reproductor y elige un preset.',
        'Crea listas manteniendo pulsada cualquier carpeta o canción.',
      ],
      en: [
        'Install the APK and grant file-access permission.',
        'Sonear will scan your storage and group music by itself.',
        'Mark the package folder to detect new releases weekly.',
        'Open the equalizer from the player and pick a preset.',
        'Create playlists by long-pressing any folder or song.',
      ],
    },
  },
]
