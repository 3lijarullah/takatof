import { MapPin } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import ImageSlot from '../ui/ImageSlot'
import Badge from '../ui/Badge'
import { PROJECT, PROJECT_FACTS, FINANCIALS } from '../../data/project'
import { BRAND } from '../../data/media'
import { cx, num, sar } from '../../lib/format'

export default function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionLabel>المشاريع</SectionLabel>
          <h2 className="mt-6 max-w-[20ch] text-[1.875rem] font-semibold leading-tight text-forest sm:text-[2.25rem]">
            أول مشروع تعاوني على تكاتف
          </h2>
          <p className="mt-5 max-w-[56ch] text-[1.0625rem] leading-[1.95] text-muted">
            ست أسر اجتمعت على أرض واحدة في عرقة بالرياض، وطوّرت مبنى سكنيًا من ثلاثة أدوار — شقة
            لكل أسرة.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-10 grid items-stretch gap-4 md:mt-14 lg:grid-cols-[1.35fr_1fr]">
            <ImageSlot
              slot="project"
              overlay="bottom"
              className="h-[18rem] w-full sm:h-[26rem] lg:h-[30rem]"
            >
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <Badge tone="onImage" icon={MapPin}>
                  {PROJECT.district}، {PROJECT.city}
                </Badge>
                <h3 className="mt-3.5 text-[1.5rem] font-semibold text-white sm:text-[1.875rem]">
                  {PROJECT.name}
                </h3>
                <p className="mt-1.5 text-[0.9375rem] text-white/80">
                  <span className="num">{PROJECT.floors}</span> أدوار ·{' '}
                  <span className="num">{num(PROJECT.builtUpArea)}</span> م² مسطحات بناء
                </p>
              </div>
            </ImageSlot>

            <ImageSlot
              slot="projects"
              overlay="soft"
              className="hidden h-full w-full lg:block"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="mt-4 grid overflow-hidden rounded-[16px] border border-line bg-white sm:grid-cols-3">
            {PROJECT_FACTS.map((f, i) => (
              <div
                key={f.id}
                className={cx(
                  'px-7 py-7',
                  i > 0 && 'border-t border-line sm:border-t-0 sm:border-s',
                )}
              >
                <dt className="flex items-baseline gap-2">
                  <span className="num text-[2rem] font-bold leading-none text-primary">
                    {num(f.value)}
                  </span>
                  <span className="text-[1rem] font-medium text-forest">{f.unit}</span>
                </dt>
                <dd className="mt-2.5 text-[0.9375rem] text-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
            <div>
              <div className="text-[0.9375rem] text-muted">
                الفرق لكل أسرة مقارنة بالشراء الفردي
              </div>
              <div className="num mt-3 text-[2.25rem] font-bold leading-none text-primary sm:text-[2.75rem]">
                {sar(FINANCIALS.savings)}
              </div>
              <div className="mt-3 text-[1rem] text-muted">
                أي ما يعادل{' '}
                <span className="num ltr font-semibold text-forest">{FINANCIALS.savingsPct}%</span>{' '}
                من سعر شقة مماثلة في السوق.
              </div>
            </div>
            <p className="self-center text-[0.9375rem] leading-[1.9] text-muted">
              الفرق يعود إلى شراء الأرض جماعيًا والتعاقد المباشر مع المطور بلا هامش وسيط، مع رسوم
              إدارة ثابتة ومعلنة. {BRAND.tagline}.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
