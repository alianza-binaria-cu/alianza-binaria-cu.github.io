import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLang } from '../i18n'

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const navigate = useNavigate()
  const location = useLocation()

  const go = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 200)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <button
          data-testid="nav-logo"
          onClick={() => go('hero')}
          className="font-display text-lg font-bold tracking-tight"
        >
          KUBA<span className="text-neon-cyan">TEK</span>
        </button>

        <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-white/60 md:flex">
          <button data-testid="nav-catalog-link" onClick={() => go('catalogo')} className="transition-colors hover:text-neon-cyan">
            {t.nav.catalog}
          </button>
          <button data-testid="nav-manifesto-link" onClick={() => go('manifiesto')} className="transition-colors hover:text-neon-magenta">
            {t.nav.manifesto}
          </button>
          <button data-testid="nav-contact-link" onClick={() => go('contacto')} className="transition-colors hover:text-neon-orange">
            {t.nav.contact}
          </button>
        </nav>

        <div className="flex items-center gap-1 rounded-full border border-white/10 p-1 font-mono text-xs">
          <button
            data-testid="lang-es-button"
            onClick={() => setLang('es')}
            className={`rounded-full px-3 py-1 transition-colors ${lang === 'es' ? 'bg-neon-cyan text-black' : 'text-white/50 hover:text-white'}`}
          >
            ES
          </button>
          <button
            data-testid="lang-en-button"
            onClick={() => setLang('en')}
            className={`rounded-full px-3 py-1 transition-colors ${lang === 'en' ? 'bg-neon-cyan text-black' : 'text-white/50 hover:text-white'}`}
          >
            EN
          </button>
        </div>
      </div>
    </motion.header>
  )
}
