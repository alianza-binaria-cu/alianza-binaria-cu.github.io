import { motion } from 'framer-motion'
import { WifiOff, MapPin, HandCoins, BriefcaseBusiness, Contact, ChartCandlestick } from 'lucide-react'
import { useLang } from '../i18n'

const ICONS = [WifiOff, MapPin, HandCoins, BriefcaseBusiness, Contact, ChartCandlestick]
const ACCENTS = ['text-neon-cyan', 'text-neon-magenta', 'text-neon-orange', 'text-neon-mint', 'text-neon-gold', 'text-neon-blue']
const BORDERS = ['hover:border-neon-cyan/50', 'hover:border-neon-magenta/50', 'hover:border-neon-orange/50', 'hover:border-neon-mint/50', 'hover:border-neon-gold/50', 'hover:border-neon-blue/50']

export default function Manifesto() {
  const { t } = useLang()
  return (
    <section id="manifiesto" className="border-t border-white/10 bg-surface/40" data-testid="manifesto-section">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-magenta">{t.manifesto.kicker}</p>
          <h2 className="mt-4 font-display text-4xl font-black tracking-tighter sm:text-5xl lg:text-6xl">
            {t.manifesto.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {t.manifesto.chapters.map((c, i) => {
            const Icon = ICONS[i]
            return (
              <motion.article
                key={c.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative border border-white/10 bg-ink p-10 transition-colors duration-300 ${BORDERS[i]}`}
                data-testid={`manifesto-chapter-${c.n}`}
              >
                <span className="text-stroke font-mono text-6xl font-semibold">{c.n}</span>
                <Icon className={`mt-8 h-8 w-8 ${ACCENTS[i]}`} />
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight">{c.t}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/55">{c.d}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
