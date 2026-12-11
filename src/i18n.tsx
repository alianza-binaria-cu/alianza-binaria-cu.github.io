import { createContext, useContext, useState, ReactNode } from 'react'

export type Lang = 'es' | 'en'

const es = {
  nav: { catalog: 'Catálogo', manifesto: 'Manifiesto', contact: 'Contacto' },
  hero: {
    kicker: 'Software independiente · Hecho en Cuba',
    l1: 'SOFTWARE',
    l2: 'CUBANO',
    l3: 'SIN LÍMITES',
    sub: 'Apps creadas para la realidad de la isla: funcionan offline, pesan poco y se instalan directo. Pagos por pasarelas cubanas, sin intermediarios, sin complicaciones.',
    cta1: 'Explorar catálogo',
    cta2: 'Contactar',
    stats: [
      { v: '6+', l: 'Apps publicadas' },
      { v: '38k', l: 'Descargas' },
      { v: '100%', l: 'Directo, sin tiendas' },
    ],
    scroll: 'Desliza',
  },
  marquee: ['DESCARGA DIRECTA', 'PASARELAS DE PAGO CUABANAS', 'MODO OFFLINE', 'SOPORTE POR TELEGRAM', 'HECHO EN CUBA'],
  catalog: {
    kicker: '01 — Catálogo',
    title: 'Apps disponibles',
    sub: 'Cada app incluye manual de uso, capturas reales y enlace de descarga directa. Toca una tarjeta para ver todos los detalles.',
    view: 'Ver app',
    search: 'Buscar por nombre, categoría o función…',
    all: 'Todas',
    empty: 'Ninguna app coincide con tu búsqueda.',
  },
  manifesto: {
    kicker: '02 — Manifiesto',
    title: 'Código con propósito',
    chapters: [
      {
        n: '01',
        t: 'Offline primero',
        d: 'Diseñamos cada app para funcionar sin conexión constante. Tus datos viven en tu teléfono, no en una nube lejana. Cuando haya red, sincronizan; cuando no, siguen trabajando.',
      },
      {
        n: '02',
        t: 'Hecho en la isla',
        d: 'Desarrolladores cubanos resolviendo problemas cubanos: transporte, conectividad, economía y cultura. Nadie entiende mejor el terreno que quien lo pisa.',
      },
      {
      "n": "03",
      "t": "Precio justo",
      "d": "Sin pasarelas de pago internacionales: usamos métodos de pago cubanos. Pagas una vez y disfrutas del producto, sin letra pequeña."
    },
    {
      "n": "04",
      "t": "Tu información, segura",
      "d": "Tus datos se quedan en tu dispositivo. No compartimos tu información con terceros ni dependemos de servidores externos para lo esencial."
    },
    {
      "n": "05",
      "t": "Retroalimentación directa",
      "d": "¿Dudas, ideas o problemas? Escríbenos directo por WhatsApp o Telegram. Hablas con quien desarrolla, sin intermediarios ni bots."
    },
    {
      "n": "06",
      "t": "Personalización de aplicaciones",
      "d": "Desarrollamos software a la medida según tus necesidades. Cuéntanos tu idea y la convertimos en una aplicación funcional, adaptada a tu contexto."
    }
    ],
  },
  contact: {
    kicker: '03 — Contacto',
    title: '¿Listo para instalar?',
   sub: '¿Dudas, ideas o necesitas una solución a medida? Escríbenos por WhatsApp, Telegram o Correo electronico y te respondemos directamente. Respondemos todos los días.',
    wa: 'WhatsApp',
    tg: 'Telegram',
    em: 'Correo'
  },
  detail: {
    back: 'Volver al catálogo',
    features: 'Qué hace',
    manual: 'Manual de uso',
    screenshots: 'Capturas',
    download: 'Descargar',
    version: 'Versión',
    size: 'Tamaño',
    platform: 'Plataforma',
    downloads: 'descargas',
    ask: 'Pedir por',
    notFound: 'App no encontrada',
  },
  footer: {
    big: 'HABLEMOS',
    tagline: 'Software cubano, alcance global.',
    rights: '© 2026 KUBATEK. Todos los datos de este sitio son de ejemplo.',
  },
}

