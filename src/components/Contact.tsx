import { motion } from 'framer-motion'
import { Mail, MessageCircle, Send } from 'lucide-react'
import { CONTACT } from '../data/products'
import { useLang } from '../i18n'

export default function Contact() {
  const { t } = useLang()
  return (
    <section id="contacto" className="border-t border-white/10" data-testid="contact-section">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-orange">{t.contact.kicker}</p>
          <h2 className="mt-4 font-display text-4xl font-black tracking-tighter sm:text-5xl lg:text-6xl">
            {t.contact.title}
          </h2>
          <p className="mt-6 text-base text-white/55 md:text-lg">{t.contact.sub}</p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              data-testid="contact-whatsapp-button"
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 border border-neon-cyan/60 bg-neon-cyan/5 px-8 py-4 font-mono text-sm uppercase tracking-[0.15em] text-neon-cyan transition-all duration-300 hover:bg-neon-cyan hover:text-black hover:shadow-[0_0_30px_rgba(0,243,255,0.4)]"
            >
              <MessageCircle className="h-4 w-4" />
              {t.contact.wa}
            </a>
            <a
              data-testid="contact-telegram-button"
              href={CONTACT.telegram}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 border border-white/15 px-8 py-4 font-mono text-sm uppercase tracking-[0.15em] text-white/70 transition-all duration-300 hover:border-neon-magenta/60 hover:text-neon-magenta hover:shadow-[0_0_30px_rgba(255,0,255,0.2)]"
            >
              <Send className="h-4 w-4" />
              {t.contact.tg}
            </a>
             <a
              data-testid="contact-email-button"
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(' Consulta')}`}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 border border-white/15 px-8 py-4 font-mono text-sm uppercase tracking-[0.15em] text-white/70 transition-all duration-300 hover:border-neon-yellow/60 hover:text-neon-yellow hover:shadow-[0_0_30px_rgba(255,0,255,0.2)]"
            >
              <Mail className="h-4 w-4" />
              {t.contact.em}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
