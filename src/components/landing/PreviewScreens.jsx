import { Check, MapPin, Star, UploadCloud, ChevronLeft } from 'lucide-react'
import { GROUP } from '../../data/group'
import { LANDS } from '../../data/lands'
import { DEVELOPERS } from '../../data/developers'
import { FINANCIALS, PROJECT } from '../../data/project'
import { num, sar } from '../../lib/format'

const Frame = ({ title, children }) => (
  <div className="flex h-full flex-col bg-warm">
    <div className="shrink-0 px-4 pb-2 pt-2">
      <div className="flex items-center justify-between">
        <ChevronLeft size={16} className="rotate-180 text-muted" />
        <span className="text-[11px] font-medium text-muted">تكاتف</span>
      </div>
      <h4 className="mt-1.5 text-[15px] font-semibold leading-snug text-forest">{title}</h4>
    </div>
    <div className="no-scrollbar flex-1 overflow-hidden px-4 pb-4">{children}</div>
  </div>
)

function GroupPreview() {
  return (
    <Frame title="وجدنا لك مجموعة متوافقة">
      <div className="rounded-[12px] bg-primary p-3 text-white">
        <div className="num ltr text-2xl font-bold leading-none">{GROUP.matchScore}%</div>
        <div className="mt-1 text-[10.5px] opacity-85">درجة توافق المجموعة</div>
      </div>
      <div className="mt-2.5 space-y-1.5">
        {GROUP.members.map((m) => (
          <div
            key={m.id}
            className="flex items-center gap-2 rounded-[10px] border border-line bg-white px-2.5 py-2"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint text-[11px] font-semibold text-primary">
              {m.name.charAt(0)}
            </span>
            <span className="flex-1 truncate text-[11.5px] font-medium text-forest">{m.name}</span>
            <span className="num ltr text-[11px] font-semibold text-primary">{m.score}%</span>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex items-center justify-between rounded-[10px] border border-line bg-white px-2.5 py-2.5">
        <span className="text-[11.5px] font-medium text-forest">لماذا هذه المجموعة؟</span>
        <ChevronLeft size={13} className="-rotate-90 text-muted" />
      </div>
      <div className="mt-2.5 rounded-[10px] bg-primary py-2.5 text-center text-[11.5px] font-medium text-white">
        اعتماد المجموعة
      </div>
    </Frame>
  )
}

function LandPreview() {
  const land = LANDS[0]
  return (
    <Frame title="اختر موقع مشروعكم">
      <div className="relative h-[118px] overflow-hidden rounded-[12px] border border-line bg-[#ECEEEA]">
        <svg viewBox="0 0 220 130" className="h-full w-full" aria-hidden="true">
          <rect width="220" height="130" fill="#ECEFEC" />
          <g stroke="#DDE3DF" strokeWidth="7">
            <path d="M-10 40h240M-10 92h240M62 -10v150M158 -10v150" />
          </g>
          <g fill="#E2E7E3">
            <rect x="72" y="52" width="30" height="28" rx="3" />
            <rect x="116" y="52" width="30" height="28" rx="3" />
            <rect x="14" y="54" width="36" height="24" rx="3" />
            <rect x="172" y="52" width="36" height="26" rx="3" />
          </g>
          <rect x="88" y="50" width="44" height="32" rx="3" fill="#25806E" opacity="0.16" />
          <rect
            x="88"
            y="50"
            width="44"
            height="32"
            rx="3"
            fill="none"
            stroke="#25806E"
            strokeWidth="1.6"
          />
        </svg>
        <span className="absolute left-1/2 top-[45%] flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-white shadow-md">
          <MapPin size={14} />
        </span>
      </div>

      <div className="mt-2.5 rounded-[12px] border border-line bg-white p-3">
        <div className="flex items-baseline justify-between">
          <span className="text-[12.5px] font-semibold text-forest">{land.code}</span>
          <span className="text-[10.5px] text-muted">
            {land.district}، {land.city}
          </span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div>
            <div className="text-[9.5px] text-muted">المساحة</div>
            <div className="text-[12px] font-semibold text-forest">
              <span className="num">{num(land.area)}</span> م²
            </div>
          </div>
          <div>
            <div className="text-[9.5px] text-muted">السعر للمتر</div>
            <div className="text-[12px] font-semibold text-forest">
              <span className="num">{num(land.pricePerMeter)}</span> ر.س
            </div>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-1.5 rounded-[8px] bg-mint px-2 py-1.5 text-[10.5px] font-medium text-primary">
          <Check size={12} strokeWidth={3} /> مناسبة لمجموعتك
        </div>
        <div className="mt-2.5 rounded-[10px] bg-primary py-2 text-center text-[11px] font-medium text-white">
          اختيار هذه الأرض
        </div>
      </div>

      <div className="mt-2.5 space-y-1.5">
        {LANDS.slice(1).map((l) => (
          <div
            key={l.id}
            className="flex items-center justify-between rounded-[10px] border border-line bg-white px-2.5 py-2"
          >
            <span className="text-[11px] font-medium text-forest">{l.code}</span>
            <span className="text-[10px] text-muted">
              {l.district} · <span className="num">{num(l.area)}</span> م²
            </span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

function DeveloperPreview() {
  const [top, ...rest] = DEVELOPERS
  return (
    <Frame title="اختر المطور المناسب">
      <div className="rounded-[12px] border border-primary/25 bg-white p-3">
        <span className="inline-flex rounded-[8px] bg-mint px-2 py-0.5 text-[9.5px] font-medium text-primary">
          توصية تكاتف
        </span>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[13px] font-semibold text-forest">{top.name}</span>
          <span className="flex items-center gap-1 text-[11px] font-semibold text-forest">
            <Star size={11} className="fill-[#C8B28A] text-[#C8B28A]" />
            <span className="num ltr">{top.rating}</span>
          </span>
        </div>
        <ul className="mt-2 space-y-1">
          {top.reasons.slice(0, 3).map((r) => (
            <li key={r} className="flex items-start gap-1.5 text-[10.5px] leading-snug text-muted">
              <Check size={11} strokeWidth={3} className="mt-0.5 shrink-0 text-primary" />
              {r}
            </li>
          ))}
        </ul>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 border-t border-line pt-2.5">
          {top.stats.map((s) => (
            <div key={s.label}>
              <div className="num ltr text-[12px] font-bold leading-none text-forest">{s.value}</div>
              <div className="mt-1 text-[8.5px] leading-tight text-muted">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="mt-2.5 rounded-[10px] bg-primary py-2 text-center text-[11px] font-medium text-white">
          اختيار هذا المطور
        </div>
      </div>

      <div className="mt-2.5 text-[10px] font-medium text-muted">بدائل أخرى</div>
      <div className="mt-1.5 space-y-1.5">
        {rest.map((d) => (
          <div
            key={d.id}
            className="flex items-center justify-between rounded-[10px] border border-line bg-white px-2.5 py-2"
          >
            <span className="text-[11px] text-forest">{d.name}</span>
            <span className="flex items-center gap-1 text-[10.5px] text-muted">
              <Star size={10} className="fill-[#C8B28A] text-[#C8B28A]" />
              <span className="num ltr">{d.rating}</span>
            </span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

const Row = ({ label, value, strong }) => (
  <div className="flex items-baseline justify-between gap-2">
    <span className="text-[10.5px] text-muted">{label}</span>
    <span
      className={
        'num text-[11.5px] ' + (strong ? 'font-bold text-primary' : 'font-medium text-forest')
      }
    >
      {value}
    </span>
  </div>
)

function ProjectPreview() {
  return (
    <Frame title={PROJECT.name}>
      <div className="overflow-hidden rounded-[12px] border border-line bg-white">
        <img
          src="/media/project-facade.jpg"
          alt=""
          className="h-[84px] w-full object-cover"
          loading="lazy"
        />
        <div className="p-3">
          <div className="text-[11px] text-muted">شقتك المقترحة</div>
          <div className="mt-0.5 text-[15px] font-semibold text-forest">
            <span className="num">{PROJECT.unit.area}</span> م² ·{' '}
            <span className="num">{PROJECT.unit.rooms}</span> غرف
          </div>
          <div className="mt-2.5 space-y-1.5 border-t border-line pt-2.5">
            <Row label="تكلفة الشقة" value={sar(FINANCIALS.unitCost)} />
            <Row label="تمويل مدعوم" value={sar(FINANCIALS.subsidizedFinancing)} />
            <Row label="المتبقي عليك" value={sar(FINANCIALS.remaining)} strong />
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between rounded-[10px] border border-line bg-white px-2.5 py-2.5">
        <span className="text-[11px] font-medium text-forest">عرض تفاصيل التكلفة</span>
        <ChevronLeft size={13} className="-rotate-90 text-muted" />
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        {[
          { v: PROJECT.totalUnits, l: 'شقق في المشروع' },
          { v: PROJECT.durationMonths, l: 'شهرًا للتنفيذ' },
        ].map((s) => (
          <div key={s.l} className="rounded-[10px] border border-line bg-white px-2.5 py-2">
            <div className="num text-[13px] font-bold leading-none text-forest">{s.v}</div>
            <div className="mt-1 text-[9.5px] text-muted">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="mt-2.5 rounded-[10px] bg-primary py-2 text-center text-[11px] font-medium text-white">
        متابعة للمراجعة
      </div>
    </Frame>
  )
}

function FinancingPreview() {
  return (
    <Frame title="أكمل تأكيد تمويلك">
      <div className="rounded-[12px] bg-warn-soft p-3">
        <div className="text-[17px] font-bold leading-none text-warn">
          <span className="num">14</span> يومًا
        </div>
        <div className="mt-1 text-[10.5px] text-warn/85">متبقية لتأكيد مصدر التمويل</div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/70">
          <div className="h-full w-[7%] rounded-full bg-warn" />
        </div>
      </div>

      <div className="mt-2.5 rounded-[12px] border border-line bg-white p-3">
        <div className="text-[10.5px] text-muted">المبلغ المطلوب تمويله</div>
        <div className="num mt-0.5 text-[15px] font-bold text-forest">
          {sar(FINANCIALS.remaining)}
        </div>
      </div>

      <div className="mt-2.5 space-y-1.5">
        <div className="flex items-center gap-2 rounded-[10px] border-2 border-primary bg-mint/60 px-2.5 py-2 text-[11px] font-medium text-forest">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary text-white">
            <Check size={10} strokeWidth={3.5} />
          </span>
          تمويل بنكي
        </div>
        <div className="flex items-center gap-2 rounded-[10px] border border-line bg-white px-2.5 py-2 text-[11px] text-muted">
          <span className="h-4 w-4 rounded-full border border-line" />
          برنامج دعم حكومي
        </div>
      </div>

      <div className="mt-2.5 flex flex-col items-center gap-1 rounded-[10px] border border-dashed border-primary/40 bg-mint/40 py-3.5 text-primary">
        <UploadCloud size={15} />
        <span className="text-[10.5px] font-medium">ارفع مستند التمويل</span>
        <span className="text-[9px] text-muted">PDF · JPG · PNG</span>
      </div>

      <div className="mt-2.5 rounded-[10px] border border-line bg-white px-2.5 py-2.5">
        <div className="text-[10px] font-medium text-forest">حالة الطلب</div>
        <div className="mt-2 flex items-center">
          {['تم الرفع', 'قيد المراجعة', 'تم القبول'].map((s, i) => (
            <div key={s} className="flex flex-1 flex-col items-center gap-1">
              <div className="flex w-full items-center">
                <span className={'h-[1.5px] flex-1 ' + (i === 0 ? 'opacity-0' : 'bg-line')} />
                <span
                  className={
                    'flex h-4 w-4 shrink-0 items-center justify-center rounded-full ' +
                    (i === 0 ? 'bg-primary text-white' : 'bg-line')
                  }
                >
                  {i === 0 ? <Check size={9} strokeWidth={4} /> : null}
                </span>
                <span className={'h-[1.5px] flex-1 ' + (i === 2 ? 'opacity-0' : 'bg-line')} />
              </div>
              <span className="text-[8.5px] text-muted">{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2.5 rounded-[10px] bg-primary py-2 text-center text-[11px] font-medium text-white">
        إرسال للمراجعة
      </div>
    </Frame>
  )
}

export const PREVIEW_SCREENS = {
  group: GroupPreview,
  land: LandPreview,
  developer: DeveloperPreview,
  project: ProjectPreview,
  financing: FinancingPreview,
}
