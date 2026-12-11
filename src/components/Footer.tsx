import { ArrowUp } from 'lucide-react'
import { useLang } from '../i18n'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="border-t border-white/10 bg-surface" data-testid="site-footer">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-stroke-cyan font-display text-6xl font-black uppercase tracking-tighter sm:text-7xl lg:text-8xl">
              {t.footer.big}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-white/40">{t.footer.tagline}</p>
          </div>
          <button
            data-testid="back-to-top-button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex h-14 w-14 shrink-0 items-center justify-center border border-white/15 transition-all duration-300 hover:border-neon-cyan/60 hover:shadow-[0_0_20px_rgba(0,243,255,0.3)]"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5 text-white/60 transition-all duration-300 group-hover:-translate-y-1 group-hover:text-neon-cyan" />
          </button>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 md:flex-row md:items-center md:justify-between">
          <span>{t.footer.rights}</span>
          <span>
          KUBA<span className="text-neon-cyan">TEK</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
