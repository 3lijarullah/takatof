import { Users, MapPin, Building2, Landmark } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import { VALUE_PROPS } from '../../data/landing'

const ICONS = { users: Users, map: MapPin, building: Building2, bank: Landmark }

export default function ValueProps() {
  return (
    <section id="value" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionLabel>المزايا</SectionLabel>
          <h2 className="mt-6 max-w-[24ch] text-[1.875rem] font-semibold leading-tight text-forest sm:text-[2.25rem]">
            ما الذي يتغيّر حين نتكاتف؟
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 md:mt-16 md:gap-y-14">
          {VALUE_PROPS.map((v, i) => {
            const Icon = ICONS[v.icon]
            return (
              <Reveal key={v.id} delay={i * 0.06}>
                <div className="flex gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-mint text-primary">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-[1.1875rem] font-semibold text-forest">{v.title}</h3>
                    <p className="mt-2.5 text-[1rem] leading-[1.9] text-muted">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
