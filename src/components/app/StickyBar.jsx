/**
 * شريط الإجراء الرئيسي على الجوال — ملتصق أسفل الشاشة فوق شريط التنقل.
 * على الشاشات الكبيرة تعرض الشاشة زر الإجراء داخل التدفق مباشرة.
 */
export default function StickyBar({ children, hint }) {
  return (
    <div className="fixed inset-x-0 bottom-[4.25rem] z-[840] border-t border-line bg-white/95 px-5 pb-3 pt-3 backdrop-blur-xl md:hidden">
      {hint ? <p className="mb-2.5 text-[0.8125rem] leading-snug text-muted">{hint}</p> : null}
      {children}
    </div>
  )
}
