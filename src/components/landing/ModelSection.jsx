import { Check, HeartHandshake, ArrowLeftRight } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import { UNIT_TIERS, MODEL, FINANCIALS, tierSavings } from '../../data/project'
import { cx, num, sar } from '../../lib/format'

const TONES = {
  supported: { card: 'bg-white border-line', price: 'text-forest', chip: 'bg-mint text-primary' },
  standard: { card: 'bg-white border-line', price: 'text-forest', chip: 'bg-mint text-primary' },
  social: {
    card: 'bg-forest border-forest text-white',
    price: 'text-white',
    chip: 'bg-white/15 text-white',
  },
}

export default function ModelSection() {
  return (
    <section id="model" className="border-t border-line bg-white py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionLabel>النموذج</SectionLabel>
          <h2 className="mt-6 max-w-[26ch] text-[1.875rem] font-semibold leading-tight text-forest sm:text-[2.25rem]">
            خمس وحدات، ثلاث فئات، وأسرة تسكن مجانًا
          </h2>
          <p className="mt-5 max-w-[62ch] text-[1.0625rem] leading-[1.95] text-muted">
            تكلفة الوحدة الواحدة{' '}
            <span className="num font-semibold text-forest">{sar(MODEL.costPerUnit)}</span>. توزيع
            الأسعار داخل المشروع هو ما يجعل الوحدة الخامسة مجانية — بلا تبرع ولا دعم خارجي.
          </p>
        </Reveal>

        {/* الفئات الثلاث */}
        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
          {UNIT_TIERS.map((t, i) => {
            const tone = TONES[t.id]
            const s = tierSavings(t)
            const free = t.price === 0
            return (
              <Reveal key={t.id} delay={i * 0.07}>
                <div className={cx('flex h-full flex-col rounded-[16px] border p-7', tone.card)}>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cx(
                        'rounded-[8px] px-3 py-1.5 text-[0.8125rem] font-medium leading-none',
                        tone.chip,
                      )}
                    >
                      {t.label}
                    </span>
                    <span
                      className={cx(
                        'num text-[0.875rem]',
                        free ? 'text-white/70' : 'text-muted',
                      )}
                    >
                      {t.count} {t.count === 1 ? 'وحدة' : 'وحدتان'}
                    </span>
                  </div>

                  <div className={cx('mt-6 text-[2rem] font-bold leading-none', tone.price)}>
                    {free ? 'مجانًا' : <span className="num">{sar(t.price)}</span>}
                  </div>

                  <p
                    className={cx(
                      'mt-4 flex-1 text-[0.9375rem] leading-[1.85]',
                      free ? 'text-white/75' : 'text-muted',
                    )}
                  >
                    {t.note}
                  </p>

                  <div
                    className={cx(
                      'mt-6 border-t pt-4 text-[0.875rem]',
                      free ? 'border-white/20 text-white/85' : 'border-line text-muted',
                    )}
                  >
                    توفير عن السوق{' '}
                    <span
                      className={cx('num ltr font-bold', free ? 'text-white' : 'text-primary')}
                    >
                      {s.pct}%
                    </span>
                    {!free ? (
                      <>
                        {' '}
                        · <span className="num">{sar(s.saved)}</span>
                      </>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* كيف تُموَّل الوحدة المجانية */}
        <Reveal delay={0.1}>
          <div className="mt-4 overflow-hidden rounded-[16px] border border-line">
            <div className="flex items-center gap-3 border-b border-line bg-mint px-7 py-5">
              <ArrowLeftRight size={19} strokeWidth={1.9} className="shrink-0 text-primary" />
              <h3 className="text-[1.0625rem] font-semibold text-forest">
                كيف تُموَّل الوحدة المجانية؟
              </h3>
            </div>

            <div className="grid bg-white sm:grid-cols-3">
              <Cell
                label="فوق التكلفة لكل وحدة غير مدعومة"
                value={sar(MODEL.premiumPerStandardUnit)}
              />
              <Cell label="من وحدتين" value={sar(MODEL.crossSubsidy)} border />
              <Cell label="تكلفة وحدة الضمان" value={sar(MODEL.costPerUnit)} border highlight />
            </div>

            <div className="border-t border-line bg-warm px-7 py-6">
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 text-[0.9375rem]">
                <span className="text-muted">
                  إجمالي المبيعات{' '}
                  <span className="num font-semibold text-forest">{sar(MODEL.totalRevenue)}</span>
                </span>
                <span className="text-muted">
                  مقابل تكلفة{' '}
                  <span className="num font-semibold text-forest">{sar(MODEL.totalCost)}</span>
                </span>
              </div>
              <p className="mt-3 flex items-start gap-2.5 text-[0.9375rem] font-medium text-primary">
                <Check size={18} strokeWidth={2.6} className="mt-0.5 shrink-0" />
                النموذج يغطي تكلفته بالكامل — مكتفٍ ذاتيًا بلا دعم خارجي.
              </p>
            </div>
          </div>
        </Reveal>

        {/* الأثر الاجتماعي */}
        <Reveal delay={0.14}>
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-14">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-mint text-primary">
                <HeartHandshake size={22} strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 text-[1.375rem] font-semibold leading-snug text-forest sm:text-[1.625rem]">
                الأثر الاجتماعي للنموذج
              </h3>
              <p className="mt-4 max-w-[44ch] text-[1rem] leading-[1.9] text-muted">
                الوحدة المجانية ليست إحسانًا، بل قرار تصميمي: تُسكن أسرة من الضمان داخل مجتمع
                متنوع بدل عزلها في حي أحادي الطبقة.
              </p>
            </div>

            <ul className="space-y-4 self-center">
              {MODEL.impact.map((line) => (
                <li key={line} className="flex gap-3.5 text-[1rem] leading-[1.85] text-ink">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* القيمة الإجمالية */}
        <Reveal delay={0.18}>
          <div className="mt-10 rounded-[16px] bg-forest px-7 py-8 md:mt-14 md:px-10 md:py-10">
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <span className="num text-[2.25rem] font-bold leading-none text-white sm:text-[2.75rem]">
                {sar(MODEL.valueDelivered)}
              </span>
              <span className="text-[1.0625rem] font-medium text-white/85">
                قيمة متحققة للأسر الخمس
              </span>
            </div>
            <p className="mt-4 max-w-[70ch] text-[0.9375rem] leading-[1.9] text-white/65">
              مجموع الفرق بين ما دفعته كل أسرة وسعر شقة مماثلة في السوق (
              <span className="num">{sar(FINANCIALS.marketPrice)}</span>) — على مشروع تكلفته{' '}
              <span className="num">{sar(MODEL.totalCost)}</span> فقط.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const Cell = ({ label, value, border, highlight }) => (
  <div className={cx('px-7 py-6', border && 'border-t border-line sm:border-t-0 sm:border-s')}>
    <div className="text-[0.875rem] text-muted">{label}</div>
    <div
      className={cx(
        'num mt-2 text-[1.5rem] font-bold leading-none',
        highlight ? 'text-primary' : 'text-forest',
      )}
    >
      {value}
    </div>
  </div>
)
