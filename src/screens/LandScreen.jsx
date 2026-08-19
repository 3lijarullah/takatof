import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SlidersHorizontal, MapPin, RotateCcw } from 'lucide-react'
import AppHeader from '../components/app/AppHeader'
import JourneyProgress from '../components/app/JourneyProgress'
import Screen from '../components/app/Screen'
import SuccessOverlay from '../components/app/SuccessOverlay'
import LandMap from '../components/app/LandMap'
import LandDetails from '../components/app/LandDetails'
import Sheet from '../components/ui/Sheet'
import Button from '../components/ui/Button'
import { LANDS, LAND_FILTERS, RECOMMENDED_LAND_ID } from '../data/lands'
import { useJourney } from '../lib/journeyStore'
import { cx, num } from '../lib/format'

const EMPTY = { area: 'any', district: 'any', price: 'any', type: 'any' }

function matches(land, f) {
  if (f.district !== 'any' && land.district !== f.district) return false
  if (f.type !== 'any' && land.type !== f.type) return false
  if (f.area === 'sm' && land.area >= 500) return false
  if (f.area === 'md' && (land.area < 500 || land.area > 700)) return false
  if (f.area === 'lg' && land.area <= 700) return false
  if (f.price === 'low' && land.pricePerMeter >= 4500) return false
  if (f.price === 'mid' && (land.pricePerMeter < 4500 || land.pricePerMeter > 5000)) return false
  if (f.price === 'high' && land.pricePerMeter <= 5000) return false
  return true
}

