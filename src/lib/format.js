export const sar = (n) => `${n.toLocaleString('en-US')} ر.س`

export const sarShort = (n) => {
  if (n >= 1000000) {
    const m = n / 1000000
    const v = m >= 10 ? m.toFixed(1) : m.toFixed(2)
    return `${parseFloat(v).toLocaleString('en-US')} مليون ر.س`
  }
  return sar(n)
}

export const num = (n) => n.toLocaleString('en-US')

export const sqm = (n) => `${n.toLocaleString('en-US')} م²`

const AR_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
]

export const arDate = (d) => `${d.getDate()} ${AR_MONTHS[d.getMonth()]} ${d.getFullYear()}`

/** صيغة عربية صحيحة لعدّ الأيام. */
export const daysLabel = (n) => {
  if (n === 0) return 'انتهت المهلة'
  if (n === 1) return 'يوم واحد متبقٍ'
  if (n === 2) return 'يومان متبقيان'
  if (n <= 10) return `${n} أيام متبقية`
  return `${n} يومًا متبقية`
}

export const cx = (...parts) => parts.filter(Boolean).join(' ')
