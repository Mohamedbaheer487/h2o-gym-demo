/* H2O Gym - plan your week. Pick a goal, how many days and when you train; each day of the week fills with a real session card
   (their own zone photos: weights, machines, studio; boxing and recovery clips), ending with sauna & jacuzzi. Then book a free visit. */
window.FEATURE = (() => {
 const Z = {
  weights: { img: 'media/g0.jpg', ar: 'حديد حر', en: 'Free weights' },
  machines: { img: 'media/g5.jpg', ar: 'أجهزة', en: 'Machines' },
  studio: { img: 'media/g8.jpg', ar: 'الاستوديو', en: 'Studio' },
  cardio: { img: 'media/v/tread.jpg', ar: 'كارديو', en: 'Cardio' },
  boxing: { img: 'media/v/bag.jpg', ar: 'بوكسينج', en: 'Boxing' }
 };
 const G = {
  lose: { ar: 'خسارة وزن', en: 'Lose weight', p: [['cardio', 'HIIT'], ['machines', 'Full body'], ['cardio', 'Cardio + core'], ['boxing', 'Boxing'], ['machines', 'Circuit']] },
  muscle: { ar: 'عضلات', en: 'Build muscle', p: [['weights', 'Chest & triceps'], ['weights', 'Back & biceps'], ['weights', 'Legs'], ['machines', 'Shoulders'], ['weights', 'Upper body']] },
  fit: { ar: 'لياقة', en: 'Fitness', p: [['machines', 'Full body'], ['cardio', 'Cardio'], ['studio', 'Mobility & core'], ['weights', 'Strength'], ['boxing', 'Boxing']] },
  box: { ar: 'بوكسينج', en: 'Boxing', p: [['boxing', 'Technique'], ['weights', 'Strength'], ['boxing', 'Bag work'], ['cardio', 'Conditioning'], ['boxing', 'Sparring drills']] }
 };
 const PAT = { 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5] };
 const T = [{ id: 'am', t: '06:00', ar: 'الصبح بدري', en: 'Early morning' }, { id: 'mid', t: '13:00', ar: 'الضهر', en: 'Midday' }, { id: 'pm', t: '19:00', ar: 'بالليل', en: 'Evening' }];
 const st = { goal: 'fit', n: 4, time: 'am' };
 const L = {
  ar: { kick: 'خطط أسبوعك', title: 'أسبوعك في H2O، <em>جاهز.</em>', sub: 'اختار هدفك وعدد الأيام ووقتك، وشوف أسبوعك كامل. كل يوم بيخلص بساونا أو جاكوزي، ضمن الاشتراك.', goal: 'هدفك', days: 'أيام في الأسبوع', time: 'وقت التمرين', rest: 'راحة', after: '+ ساونا / جاكوزي', name: 'الاسم', phone: 'واتساب', book: 'احجز زيارة مجانية', need: 'اكتب اسمك ورقمك', ok: 'اتحجزت! رقم الحجز', wa: 'تأكيد على واتساب', dn: ['السبت', 'الحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة'], note: 'خطة مبدئية، والمدرب يظبطها معاك في أول زيارة.' },
  en: { kick: 'Plan your week', title: 'Your week at H2O, <em>ready.</em>', sub: 'Pick your goal, how many days and when you train, and see the whole week. Every session ends with sauna or jacuzzi, included.', goal: 'Your goal', days: 'Days a week', time: 'When you train', rest: 'Rest', after: '+ sauna / jacuzzi', name: 'Name', phone: 'WhatsApp', book: 'Book a free visit', need: 'Add your name and number', ok: 'Booked! Ref.', wa: 'Confirm on WhatsApp', dn: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'], note: 'A starting plan; your coach fine-tunes it on your first visit.' }
 };
 const plan = () => { const g = G[st.goal], on = PAT[st.n]; let k = 0; return L.en.dn.map((_, i) => on.includes(i) ? g.p[k++ % g.p.length] : null); };
 function draw(ctx) {
  const l = L[ctx.lang], t = T.find(x => x.id === st.time), p = plan();
  ctx.$('#wkG').innerHTML = p.map((s, i) => s ? `<div class="wk-d"><img src="${Z[s[0]].img}" alt=""><div><small>${l.dn[i]} · <span dir="ltr">${t.t}</span></small><b>${s[1]}</b><span>${ctx.nm(Z[s[0]])}</span><em>${l.after}</em></div></div>` : `<div class="wk-d rest"><div><small>${l.dn[i]}</small><b>${l.rest}</b></div></div>`).join('');
  ctx.$$('[data-g]').forEach(b => b.classList.toggle('on', b.dataset.g === st.goal));
  ctx.$$('[data-n]').forEach(b => b.classList.toggle('on', +b.dataset.n === st.n));
  ctx.$$('[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === st.time));
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat wk-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="wk"><div class="wk-ctl"><div><p class="wk-l">${l.goal}</p><div class="wk-seg">${Object.keys(G).map(k => `<button type="button" data-g="${k}">${ctx.nm(G[k])}</button>`).join('')}</div></div>
    <div><p class="wk-l">${l.days}</p><div class="wk-seg">${[3, 4, 5].map(n => `<button type="button" data-n="${n}">${n}</button>`).join('')}</div></div>
    <div><p class="wk-l">${l.time}</p><div class="wk-seg">${T.map(x => `<button type="button" data-t="${x.id}">${ctx.nm(x)}</button>`).join('')}</div></div></div>
   <div class="wk-grid" id="wkG"></div><p class="mut wk-note">${l.note}</p>
   <div class="wk-book"><label><span>${l.name}</span><input id="wkN" autocomplete="name"></label><label><span>${l.phone}</span><input id="wkP" dir="ltr" inputmode="tel"></label><button type="button" class="btn pri" id="wkB">${l.book}</button></div>
   <p class="err" id="wkE" hidden>${l.need}</p><div class="wk-ok" id="wkO" hidden></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   ctx.$$('[data-g]').forEach(b => b.onclick = () => { st.goal = b.dataset.g; draw(ctx); });
   ctx.$$('[data-n]').forEach(b => b.onclick = () => { st.n = +b.dataset.n; draw(ctx); });
   ctx.$$('[data-t]').forEach(b => b.onclick = () => { st.time = b.dataset.t; draw(ctx); });
   $('#wkB').onclick = () => {
    const l = L[ctx.lang], n = $('#wkN').value.trim(), ph = $('#wkP').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#wkE').hidden = false; return; }
    $('#wkE').hidden = true;
    const t = T.find(x => x.id === st.time), days = plan().map((s, i) => s ? L.en.dn[i] : '').filter(Boolean).join(' ');
    const it = ctx.DB.add({ name: n, phone: ph, services: [st.goal === 'box' ? 'boxing' : 'member'], date: ctx.DB.off(1), time: t.t, goal: st.goal, days, status: 'new', source: 'website', notes: `Week plan: ${st.n} days (${days}), ${t.en}` });
    $('#wkO').hidden = false; $('#wkO').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`H2O Gym free visit ${it.id}: goal ${G[st.goal].en}, ${st.n} days a week (${days}), ${t.en}. ${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
