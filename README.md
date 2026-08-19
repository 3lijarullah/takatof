# تكاتف · TAKATOF — نموذج أولي تفاعلي

نموذج أولي (Interactive Prototype) لمنصة **تكاتف — TAKATOF**، منصة سعودية للتطوير السكني التعاوني.

> **معًا لتملّك أسهل**
يبدأ من صفحة تعريفية كاملة وينتقل إلى رحلة المستفيد من الأهلية حتى اكتمال التملك.

- **عربي أولًا** و **RTL** بالكامل.
- **Responsive** للجوال والتابلت والكمبيوتر.
- **بلا خادم خلفي**: كل البيانات تجريبية وثابتة، معزولة في `src/data/`.
- جاهز للنشر على **Vercel** بلا أي متغيرات بيئة.

---

## التشغيل

```bash
npm install
npm run dev
```

ثم افتح الرابط الذي تطبعه الأداة (عادة `http://localhost:5173`).

## البناء

```bash
npm run build
```

للمعاينة المحلية لنسخة الإنتاج:

```bash
npm run preview
```

## النشر على Vercel

المشروع جاهز للنشر مباشرة:

1. ارفع المجلد إلى مستودع Git (GitHub / GitLab / Bitbucket).
2. في Vercel اختر **Add New → Project** ثم اختر المستودع.
3. Vercel يتعرف تلقائيًا على Vite:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. اضغط **Deploy**. لا توجد أي **Environment Variables** مطلوبة.

بديل سريع من الطرفية:

```bash
npx vercel --prod
```

ملف `vercel.json` يحتوي على قاعدة إعادة توجيه تجعل كل المسارات تعود إلى `index.html`،
حتى يعمل التنقل المباشر والتحديث (Refresh) على أي مسار مثل `/app/land` دون كسر الصفحة.

---

## بنية المشروع

```
src/
├─ data/                 بيانات العرض التجريبي (معزولة تمامًا عن الواجهة)
│  ├─ journey.js         مراحل الرحلة وترتيب الشاشات
│  ├─ group.js           المستخدم والمجموعة ودرجات التوافق
│  ├─ lands.js           الأراضي والإحداثيات وخيارات التصفية
│  ├─ developers.js      المطورون وعروضهم ومشاريعهم السابقة
│  ├─ project.js         المشروع والأرقام المالية ومهلة التمويل
│  ├─ media.js           أصول العلامة ورندرات المشروع
│  └─ landing.js         محتوى الصفحة التعريفية
├─ lib/
│  ├─ format.js          تنسيق الأرقام والتواريخ بالعربية
│  └─ journeyStore.jsx   حالة الرحلة (React Context)
├─ components/
│  ├─ ui/                Button · Badge · Accordion · Sheet · Modal · Logo · Reveal
│  ├─ illustrations/     PhoneMockup
│  ├─ landing/           Navbar · Hero · ProblemSection · JourneyTimeline ·
│  │                     ValueProps · ProductPreview · ProjectsSection · FinalCTA · Footer
│  └─ app/               AppLayout · AppHeader · JourneyProgress · JourneyStages ·
│                        GroupMember · LandMap · LandDetails · DeveloperCard ·
│                        FinancialSummary · FinancingSource · UploadArea ·
│                        FinancingStatus · SuccessOverlay · Celebration ·
│                        StickyBar · BottomNavigation · Screen
└─ screens/              Landing · AppHome · GroupScreen · LandScreen ·
                         DeveloperScreen · ProjectScreen · ReviewScreen ·
                         FinancingScreen · CompleteScreen ·
                         MyJourney · MyProject · Account
```

## المسارات

| المسار | الشاشة |
| --- | --- |
| `/` | الصفحة التعريفية |
| `/app` | الرئيسية وحالة الرحلة |
| `/app/group` | تكوين المجموعة |
| `/app/land` | اختيار الأرض |
| `/app/developer` | اختيار المطور |
| `/app/project` | المشروع المقترح |
| `/app/review` | مراجعة واعتماد |
| `/app/financing` | تأكيد التمويل |
| `/app/complete` | اكتمال رحلة التملك |
| `/app/journey` · `/app/my-project` · `/app/account` | شاشات التنقل السفلي |

## التقنيات

| الأداة | الاستخدام |
| --- | --- |
| React 19 + Vite | أساس التطبيق وسرعة البناء |
| React Router | مسارات حقيقية تعمل مع التحديث والروابط المباشرة |
| Tailwind CSS v4 | نظام التصميم عبر `@theme` في `src/index.css` |
| Framer Motion | حركات خفيفة ومحدودة |
| Lucide React | الأيقونات |
| Leaflet + React Leaflet | خريطة اختيار الأرض (بلاطات CARTO — بلا مفتاح API) |
| IBM Plex Sans Arabic | الخط عبر Google Fonts |

### بيانات العرض المعتمدة

`600 م² أرض` · `6 أسر` · `6 شقق سكنية` — تكلفة الشقة 1,200,000 ر.س، تمويل مدعوم 80% (960,000)، والمتبقي على المستفيد 240,000 ر.س وهو نفسه المبلغ المطلوب تأكيد تمويله.

### الأصول

رندرات المشروع وشعار تكاتف في `public/media/`. لتبديل أي صورة، استبدل الملف أو عدّل مساره في `src/data/media.js` — لا يحتاج أي تعديل في المكوّنات.

الشاشات محمّلة بـ `React.lazy`، فالصفحة التعريفية لا تحمّل مكتبة الخرائط إلا عند الحاجة.

## استبدال البيانات التجريبية بـ API

كل البيانات في `src/data/` كائنات ثابتة لا تعرف شيئًا عن الواجهة، وكل شاشة تستوردها
عبر `src/lib/journeyStore.jsx`. للانتقال إلى خادم حقيقي يكفي استبدال محتوى ملفات `data/`
بدوال جلب (fetch) وتمرير النتيجة عبر نفس الـContext، دون تعديل أي مكوّن واجهة.

## ملاحظة

جميع الأرقام والأسماء والمشاريع المعروضة **تجريبية** لأغراض العرض التوضيحي، ولا تمثل
عروضًا أو التزامات فعلية.
