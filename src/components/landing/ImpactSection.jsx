import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import ImageSlot from '../ui/ImageSlot'
import { IMPACT, FINANCIALS } from '../../data/project'
import { cx, num, sar } from '../../lib/format'

const STATS = [
  { value: num(IMPACT.households), label: 'أسر', sub: 'في المجموعة الواحدة' },
  { value: num(IMPACT.beneficiaries), label: 'مستفيدًا', sub: 'من أفراد هذه الأسر' },
  { value: num(IMPACT.units), label: 'وحدة سكنية', sub: 'في المشروع الكامل' },
]

export default function ImpactSection() {
  return (
    <section id="impact" className="border-t border-line py-24 md:py-36">
      <div className="shell">
        <Reveal>
          <SectionLabel index="04">الأثر</SectionLabel>
          <h2 className="mt-7 max-w-[16ch] text-[2.5rem] leading-[1.1] text-ink sm:text-[3.5rem]">
            التملك الفردي. بأثر جماعي.
          </h2>
          <p className="mt-7 max-w-[56ch] text-[1.0625rem] leading-[1.95] text-muted">
            مشروع تجريبي واحد في عرقة بالرياض: مجموعتك من ست أسر ضمن ست عشرة مجموعة، تكوّن معًا
            مشروعًا واحدًا متكامل الخدمات.
          </p>
        </Reveal>
      </div>

      {/* صورة ممتدة لحافة الشاشة */}
      <Reveal delay={0.08}>
        <div className="relative mt-14 md:mt-20">
          <ImageSlot slot="impact" overlay="bottom" className="h-[22rem] w-full sm:h-[32rem] lg:h-[38rem]">
            <div className="shell absolute inset-x-0 bottom-0 pb-10 md:pb-14">
              <SectionLabel tone="light">مشروع تكاتف — عرقة، الرياض</SectionLabel>
              <p className="display mt-5 max-w-[22ch] text-[1.75rem] font-bold leading-tight text-white sm:text-[2.5rem]">
                {IMPACT.statement}
              </p>
            </div>
          </ImageSlot>
        </div>
      </Reveal>

      <div className="shell">
        <dl className="grid border-b border-line sm:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div
                className={cx(
                  'border-t border-line py-9 md:py-12',
                  i > 0 && 'sm:border-s sm:ps-10',
                  i < STATS.length - 1 && 'sm:pe-10',
                )}
              >
                <dt className="num display text-[3.25rem] font-extrabold leading-none text-ink sm:text-[4rem]">
                  {s.value}
                </dt>
                <dd className="mt-4">
                  <span className="block text-[1.0625rem] font-medium text-ink">{s.label}</span>
                  <span className="mt-1 block text-[0.9375rem] text-muted">{s.sub}</span>
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <Reveal delay={0.12}>
          <div className="grid gap-8 pt-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-20 md:pt-16">
            <div>
              <div className="text-[0.9375rem] text-muted">الفرق لكل أسرة مقارنة بالشراء الفردي</div>
              <div className="num display mt-4 text-[2.75rem] font-extrabold leading-none text-forest sm:text-[3.5rem]">
                {sar(FINANCIALS.savings)}
              </div>
              <div className="mt-4 text-[1rem] text-muted">
                أي ما يعادل{' '}
                <span className="num ltr font-semibold text-ink">{FINANCIALS.savingsPct}%</span> من تكلفة
                الوحدة.
              </div>
            </div>
            <p className="self-end text-[0.9375rem] leading-[1.9] text-muted">
              مقارنة تقديرية بين تكلفة الوحدة عبر تكاتف وسعر وحدة مماثلة في السوق ضمن النطاق نفسه —
              الفرق يعود إلى شراء الأرض جماعيًا والتعاقد المباشر مع المطور بلا هامش وسيط.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