export default function LandScreen() {
  const navigate = useNavigate()
  const { selectLand } = useJourney()
  const [filters, setFilters] = useState(EMPTY)
  const [filterOpen, setFilterOpen] = useState(false)
  const [pendingId, setPendingId] = useState(RECOMMENDED_LAND_ID)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [confirming, setConfirming] = useState(false)

  const lands = useMemo(() => LANDS.filter((l) => matches(l, filters)), [filters])
  const active = lands.find((l) => l.id === pendingId) ?? lands[0] ?? null

  const activeFilters = Object.values(filters).filter((v) => v !== 'any').length

  const onSelectPin = (id) => {
    setPendingId(id)
    setSheetOpen(true)
  }

  const confirm = () => {
    if (!active) return
    setSheetOpen(false)
    setConfirming(true)
    selectLand(active.id)
    setTimeout(() => navigate('/app/developer'), 1150)
  }

  return (
    <>
      <AppHeader title="اختيار الأرض" />
      <JourneyProgress />

      <Screen wide className="pb-[6.5rem] md:pb-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[1.625rem] font-bold tracking-tight text-ink sm:text-[1.875rem]">
              اختر موقع مشروعكم
            </h1>
            <p className="mt-2 text-[0.9375rem] text-muted">
              <span className="num">{lands.length}</span> {lands.length === 1 ? 'أرض متاحة' : 'أراضٍ متاحة'} ضمن نطاق مجموعتك
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            className={cx(
              'inline-flex h-11 items-center gap-2 rounded-full border px-5 text-[0.9375rem] font-medium transition-colors',
              activeFilters
                ? 'border-primary bg-mint text-primary'
                : 'border-line bg-white text-ink hover:border-primary/40',
            )}
          >
            <SlidersHorizontal size={17} />
            تصفية
            {activeFilters ? (
              <span className="num flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[0.6875rem] text-white">
                {activeFilters}
              </span>
            ) : null}
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_23rem]">
          {/* الخريطة */}
          <div className="relative -mx-5 overflow-hidden border-y border-line lg:mx-0 lg:rounded-[16px] lg:border">
            <LandMap
              lands={lands}
              selectedId={active?.id}
              onSelect={onSelectPin}
              className="h-[52vh] min-h-[20rem] w-full lg:absolute lg:inset-0 lg:h-full"
            />

            {lands.length === 0 ? (
              <div className="absolute inset-0 z-[500] flex flex-col items-center justify-center gap-4 bg-white/85 px-6 text-center backdrop-blur-sm">
                <p className="text-[1rem] font-medium text-ink">لا توجد أراضٍ مطابقة للتصفية</p>
                <Button variant="secondary" size="sm" onClick={() => setFilters(EMPTY)}>
                  <RotateCcw size={16} />
                  إعادة التعيين
                </Button>
              </div>
            ) : null}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[500] flex justify-center pb-4 lg:hidden">
              <span className="pointer-events-auto flex items-center gap-2 rounded-full border border-line bg-white/95 px-4 py-2 text-[0.8125rem] font-medium text-muted shadow-sm backdrop-blur">
                <MapPin size={15} className="text-primary" />
                اضغط على أي موقع لعرض تفاصيله
              </span>
            </div>
          </div>

          {/* اللوحة الجانبية — الشاشات الكبيرة */}
          <aside className="hidden lg:block">
            {active ? (
              <div className="rounded-[16px] border border-line bg-white p-6">
                <LandDetails land={active} />
                <div className="mt-7">
                  <Button onClick={confirm} size="lg" full disabled={confirming}>
                    اختيار هذه الأرض
                  </Button>
                </div>
              </div>
            ) : (
              <div className="rounded-[16px] border border-dashed border-line bg-white p-8 text-center text-[0.9375rem] text-muted">
                اختر موقعًا على الخريطة لعرض تفاصيله.
              </div>
            )}
          </aside>
        </div>

        {/* قائمة الأراضي — الجوال */}
        <div className="mt-6 space-y-3 lg:hidden">
          {lands.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => onSelectPin(l.id)}
              className={cx(
                'flex w-full items-center gap-4 rounded-[12px] border bg-white px-4 py-4 text-right transition-colors',
                l.id === active?.id ? 'border-primary' : 'border-line',
              )}
            >
              <span
                className={cx(
                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px]',
                  l.recommended ? 'bg-primary text-white' : 'bg-mint text-primary',
                )}
              >
                <MapPin size={19} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-[1rem] font-semibold text-ink">{l.code}</span>
                  {l.recommended ? (
                    <span className="rounded-full bg-mint px-2 py-0.5 text-[0.6875rem] font-medium text-primary">
                      موصى بها
                    </span>
                  ) : null}
                </span>
                <span className="mt-0.5 block text-[0.8125rem] text-muted">
                  {l.district} · <span className="num">{num(l.area)}</span> م² ·{' '}
                  <span className="num">{num(l.pricePerMeter)}</span> ر.س/م²
                </span>
              </span>
            </button>
          ))}
        </div>
      </Screen>

      {/* تفاصيل الأرض — Bottom Sheet على الجوال */}
      <div className="lg:hidden">
        <Sheet
          open={sheetOpen && !!active}
          onClose={() => setSheetOpen(false)}
          title="تفاصيل الأرض"
          footer={
            <Button onClick={confirm} size="lg" full disabled={confirming}>
              اختيار هذه الأرض
            </Button>
          }
        >
          {active ? <LandDetails land={active} /> : null}
        </Sheet>
      </div>

      {/* التصفية */}
      <Sheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title="تصفية الأراضي"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" size="lg" onClick={() => setFilters(EMPTY)}>
              إعادة التعيين
            </Button>
            <Button size="lg" full onClick={() => setFilterOpen(false)}>
              عرض النتائج
            </Button>
          </div>
        }
      >
        <div className="space-y-7">
          {[
            { key: 'area', label: 'المساحة' },
            { key: 'district', label: 'المنطقة' },
            { key: 'price', label: 'السعر' },
            { key: 'type', label: 'نوع الأرض' },
          ].map((g) => (
            <div key={g.key}>
              <h4 className="text-[0.9375rem] font-semibold text-ink">{g.label}</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {LAND_FILTERS[g.key].map((o) => {
                  const on = filters[g.key] === o.id
                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setFilters((f) => ({ ...f, [g.key]: o.id }))}
                      className={cx(
                        'min-h-[2.75rem] rounded-full border px-4 text-[0.875rem] font-medium transition-colors',
                        on
                          ? 'border-primary bg-primary text-white'
                          : 'border-line bg-white text-muted hover:border-primary/40',
                      )}
                    >
                      {o.label}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </Sheet>

      <SuccessOverlay open={confirming} message="تم اختيار الأرض" />
    </>
  )
}
