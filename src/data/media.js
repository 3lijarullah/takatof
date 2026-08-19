/**
 * أصول العلامة والصور المعمارية.
 * الملفات في `public/media/` — رندرات المشروع الرسمية وشعار تكاتف.
 */

export const BRAND = {
  name: 'تكاتف',
  nameLatin: 'TAKATOF',
  tagline: 'نملكها معًا لبناء أحلامنا',
  /** قفل أفقي بلا العبارة — للهيدر والأماكن الضيقة */
  logoLockup: '/media/logo-lockup.png',
  /** القفل الكامل مع العبارة — للفوتر ولحظات العلامة */
  logoFull: '/media/logo-full.png',
  /** العلامة وحدها */
  logoMark: '/media/logo-mark.png',
}

export const MEDIA = {
  hero: {
    src: '/media/project-facade.jpg',
    alt: 'واجهة مشروع تكاتف — عرقة، الرياض',
    focus: '50% 55%',
  },
  project: {
    src: '/media/project-facade.jpg',
    alt: 'واجهة مشروع تكاتف — عرقة، الرياض',
    focus: '50% 58%',
  },
  entrance: {
    src: '/media/project-entrance.jpg',
    alt: 'المدخل والمساحات الخارجية في مشروع تكاتف — عرقة',
    focus: '50% 55%',
  },
  projects: {
    src: '/media/project-entrance.jpg',
    alt: 'المساحات الخارجية المشتركة في مشروع تكاتف — عرقة',
    focus: '50% 60%',
  },
  complete: {
    src: '/media/project-facade.jpg',
    alt: 'مشروع تكاتف — عرقة، الرياض',
    focus: '50% 55%',
  },
}

/** معرض المشروع — يُعرض مصغّرًا في شاشة المشروع. */
export const PROJECT_GALLERY = [
  { id: 'facade', label: 'واجهة المشروع', slot: 'project' },
  { id: 'entrance', label: 'المدخل والمساحات الخارجية', slot: 'entrance' },
]
