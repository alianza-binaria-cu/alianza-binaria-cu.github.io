import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Check, Download, HardDrive, MessageCircle, MonitorSmartphone, Send, Tag } from 'lucide-react'
import { products, CONTACT } from '../data/products'
import { useLang } from '../i18n'

const ACCENT_TEXT = { cyan: 'text-neon-cyan', magenta: 'text-neon-magenta', orange: 'text-neon-orange' } as const
const ACCENT_BG = { cyan: 'bg-neon-cyan', magenta: 'bg-neon-magenta', orange: 'bg-neon-orange' } as const

export default function AppDetail() {
  const { id } = useParams()
  const { lang, t } = useLang()
  const p = products.find((x) => x.id === id)

  if (!p) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6">
        <p className="font-display text-2xl" data-testid="app-not-found">{t.detail.notFound}</p>
        <Link to="/" className="border border-white/20 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-white/70 hover:border-neon-cyan/60 hover:text-neon-cyan" data-testid="not-found-back-link">
          {t.detail.back}
        </Link>
      </main>
    )
  }

  const accent = ACCENT_TEXT[p.accent]
  const accentBg = ACCENT_BG[p.accent]

  return (
    <main className="mx-auto max-w-7xl px-6 pt-32 pb-24 lg:px-10" data-testid={`app-detail-${p.id}`}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
        <Link
          to="/"
          data-testid="back-to-catalog-link"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-neon-cyan"
        >
          <ArrowLeft className="h-4 w-4" /> {t.detail.back}
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <div className="clip-frame relative h-72 overflow-hidden border border-white/10 lg:h-[28rem]">
            <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <span className={`absolute bottom-6 left-6 font-mono text-xs uppercase tracking-[0.25em] ${accent}`}>
              v{p.version}
            </span>
          </div>

          <div className="flex flex-col justify-center">
            <span className={`font-mono text-xs uppercase tracking-[0.3em] ${accent}`}>{p.category[lang]}</span>
            <h1 className="mt-3 font-display text-4xl font-black tracking-tighter sm:text-5xl">{p.name}</h1>
            <p className="mt-4 text-lg text-white/70">{p.tagline[lang]}</p>
            <p className="mt-4 text-sm leading-relaxed text-white/50">{p.description[lang]}</p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/10 py-6 font-mono text-[10px] uppercase tracking-[0.15em] text-white/45">
              <span className="flex items-center gap-2"><Tag className={`h-4 w-4 ${accent}`} /> {t.detail.version} {p.version}</span>
              <span className="flex items-center gap-2"><HardDrive className={`h-4 w-4 ${accent}`} /> {p.size}</span>
              <span className="flex items-center gap-2"><MonitorSmartphone className={`h-4 w-4 ${accent}`} /> {p.platforms.join(' · ')}</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                data-testid="app-download-button"
                href={p.downloadUrl}
                className="group flex items-center gap-3 bg-neon-cyan px-8 py-4 font-mono text-sm font-semibold uppercase tracking-[0.15em] text-black transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,243,255,0.5)]"
              >
                <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                {t.detail.download}
              </a>
              <a
                data-testid="app-whatsapp-button"
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-white/15 px-6 py-4 font-mono text-xs uppercase tracking-[0.15em] text-white/70 transition-all duration-300 hover:border-neon-cyan/60 hover:text-neon-cyan"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a
                data-testid="app-telegram-button"
                href={CONTACT.telegram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-white/15 px-6 py-4 font-mono text-xs uppercase tracking-[0.15em] text-white/70 transition-all duration-300 hover:border-neon-magenta/60 hover:text-neon-magenta"
              >
                <Send className="h-4 w-4" /> Telegram
              </a>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
              {p.downloads} {t.detail.downloads}
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display text-2xl font-bold tracking-tight">
              <span className={accent}>—</span> {t.detail.features}
            </h2>
            <ul className="mt-8 space-y-4">
              {p.features[lang].map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-white/65">
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${accent}`} />
                  {f}
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h2 className="font-display text-2xl font-bold tracking-tight">
              <span className={accent}>—</span> {t.detail.manual}
            </h2>
            <ol className="mt-8 space-y-6">
              {p.manual[lang].map((step, i) => (
                <li key={i} className="flex items-start gap-5">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 font-mono text-xs ${accent}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="pt-1.5 text-sm leading-relaxed text-white/65">{step}</p>
                </li>
              ))}
            </ol>
          </motion.section>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20"
        >
          <h2 className="font-display text-2xl font-bold tracking-tight">
            <span className={accent}>—</span> {t.detail.screenshots}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {p.screenshots.map((s, i) => (
              <div key={i} className="clip-frame group relative h-48 overflow-hidden border border-white/10">
                <img src={s} alt={`${p.name} ${i + 1}`} loading="lazy" className="h-full w-full object-cover opacity-75 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </motion.section>

        <div className={`mt-20 h-px w-full ${accentBg} opacity-30`} />
      </motion.div>
    </main>
  )
}
