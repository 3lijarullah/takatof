export const DEVELOPERS = [
  {
    id: 'dar-emaar',
    name: 'دار وإعمار',
    rating: 4.8,
    recommended: true,
    tagline: 'مطور سكني متخصص في المشاريع متعددة الوحدات',
    reasons: [
      'خبرة تتجاوز 15 سنة في التطوير السكني',
      'أكثر من 20 مبنى سكنيًا مسلّمًا في منطقة الرياض',
      'تكلفة بناء تنافسية ضمن نطاق ميزانية المجموعة',
      'تقييمات مرتفعة في الالتزام بمواعيد التسليم',
    ],
    stats: [
      { label: 'سنوات الخبرة', value: '15+' },
      { label: 'مشاريع مسلّمة', value: '20+' },
      { label: 'الالتزام بالمواعيد', value: '96%' },
    ],
    costPerMeter: 3300,
    duration: '18 شهرًا',
    pastProjects: [
      { name: 'مشروع الياسمين السكني', units: 12, year: '1445هـ', district: 'الياسمين' },
      { name: 'مبنى الملقا السكني', units: 8, year: '1444هـ', district: 'الملقا' },
      { name: 'مشروع حطين الشمالي', units: 15, year: '1443هـ', district: 'حطين' },
    ],
    accent: '#0E6B5C',
  },
  {
    id: 'cooperative',
    name: 'التعاونية للتطوير السكني',
    rating: 4.6,
    recommended: false,
    tagline: 'تركيز على المشاريع التعاونية متوسطة الحجم',
    reasons: ['خبرة 11 سنة', '12 مشروعًا مسلّمًا', 'مدة تنفيذ أطول قليلًا'],
    stats: [
      { label: 'سنوات الخبرة', value: '11' },
      { label: 'مشاريع مسلّمة', value: '12' },
      { label: 'الالتزام بالمواعيد', value: '91%' },
    ],
    costPerMeter: 3420,
    duration: '21 شهرًا',
    pastProjects: [
      { name: 'مشروع القيروان', units: 9, year: '1445هـ', district: 'القيروان' },
      { name: 'مبنى النرجس', units: 6, year: '1443هـ', district: 'النرجس' },
    ],
    accent: '#5A6B78',
  },
  {
    id: 'wakala',
    name: 'وكالة للتطوير العقاري',
    rating: 4.5,
    recommended: false,
    tagline: 'مشاريع سكنية وتجارية مختلطة',
    reasons: ['خبرة 9 سنوات', '9 مشاريع مسلّمة', 'تكلفة أعلى من متوسط السوق'],
    stats: [
      { label: 'سنوات الخبرة', value: '9' },
      { label: 'مشاريع مسلّمة', value: '9' },
      { label: 'الالتزام بالمواعيد', value: '88%' },
    ],
    costPerMeter: 3560,
    duration: '20 شهرًا',
    pastProjects: [
      { name: 'مشروع الصحافة', units: 10, year: '1444هـ', district: 'الصحافة' },
      { name: 'مبنى العارض', units: 6, year: '1442هـ', district: 'العارض' },
    ],
    accent: '#7A6A55',
  },
]

export const RECOMMENDED_DEVELOPER_ID = 'dar-emaar'
