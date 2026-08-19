/**
 * مراحل رحلة التملك.
 * `path` هو مسار الشاشة داخل التطبيق. مرحلة الأهلية مكتملة مسبقًا في هذا العرض التجريبي.
 */
export const JOURNEY_STAGES = [
  { id: 'eligibility', label: 'الأهلية', path: '/app', short: 'الأهلية' },
  { id: 'group', label: 'المجموعة', path: '/app/group', short: 'المجموعة' },
  { id: 'land', label: 'الأرض', path: '/app/land', short: 'الأرض' },
  { id: 'developer', label: 'المطور', path: '/app/developer', short: 'المطور' },
  { id: 'project', label: 'المشروع', path: '/app/project', short: 'المشروع' },
  { id: 'financing', label: 'التمويل', path: '/app/financing', short: 'التمويل' },
]

/** مراحل الرحلة كما تُعرض في صفحة الهبوط (تشمل التملك كنتيجة نهائية). */
export const PUBLIC_JOURNEY = [
  {
    id: 'eligibility',
    label: 'الأهلية',
    description: 'تحقق فوري من استحقاقك للدعم السكني وقدرتك التمويلية قبل أي خطوة أخرى.',
  },
  {
    id: 'group',
    label: 'المجموعة',
    description: 'نطابقك مع مستفيدين يشاركونك المنطقة وحجم الأسرة والقدرة المالية والاحتياج السكني.',
  },
  {
    id: 'land',
    label: 'الأرض',
    description: 'تعرض المجموعة أراضي مناسبة لحجمها وميزانيتها، وتختار الموقع بقرار جماعي.',
  },
  {
    id: 'developer',
    label: 'المطور',
    description: 'المطورون يتنافسون على المجموعة، والمجموعة تختار العرض الأفضل سعرًا وجودة.',
  },
  {
    id: 'project',
    label: 'المشروع',
    description: 'يُبنى تصور المشروع ووحدتك المقترحة مع تفصيل كامل وشفاف للتكلفة.',
  },
  {
    id: 'financing',
    label: 'التمويل',
    description: 'تعتمد المشروع ثم تؤكد مصدر تمويل الجزء المتبقي خلال مهلة محددة.',
  },
  {
    id: 'ownership',
    label: 'التملك',
    description: 'يبدأ التنفيذ، وتنتقل الوحدة إليك عند الاكتمال ضمن مشروع مكتمل الخدمات.',
  },
]

/** ترتيب الشاشات لتحديد الشاشة التالية بعد كل إجراء. */
export const APP_FLOW = [
  '/app',
  '/app/group',
  '/app/land',
  '/app/developer',
  '/app/project',
  '/app/review',
  '/app/financing',
  '/app/complete',
]
