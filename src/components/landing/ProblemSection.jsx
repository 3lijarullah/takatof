import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import { PROBLEMS } from '../../data/landing'
import { cx } from '../../lib/format'

export default function ProblemSection() {
  return (
    <section id="problem" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <SectionLabel>المشكلة</SectionLabel>
            <h2 className="mt-6 text-[1.875rem] font-semibold leading-tight text-forest sm:text-[2.25rem]">
              لماذا أصبح التملك أصعب؟
            </h2>
          </Reveal>

          <Reveal delay={0.06} className="lg:pt-14">
            <p className="max-w-[52ch] text-[1.0625rem] leading-[1.95] text-muted">
              ثلاثة عوامل تتراكم على الأسرة الواحدة، وتدفع ثمنها وحدها — لأنها تواجه السوق وحدها
              وتتفاوض وحدها.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid md:mt-20 md:grid-cols-3">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <div
                className={cx(
                  'flex h-full flex-col border-t border-line pt-7 md:pt-8',
                  i > 0 && 'mt-10 md:mt-0 md:border-s md:ps-9',
                  i < PROBLEMS.length - 1 && 'md:pe-9',
                )}
              >
                <h3 className="text-[1.25rem] font-semibold text-forest">{p.title}</h3>
                <p className="mt-3 flex-1 text-[1rem] leading-[1.9] text-muted">{p.text}</p>

                <div className="mt-7">
                  <div className="flex items-baseline gap-2">
                    {p.metricPrefix ? (
                      <span className="text-[1.0625rem] font-medium text-primary">
                        {p.metricPrefix}
                      </span>
                    ) : null}
                    <span className="num ltr text-[2rem] font-bold leading-none text-primary sm:text-[2.25rem]">
                      {p.metric}
                    </span>
                    {p.metricSuffix ? (
                      <span className="text-[1.0625rem] font-medium text-primary">
                        {p.metricSuffix}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-2.5 text-[0.875rem] text-muted">{p.metricLabel}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 rounded-[16px] bg-forest px-7 py-12 md:mt-20 md:px-14 md:py-16">
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-14">
              <h2 className="text-[1.75rem] font-semibold leading-snug text-white sm:text-[2.125rem]">
                تكاتف يغيّر طريقة بناء الطلب السكني.
              </h2>
              <p className="max-w-[46ch] self-center text-[1rem] leading-[1.95] text-white/70">
                بدل أن تواجه كل أسرة السوق بمفردها، نجمع الأسر المتقاربة في مجموعة واحدة تطوّر
                مشروعها معًا — فتنخفض التكلفة وتزداد الشفافية، ويصبح القرار في يد المجموعة.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
