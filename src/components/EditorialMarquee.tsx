import Marquee from 'react-fast-marquee'
import { Zap } from 'lucide-react'
import { useLang } from '../i18n'

export default function EditorialMarquee() {
  const { t } = useLang()
  return (
    <div className="border-y border-white/10 bg-surface py-10" data-testid="editorial-marquee">
      <Marquee speed={35} gradient={false} pauseOnHover>
        {t.marquee.map((item) => (
          <span key={item} className="mx-12 flex items-center gap-12">
            <span className="text-stroke font-display text-5xl font-black uppercase tracking-tight md:text-7xl">
              {item}
            </span>
            <Zap className="h-8 w-8 text-neon-orange" fill="#FF4D00" />
          </span>
        ))}
      </Marquee>
    </div>
  )
}
