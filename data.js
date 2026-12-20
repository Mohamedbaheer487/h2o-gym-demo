/* H2O Gym, Heliopolis - demo content. English opens first.
   Photos: H2O Gym's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'h2', lang: 'en',
 name: { ar: 'H2O جيم', en: 'H2O Gym' }, sub: { ar: 'جيم · مصر الجديدة', en: 'Gym · Heliopolis' },
 title: { ar: 'H2O جيم | جيم في مصر الجديدة بساونا وجاكوزي', en: 'H2O Gym | Heliopolis gym with sauna & jacuzzi' },
 phone: '01143111114', phoneShow: '011 4311 1114', wa: '201143111114',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=H2O+Gym+Heliopolis']],
 rating: '4.4', ratingTxt: { ar: '597 تقييمًا على جوجل', en: '597 Google reviews' },
 stats: [{ v: '5 AM', ar: 'بنفتح من', en: 'open from' }, { v: '597', ar: 'تقييم على جوجل', en: 'Google reviews' }, { v: '+', ar: 'ساونا وجاكوزي', en: 'sauna & jacuzzi' }, { v: '7/7', ar: 'كل يوم', en: 'every day' }],
 marquee: { ar: ['حديد', 'كارديو', 'بوكسينج', 'كيك بوكسينج', 'HIIT', 'ساونا', 'جاكوزي', 'مصر الجديدة'], en: ['Free weights', 'Cardio', 'Boxing', 'Kickboxing', 'HIIT', 'Sauna', 'Jacuzzi', 'Heliopolis'] },
 hero: { mode: 'cine', wide: 'deadlift-w', v: ['dumbbells', 'boxing', 'squat'] },
 cats: [{ id: 'gym', ar: 'الجيم', en: 'Gym' }, { id: 'class', ar: 'كلاسات', en: 'Classes' }],
 services: [
  { id: 'member', cat: 'gym', v: 'dumbbells', ar: 'اشتراك الجيم', en: 'Gym membership', dAr: 'حديد وأجهزة وكارديو، والساونا والجاكوزي من غير رسوم زيادة.', dEn: 'Weights, machines and cardio, with sauna and jacuzzi at no extra fee.', meta: [{ ar: 'شامل الساونا', en: 'Sauna included' }], incAr: ['كل الأجهزة', 'ساونا وجاكوزي', 'متابعة مدرب'], incEn: ['All equipment', 'Sauna & jacuzzi', 'Coach on the floor'] },
  { id: 'pt', cat: 'gym', v: 'trainer', ar: 'تدريب شخصي', en: 'Personal training', dAr: 'مدرب ليك لوحدك، برنامج ومتابعة أسبوعية.', dEn: 'A coach just for you, with a plan and weekly check-ins.', meta: [{ ar: '1 لـ 1', en: '1-to-1' }], incAr: ['قياسات', 'برنامج', 'متابعة'], incEn: ['Body check', 'Program', 'Follow-up'] },
  { id: 'boxing', cat: 'class', v: 'boxing', ar: 'بوكسينج وكيك بوكسينج', en: 'Boxing & kickboxing', dAr: 'كلاسات جماعية تحرق وتعلّم.', dEn: 'Group classes that burn and teach.', meta: [{ ar: 'جماعي', en: 'Group' }], incAr: ['تكنيك', 'كارديو', 'مدرب'], incEn: ['Technique', 'Cardio', 'Coach'] },
  { id: 'hiit', cat: 'class', v: 'squat', ar: 'HIIT وسيركيت', en: 'HIIT & circuit', dAr: 'تمرين سريع وقوي في وقت قصير.', dEn: 'Fast, intense training in a short time.', meta: [{ ar: 'جماعي', en: 'Group' }], incAr: ['حرق', 'لياقة', 'موسيقى'], incEn: ['Burn', 'Fitness', 'Music'] }
 ],
 works: [
  { v: 'deadlift', ar: 'الحديد', en: 'Lifting', sAr: 'قوة', sEn: 'Strength' },
  { v: 'bag', ar: 'الكيس', en: 'The bag', sAr: 'بوكسينج', sEn: 'Boxing' },
  { v: 'tread', ar: 'الكارديو', en: 'Cardio', sAr: 'نفس', sEn: 'Endurance' },
  { v: 'bench', ar: 'البنش', en: 'Bench', sAr: 'صدر', sEn: 'Chest day' },
  { v: 'stack', ar: 'الأجهزة', en: 'Machines', sAr: 'تحكم', sEn: 'Control' },
  { v: 'plate', ar: 'الأوزان', en: 'Plates', sAr: 'زوّد', sEn: 'Add weight' }
 ],
 wall: [{ img: 'media/g6.jpg', ar: 'H2O جيم', en: 'H2O Gym' }, { img: 'media/g0.jpg', ar: 'الدامبلز', en: 'Dumbbells' }, { img: 'media/g5.jpg' }, { img: 'media/g8.jpg', ar: 'الاستوديو', en: 'Studio' }, { img: 'media/g9.jpg' }, { img: 'media/g7.jpg' }, { img: 'media/g3.jpg' }, { img: 'media/g1.jpg' }],
 why: [
  { ar: 'ساونا وجاكوزي مجانًا', en: 'Sauna & jacuzzi included', dAr: 'زوارنا بيقولوا: الساونا والجاكوزي ضمن الاشتراك من غير رسوم زيادة.', dEn: 'Members say: sauna and jacuzzi are included, no extra fees.' },
  { ar: 'مدربين ودودين', en: 'Friendly coaches', dAr: 'أكتر حاجة بيمدحوها في التقييمات: المدربين.', dEn: 'The thing reviews praise most: the coaches.' },
  { ar: 'من 5 الصبح', en: 'From 5 AM', dAr: 'اتمرن قبل الشغل وانت فايق.', dEn: 'Train before work, fresh.' },
  { ar: 'احجز وقتك', en: 'Plan your time', dAr: 'خطط أيامك من الموقع وتعالى في الوقت اللي يناسبك.', dEn: 'Plan your days on the site and come at the time that suits you.' }
 ],
 reviews: [
  { n: 'Abanoub Maged', native: true, en: 'They have the best coaches, especially Mahmoud Amr.', ar: 'عندهم أحسن مدربين، خصوصًا محمود عمرو.' },
  { n: 'Mahmoud Zonfol', native: true, en: 'The most friendly coaches in the best gym.', ar: 'أكتر مدربين ودودين في أحسن جيم.' },
  { n: 'bishoy awad', native: true, en: 'Reasonable prices, available devices. Sauna, jacuzzi included, no extra fees.', ar: 'أسعار معقولة وأجهزة متاحة. الساونا والجاكوزي ضمن الاشتراك من غير رسوم زيادة.' }
 ],
 visit: { addr: { ar: '90 شارع عبد الواحد فهمي، المطار، النزهة، مصر الجديدة', en: '90 Abd El-Wahid Fahmy St, Al Matar, El Nozha, Heliopolis' }, hours: { ar: 'السبت للأربع 5 الصبح – 9 بالليل · الخميس لحد 10 · الجمعة 1 – 10', en: 'Sat–Wed 5 AM – 9 PM · Thu until 10 PM · Fri 1 – 10 PM' }, map: 'https://www.google.com/maps/search/?api=1&query=30.1146804,31.3425761', q: '30.1146804,31.3425761' },
 form: {
  svcLabel: { ar: 'مهتم بإيه؟', en: 'What are you interested in?' },
  fields: [
   { k: 'date', type: 'date', def: 1, ar: 'يوم الزيارة', en: 'Visit day' },
   { k: 'time', type: 'times', opts: ['06:00', '09:00', '13:00', '17:00', '19:00'], ar: 'الساعة', en: 'Time' }
  ]
 },
 T: {
  ar: {
   slogan: 'جيم في مصر الجديدة بساونا وجاكوزي', navFeat: 'خطط أسبوعك', navBook: 'زيارة مجانية',
   heroKick: 'جيم · مصر الجديدة', heroTitle: 'اتمرن، <em>وبعدها ساونا.</em>', heroSub: 'حديد وكارديو وبوكسينج ومدربين ودودين، والساونا والجاكوزي ضمن الاشتراك. خطط أسبوعك واحجز زيارة.',
   heroCta: 'خطط أسبوعك', heroCta2: 'الاشتراكات',
   svKick: 'البرامج', svTitle: 'جيم، <em>أو كلاس.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'جوه الجيم', wkTitle: 'عرق، <em>ونتيجة.</em>',
   glKick: 'المكان', glTitle: 'صور حقيقية <em>من H2O.</em>',
   whyKick: 'ليه H2O', whyTitle: 'ساونا وجاكوزي <em>من غير زيادة.</em>',
   rvKick: 'آراء الأعضاء', rvTitle: 'من <em>أعضائنا.</em>',
   bkKick: 'احجز', bkTitle: 'زيارة <em>تجربة.</em>', bkSub: 'ابعت الطلب ونأكدلك على واتساب.',
   st1: 'اختار اليوم والساعة', st2: 'نأكدلك على واتساب', st3: 'تعالى اتمرن',
   fNotesPh: 'هدفك أو أي إصابة',
   viKick: 'العنوان', viTitle: 'المطار، <em>مصر الجديدة.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة H2O جيم على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Heliopolis gym with sauna & jacuzzi', navFeat: 'Plan your week', navBook: 'Free visit',
   heroKick: 'Gym · Heliopolis', heroTitle: 'Train hard. <em>Then sauna.</em>', heroSub: 'Weights, cardio, boxing and friendly coaches, with sauna and jacuzzi included. Plan your week and book a visit.',
   heroCta: 'Plan your week', heroCta2: 'Memberships',
   svKick: 'Programs', svTitle: 'Gym, <em>or a class.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'Inside the gym', wkTitle: 'Sweat, <em>and results.</em>',
   glKick: 'The place', glTitle: 'Real photos <em>from H2O.</em>',
   whyKick: 'Why H2O', whyTitle: 'Sauna & jacuzzi, <em>no extra fee.</em>',
   rvKick: 'Reviews', rvTitle: 'From <em>our members.</em>',
   bkKick: 'Book', bkTitle: 'A trial <em>visit.</em>', bkSub: 'Send your request and we confirm on WhatsApp.',
   st1: 'Pick a day and time', st2: 'We confirm on WhatsApp', st3: 'Come and train',
   fNotesPh: 'Your goal or any injury',
   viKick: 'Address', viTitle: 'Al Matar, <em>Heliopolis.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from H2O Gym\'s Google Maps page (enhanced), videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'H2', start: 4100, money: true,
  item: { ar: 'عضو', en: 'member' },
  flow: [{ id: 'new', ar: 'مهتم', en: 'Lead' }, { id: 'trial', ar: 'زيارة تجربة', en: 'Trial visit' }, { id: 'active', ar: 'مشترك', en: 'Active' }, { id: 'renew', ar: 'قرب يجدد', en: 'Renewal due' }, { id: 'done', ar: 'جدد', en: 'Renewed' }],
  doneId: 'done', lostId: 'lost', lost: { ar: 'مجددش', en: 'Lapsed' },
  kpi: ['new', 'trial', 'renew'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'أعضاء نشطين' : 'Active members', I.filter(j => ['active', 'renew', 'done'].includes(j.status)).length]],
  sources: ['website', 'instagram', 'facebook', 'whatsapp', 'google', 'referral', 'walkin'],
  fields: [
   { k: 'plan', type: 'select', ar: 'الاشتراك', en: 'Plan', card: true, opts: [{ v: 'm1', ar: 'شهر', en: '1 month' }, { v: 'm3', ar: '3 شهور', en: '3 months' }, { v: 'm6', ar: '6 شهور', en: '6 months' }, { v: 'y1', ar: 'سنة', en: '1 year' }] },
   { k: 'goal', type: 'select', ar: 'الهدف', en: 'Goal', card: true, opts: [{ v: 'lose', ar: 'خسارة وزن', en: 'Lose weight' }, { v: 'muscle', ar: 'عضلات', en: 'Build muscle' }, { v: 'fit', ar: 'لياقة', en: 'Fitness' }, { v: 'box', ar: 'بوكسينج', en: 'Boxing' }] },
   { k: 'coach', type: 'select', ar: 'المدرب', en: 'Coach', opts: [{ v: 'c1', ar: 'مدرب 1', en: 'Coach 1' }, { v: 'c2', ar: 'مدرب 2', en: 'Coach 2' }, { v: 'c3', ar: 'مدرب بوكسينج', en: 'Boxing coach' }] },
   { k: 'days', ar: 'أيام التمرين', en: 'Training days' },
   { k: 'health', grp: 'cust', ar: 'إصابات أو ملاحظات صحية', en: 'Injuries / health notes' }
  ],
  blank: { plan: 'm1', goal: 'fit', coach: 'c1', source: 'walkin' },
  custCol: 'health',
  line: (j, h) => h.fv(j, 'plan') + ' · ' + h.fv(j, 'goal'),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الزيارة', en: 'Trial', text: `أهلًا ${j.name}، زيارتك في H2O جيم ${h.fmtD(j.date)} الساعة ${j.time || ''}. هات فوطة وشبشب للساونا!` },
   { ar: 'التجديد', en: 'Renewal', text: `أهلًا ${j.name}، اشتراكك في H2O قرب يخلص. نجددلك ونكمل؟` }
  ] : [
   { ar: 'تجربة', en: 'Trial', text: `Hello ${j.name}, your H2O Gym visit is ${h.fmtD(j.date)} at ${j.time || ''}. Bring a towel and slippers for the sauna!` },
   { ar: 'تجديد', en: 'Renewal', text: `Hello ${j.name}, your H2O membership ends soon. Shall we renew and keep going?` }
  ],
  follow: { days: 25, ar: 'تذكير التجديد', en: 'Renewal reminder', msg: (j, h) => h.lang === 'en' ? `Hello ${j.name}, your month at H2O is almost done. Ready to renew?` : `أهلًا ${j.name}، الشهر في H2O قرب يخلص. نجدد؟` },
  print: { ar: 'كارت العضو', en: 'Member card' },
  T: {
   ar: { newItem: '+ عضو جديد', v_board: 'الأعضاء', s_board: 'من أول زيارة للتجديد', v_agenda: 'الزيارات', s_agenda: 'بالساعة', v_cust: 'الأعضاء', bySvc: 'الأكثر طلبًا', d_info: 'العضو' },
   en: { newItem: '+ New member', v_board: 'Members', s_board: 'From first visit to renewal', v_agenda: 'Visits', s_agenda: 'By time', v_cust: 'Members', bySvc: 'Most popular', d_info: 'Member' }
  },
  seed: [
   { name: 'Youssef Nabil', phone: '01011223344', services: ['member'], d: 0, time: '06:00', status: 'trial', goal: 'muscle', source: 'instagram' },
   { name: 'Mariam Adel', phone: '01122334455', services: ['boxing'], d: 1, time: '19:00', status: 'new', goal: 'box', source: 'website' },
   { name: 'Omar Shawky', phone: '01233445566', services: ['member', 'pt'], d: -20, status: 'active', plan: 'm3', goal: 'lose', coach: 'c1', days: 'Sat Mon Wed', source: 'referral', total: 4500, paid: 4500 },
   { name: 'Ahmed Fekry', phone: '01544556677', services: ['member'], d: -27, status: 'renew', plan: 'm1', goal: 'fit', source: 'walkin', total: 1200, paid: 1200 },
   { name: 'Nour Hany', phone: '01066778899', services: ['hiit'], d: -10, status: 'active', plan: 'm1', goal: 'fit', coach: 'c2', source: 'facebook', total: 1200, paid: 1200 },
   { name: 'Karim Ezz', phone: '01277889900', services: ['member'], d: -2, status: 'done', plan: 'y1', goal: 'muscle', source: 'repeat', total: 9000, paid: 6000 },
   { name: 'Salma Reda', phone: '01188990011', services: ['member'], d: -40, status: 'lost', plan: 'm1', source: 'google' }
  ]
 }
};
