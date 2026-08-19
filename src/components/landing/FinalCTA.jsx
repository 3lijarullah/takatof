import { ArrowLeft } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import Logo from '../ui/Logo'
import { BRAND } from '../../data/media'

export default function FinalCTA() {
  return (
    <section className="border-t border-line bg-white py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <div className="mx-auto max-w-[40rem] text-center">
            <div className="flex justify-center">
              <Logo variant="mark" height={56} />
            </div>

            <h2 className="mt-8 text-[1.875rem] font-semibold leading-tight text-forest sm:text-[2.5rem]">
              رحلة منزلك تبدأ من هنا.
            </h2>
            <p className="mx-auto mt-5 max-w-[38ch] text-[1.0625rem] leading-[1.9] text-muted">
              تحقق من أهليتك وابدأ تكوين مجموعتك.
            </p>

            <div className="mt-9 flex justify-center">
              <Button to="/app" size="lg" className="group">
                ابدأ رحلة التملك
                <ArrowLeft
                  size={19}
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
              </Button>
            </div>

            <p className="mt-7 text-[0.9375rem] font-medium text-primary">{BRAND.tagline}</p>
            <p className="mt-2 text-[0.875rem] text-muted">
              تجربة تفاعلية كاملة — لا تحتاج تسجيلًا ولا بيانات.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