export type Dict = typeof es

const en: Dict = {
  nav: { catalog: 'Catalog', manifesto: 'Manifesto', contact: 'Contact' },
  hero: {
    kicker: 'Independent software · Made in Cuba',
    l1: 'CUBAN',
    l2: 'SOFTWARE',
    l3: 'NO LIMITS',
    sub: 'Apps built for the island’s reality: they work offline, weigh little and install directly. No online payments, no middlemen, no hassle.',
    cta1: 'Explore catalog',
    cta2: 'Get in touch',
    stats: [
      { v: '6+', l: 'Apps released' },
      { v: '38k', l: 'Downloads' },
      { v: '100%', l: 'Direct, no stores' },
    ],
    scroll: 'Scroll',
  },
  marquee: ['DIRECT DOWNLOAD', 'NO ONLINE PAYMENTS', 'OFFLINE MODE', 'TELEGRAM SUPPORT', 'MADE IN CUBA'],
  catalog: {
    kicker: '01 — Catalog',
    title: 'Available apps',
    sub: 'Every app ships with a usage manual, real screenshots and a direct download link. Tap a card to see full details.',
    view: 'View app',
    search: 'Search by name, category or feature…',
    all: 'All',
    empty: 'No app matches your search.',
  },
  manifesto: {
    kicker: '02 — Manifesto',
    title: 'Code with purpose',
    chapters: [
      {
        n: '01',
        t: 'Offline first',
        d: 'We design every app to work without a constant connection. Your data lives on your phone, not in a faraway cloud. When there is signal, they sync; when there is not, they keep working.',
      },
      {
        n: '02',
        t: 'Made on the island',
        d: 'Cuban developers solving Cuban problems: transport, connectivity, economy and culture. Nobody understands the terrain better than those who walk it.',
      },
      {
      "n": "03",
      "t": "Fair pricing",
      "d": "No international payment gateways: we use Cuban payment methods. You pay once and enjoy the product, no fine print."
    },
    {
      "n": "04",
      "t": "Your information, safe",
      "d": "Your data stays on your device. We do not share your information with third parties or depend on external servers for essential functions."
    },
    {
      "n": "05",
      "t": "Direct feedback",
      "d": "Questions, ideas, or issues? Message us directly on WhatsApp or Telegram. You talk to the developer, no middlemen or bots."
    },
    {
      "n": "06",
      "t": "Custom Application Development",
      "d": "We develop tailored software according to your needs. Tell us your idea and we turn it into a functional app, adapted to your context."
    }
    ],
  },
  contact: {
    kicker: '03 — Contact',
    title: 'Ready to install?',
    sub: 'Questions, ideas, or need a custom solution? Write to us via WhatsApp, Telegram, or email and we will get back to you directly. We respond every day.',
    wa: 'WhatsApp',
    tg: 'Telegram',
    em: 'Email'
  },
  detail: {
    back: 'Back to catalog',
    features: 'What it does',
    manual: 'Usage manual',
    screenshots: 'Screenshots',
    download: 'Download',
    version: 'Version',
    size: 'Size',
    platform: 'Platform',
    downloads: 'downloads',
    ask: 'Order via',
    notFound: 'App not found',
  },
  footer: {
    big: 'LET’S TALK',
    tagline: 'Cuban software, global reach.',
    rights: '© 2026 KUBATEK. All data on this site is sample data.',
  },
}

const dicts: Record<Lang, Dict> = { es, en }

interface LangCtx {
  lang: Lang
  setLang: (l: Lang) => void
  t: Dict
}

const Ctx = createContext<LangCtx>({ lang: 'es', setLang: () => {}, t: es })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('es')
  return <Ctx.Provider value={{ lang, setLang, t: dicts[lang] }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)
