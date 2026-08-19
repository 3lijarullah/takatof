/**
 * أراضٍ تجريبية في الرياض.
 * الأرض المعتمدة للمشروع: 600 م² في عرقة — تستوعب 6 شقق على 3 أدوار (معامل بناء 2.0).
 */
export const LANDS = [
  {
    id: 'L-1257',
    code: 'أرض 1257',
    district: 'عرقة',
    city: 'الرياض',
    area: 600,
    pricePerMeter: 4200,
    totalValue: 2520000,
    type: 'سكني — شقق',
    far: 2.0,
    floors: 3,
    capacity: 6,
    coords: [24.7205, 46.5487],
    recommended: true,
    fit: 'good',
    fitLabel: 'مناسبة لمجموعتك',
    fitNote: 'تستوعب 6 شقق على 3 أدوار — وحدة لكل أسرة في المجموعة، ضمن نطاق التكلفة المستهدف.',
    highlights: [
      'قريبة من طريق الملك خالد ومحاور الوصول الرئيسية',
      'مدارس وخدمات صحية ضمن نطاق 3 كم',
      'نظام البناء يسمح بثلاثة أدوار دون تجاوز الميزانية',
    ],
  },
  {
    id: 'L-0842',
    code: 'أرض 0842',
    district: 'القيروان',
    city: 'الرياض',
    area: 420,
    pricePerMeter: 4600,
    totalValue: 1932000,
    type: 'سكني — شقق',
    far: 2.0,
    floors: 3,
    capacity: 4,
    coords: [24.848, 46.618],
    recommended: false,
    fit: 'partial',
    fitLabel: 'أصغر من احتياج المجموعة',
    fitNote: 'تستوعب 4 شقق فقط، أي أقل من عدد أسر المجموعة بأسرتين.',
    highlights: [
      'موقع شمالي بخدمات ناضجة',
      'سعر المتر أعلى من متوسط النطاق المستهدف',
      'تتطلب تقليص المجموعة أو البحث عن أرض أكبر',
    ],
  },
  {
    id: 'L-2119',
    code: 'أرض 2119',
    district: 'النرجس',
    city: 'الرياض',
    area: 760,
    pricePerMeter: 5100,
    totalValue: 3876000,
    type: 'سكني — شقق',
    far: 2.0,
    floors: 3,
    capacity: 7,
    coords: [24.87, 46.66],
    recommended: false,
    fit: 'over',
    fitLabel: 'أعلى من نطاق تكلفة المجموعة',
    fitNote: 'ترفع حصة الأرض للشقة بنحو 54% فوق التكلفة المستهدفة للمجموعة.',
    highlights: [
      'مساحة تفوق احتياج المشروع الحالي',
      'قيمة الأرض ترفع تكلفة الشقة بشكل ملحوظ',
      'مناسبة لمجموعة أكبر أو لمشروع بعدد وحدات أعلى',
    ],
  },
]

export const RECOMMENDED_LAND_ID = 'L-1257'

export const MAP_VIEW = {
  center: [24.795, 46.605],
  zoom: 11,
}

export const LAND_FILTERS = {
  area: [
    { id: 'any', label: 'الكل' },
    { id: 'sm', label: 'أقل من 500 م²' },
    { id: 'md', label: '500 – 700 م²' },
    { id: 'lg', label: 'أكثر من 700 م²' },
  ],
  district: [
    { id: 'any', label: 'الكل' },
    { id: 'عرقة', label: 'عرقة' },
    { id: 'القيروان', label: 'القيروان' },
    { id: 'النرجس', label: 'النرجس' },
  ],
  price: [
    { id: 'any', label: 'الكل' },
    { id: 'low', label: 'أقل من 4,500 ر.س/م²' },
    { id: 'mid', label: '4,500 – 5,000 ر.س/م²' },
    { id: 'high', label: 'أكثر من 5,000 ر.س/م²' },
  ],
  type: [
    { id: 'any', label: 'الكل' },
    { id: 'سكني — شقق', label: 'سكني — شقق' },
  ],
}
