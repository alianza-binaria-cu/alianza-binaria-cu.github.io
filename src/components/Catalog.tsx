import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Download, HardDrive, MonitorSmartphone, Search, SearchX } from 'lucide-react'
import { products, Product } from '../data/products'
import { useLang } from '../i18n'

const ACCENT: Record<Product['accent'], { text: string; border: string; glow: string }> = {
  cyan: { text: 'text-neon-cyan', border: 'hover:border-neon-cyan/60', glow: 'hover:shadow-[0_0_35px_rgba(0,243,255,0.15)]' },
  magenta: { text: 'text-neon-magenta', border: 'hover:border-neon-magenta/60', glow: 'hover:shadow-[0_0_35px_rgba(255,0,255,0.12)]' },
  orange: { text: 'text-neon-orange', border: 'hover:border-neon-orange/60', glow: 'hover:shadow-[0_0_35px_rgba(255,77,0,0.15)]' },
}

function TiltCard({ p, index }: { p: Product; index: number }) {
  const { lang, t } = useLang()
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 })
  const a = ACCENT[p.accent]

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
        <Link
          to={`/app/${p.id}`}
          data-testid={`app-card-${p.id}`}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            mx.set((e.clientX - r.left) / r.width)
            my.set((e.clientY - r.top) / r.height)
          }}
          onMouseLeave={() => {
            mx.set(0.5)
            my.set(0.5)
          }}
          className={`group block border border-white/10 bg-surface transition-all duration-300 ${a.border} ${a.glow}`}
        >
          <div className="relative h-52 overflow-hidden">
            <img
              src={p.image}
              alt={p.name}
              loading="lazy"
              className="h-full w-full object-cover opacity-70 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
            <span className={`absolute left-4 top-4 border border-white/10 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur ${a.text}`}>
              {p.category[lang]}
            </span>
          </div>

          <div className="p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-bold tracking-tight">{p.name}</h3>
              <ArrowUpRight className={`h-5 w-5 shrink-0 text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${a.text.replace('text-', 'group-hover:text-')}`} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/55">{p.tagline[lang]}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.15em] text-white/40">
              <span className="flex items-center gap-1.5">
                <MonitorSmartphone className="h-3.5 w-3.5" /> {p.platforms[0]}
              </span>
              <span className="flex items-center gap-1.5">
                <HardDrive className="h-3.5 w-3.5" /> {p.size}
              </span>
              <span className="flex items-center gap-1.5">
                <Download className="h-3.5 w-3.5" /> {p.downloads}
              </span>
              <span className={`ml-auto ${a.text}`}>{t.catalog.view} →</span>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default function Catalog() {
  const { lang, t } = useLang()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)

  const categories = useMemo(() => {
    const map = new Map<string, string>()
    products.forEach((p) => {
      if (!map.has(p.category.es)) map.set(p.category.es, p.category[lang])
    })
    return Array.from(map.entries())
  }, [lang])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      const matchCat = !category || p.category.es === category
      if (!q) return matchCat
      const haystack = [p.name, p.tagline.es, p.tagline.en, p.description.es, p.description.en, p.category.es, p.category.en]
        .join(' ')
        .toLowerCase()
      return matchCat && haystack.includes(q)
    })
  }, [query, category])

  return (
    <section id="catalogo" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32" data-testid="catalog-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">{t.catalog.kicker}</p>
        <h2 className="mt-4 font-display text-4xl font-black tracking-tighter sm:text-5xl lg:text-6xl">
          {t.catalog.title}
        </h2>
        <p className="mt-6 max-w-xl text-base text-white/55 md:text-lg">{t.catalog.sub}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input
            data-testid="catalog-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.catalog.search}
            className="w-full border border-white/15 bg-surface py-3.5 pl-11 pr-4 font-mono text-sm text-white placeholder:text-white/30 transition-colors duration-300 focus:border-neon-cyan/60 focus:outline-none focus:shadow-[0_0_20px_rgba(0,243,255,0.12)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            data-testid="category-filter-all"
            onClick={() => setCategory(null)}
            className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-all duration-300 ${
              category === null
                ? 'border-neon-cyan bg-neon-cyan/10 text-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.2)]'
                : 'border-white/15 text-white/50 hover:border-white/40 hover:text-white'
            }`}
          >
            {t.catalog.all}
          </button>
          {categories.map(([key, label]) => (
            <button
              key={key}
              data-testid={`category-filter-${key.toLowerCase()}`}
              onClick={() => setCategory(category === key ? null : key)}
              className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-all duration-300 ${
                category === key
                  ? 'border-neon-cyan bg-neon-cyan/10 text-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.2)]'
                  : 'border-white/15 text-white/50 hover:border-white/40 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </motion.div>

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-4 border border-dashed border-white/15 py-24"
          data-testid="catalog-empty-state"
        >
          <SearchX className="h-10 w-10 text-neon-orange" />
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-white/45">{t.catalog.empty}</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <TiltCard key={p.id} p={p} index={i} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  )
}
