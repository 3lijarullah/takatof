export const USER = {
  firstName: 'عبدالله',
  fullName: 'عبدالله المطيري',
  eligible: true,
  eligibilityLabel: 'مؤهل للدعم السكني',
  region: 'الرياض',
  familySize: 5,
}

export const GROUP = {
  matchScore: 92,
  households: 6,
  region: 'الرياض',
  matchBasis: [
    { label: 'المنطقة المستهدفة', detail: 'الرياض — النطاق الغربي والشمالي' },
    { label: 'حجم الأسرة', detail: 'من 4 إلى 6 أفراد' },
    { label: 'القدرة التمويلية', detail: 'نطاق متقارب في الدخل والالتزامات' },
    { label: 'الاحتياج السكني', detail: 'شقة من 4 غرف مع موقف ومساحات مشتركة' },
  ],
  members: [
    {
      id: 'khalid',
      name: 'خالد',
      score: 90,
      traits: ['نفس المنطقة', 'قدرة مالية متقاربة'],
      familySize: 5,
    },
    {
      id: 'sarah',
      name: 'سارة',
      score: 91,
      traits: ['احتياج سكني مشابه', 'حجم أسرة متقارب'],
      familySize: 4,
    },
    {
      id: 'mohammed',
      name: 'محمد',
      score: 89,
      traits: ['موقع مستهدف متقارب', 'قدرة مالية مناسبة'],
      familySize: 5,
    },
    {
      id: 'noura',
      name: 'نورة',
      score: 91,
      traits: ['حجم أسرة مشابه', 'احتياج سكني متقارب'],
      familySize: 6,
    },
    {
      id: 'fahad',
      name: 'فهد',
      score: 87,
      traits: ['منطقة مشتركة', 'قدرة مالية متقاربة'],
      familySize: 4,
    },
  ],
}
