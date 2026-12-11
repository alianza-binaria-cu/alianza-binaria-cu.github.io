import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import Scene3D from './Scene3D'
import { useLang } from '../i18n'

function MaskedLine({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className="block"
        initial={{ y: '115%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const { t } = useLang()

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden">
      <Scene3D />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,5,5,0.75)_75%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-16 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-white/60"
        >
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-neon-cyan" />
          {t.hero.kicker}
        </motion.p>

        <h1 className="font-display font-black leading-[0.95] tracking-tighter text-[clamp(2.6rem,9vw,7rem)]">
          <MaskedLine delay={0.35}>{t.hero.l1}</MaskedLine>
          <MaskedLine delay={0.5}>
            <span className="text-neon-cyan drop-shadow-[0_0_25px_rgba(0,243,255,0.45)]">{t.hero.l2}</span>
          </MaskedLine>
          <MaskedLine delay={0.65}>
            <span className="text-stroke">{t.hero.l3}</span>
          </MaskedLine>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="mt-8 max-w-xl text-base text-white/60 md:text-lg"
        >
          {t.hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.15 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            data-testid="hero-catalog-cta"
            onClick={() => go('catalogo')}
            className="group flex items-center gap-3 border border-neon-cyan/60 bg-neon-cyan/5 px-8 py-4 font-mono text-sm uppercase tracking-[0.15em] text-neon-cyan transition-all duration-300 hover:bg-neon-cyan hover:text-black hover:shadow-[0_0_30px_rgba(0,243,255,0.4)]"
          >
            {t.hero.cta1}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <button
            data-testid="hero-contact-cta"
            onClick={() => go('contacto')}
            className="border border-white/15 px-8 py-4 font-mono text-sm uppercase tracking-[0.15em] text-white/70 transition-all duration-300 hover:border-neon-magenta/60 hover:text-neon-magenta"
          >
            {t.hero.cta2}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8"
        >
          {t.hero.stats.map((s) => (
            <div key={s.l}>
              <p className="font-display text-2xl font-bold text-white md:text-3xl">{s.v}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">{s.l}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 right-8 z-10 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 md:flex"
      >
        {t.hero.scroll}
        <ArrowDown className="h-4 w-4 animate-bounce text-neon-cyan" />
      </motion.div>
    </section>
  )
}
