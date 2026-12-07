/* הנול: לוגיקה. בלי ספריות. */
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const eraById = Object.fromEntries(ERAS.map(e => [e.id, e]));
const strandById = Object.fromEntries(STRANDS.map(s => [s.id, s]));
const LV = { f: 'עובדה', i: 'פרשנות', h: 'השערה', d: 'דמיון' };
const lv = k => `<span class="lv lv-${k}"><i></i>${LV[k]}</span>`;

/* אייקוני קו, שפה אחת */
const I = {
  open: '<path d="M3 5h7a3 3 0 0 1 2 1 3 3 0 0 1 2-1h7v14h-7a2 2 0 0 0-2 1 2 2 0 0 0-2-1H3z"/><path d="M12 6v14"/>',
  loom: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/><path d="M8 3v18M16 3v18"/>',
  mech: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.3 11l7.4-3.8M8.3 13l7.4 3.8"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  future: '<path d="M12 21v-7M12 14L6 6M12 14l6-8"/><path d="M4 7l2-1 1 2M20 7l-2-1-1 2"/>',
  works: '<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 11h8M8 15h8M8 19h5"/>',
  sources: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  gov: '<path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M3 10l9-6 9 6z"/>',
  eco: '<circle cx="12" cy="12" r="8"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/>',
  sci: '<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)"/>',
  rel: '<path d="M12 3v18M7 8h10"/><circle cx="12" cy="15" r="6"/>',
  art: '<path d="M4 20l5-2 10-10-3-3L6 15z"/><path d="M14 7l3 3"/>',
  med: '<path d="M12 12v9"/><circle cx="12" cy="10" r="2"/><path d="M7.8 5.8a6 6 0 0 0 0 8.4M16.2 5.8a6 6 0 0 1 0 8.4M5 3a10 10 0 0 0 0 14M19 3a10 10 0 0 1 0 14"/>',
  prev: '<path d="M9 6l6 6-6 6"/>', next: '<path d="M15 6l-6 6 6 6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>', star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/>',
  arrow: '<path d="M12 3v18M6 15l6 6 6-6"/>'
};
const svg = (k, w = 20) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}">${I[k]}</svg>`;

const PAGES = [
  { id: 'open', name: 'פתיחה', icon: 'open', c: '#5c5c57', force: 'לרוח', desc: 'למה הנול, ואיך קוראים אותו.' },
  { id: 'loom', name: 'הנול', icon: 'loom', c: '#9A3B2E', force: 'לשכל', desc: 'שתים עשרה תקופות, שישה חוטים, הלך רוח אחד לכל תקופה.' },
  { id: 'mech', name: 'מנגנונים', icon: 'mech', c: '#2C7A70', force: 'לשכל', desc: 'שבעה דפוסים שחוזרים לאורך ההיסטוריה.' },
  { id: 'compass', name: 'מצפן', icon: 'compass', c: '#A87A1E', force: 'לשכל', desc: 'איפה את על חמשת הצירים, ולאיזו תקופה את קרובה.' },
  { id: 'future', name: 'לאן', icon: 'future', c: '#6A4C8C', force: 'לשכל', desc: 'אותות מההווה, שלושה תרחישים ל-2040, שאלות פתוחות.' },
  { id: 'works', name: 'יצירות', icon: 'works', c: '#B4584A', force: 'ליצר', desc: 'כתבה, מאמר, מסה ויצירה: שלוש מכל סוג.' },
  { id: 'sources', name: 'מקורות', icon: 'sources', c: '#8e8e88', force: 'לאמון', desc: 'על מה כל טענה נשענת.' }
];

/* מצב, נשמר במכשיר */
const store = {
  get() { try { return JSON.parse(localStorage.getItem('nol') || '{}'); } catch { return {}; } },
  set(v) { localStorage.setItem('nol', JSON.stringify({ ...store.get(), ...v })); }
};
let state = Object.assign({ era: 'print', mech: 'medium', axes: [3, 3, 3, 3, 3], star: null, tests: {}, filter: 'all', scen: null }, store.get());

function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 2200); }

/* סרגל */
function renderTabs(cur) {
  $('#tabs').innerHTML = PAGES.map(p => `<a class="tab ${p.id === cur ? 'on' : ''}" style="--c:${p.c}" href="#${p.id}" title="${p.desc}">${svg(p.icon)}<span class="tl">${p.name}</span></a>`).join('');
}

/* ניתוב */
function route() {
  const [page, arg] = (location.hash.slice(1) || 'cover').split('/');
  const p = PAGES.find(x => x.id === page);
  document.documentElement.style.setProperty('--page', p ? p.c : '#33332f');
  renderTabs(page);
  stopCover();
  closeReader();
  if (page === 'loom' && arg && eraById[arg]) state.era = arg;
  if (page === 'mech' && arg) state.mech = arg;
  ({ cover: Cover, open: Open, loom: Loom, mech: Mech, compass: Compass, future: Future, works: Works, sources: Sources }[page] || Cover)(arg);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

/* ===== כריכה ===== */
let raf = 0;
function stopCover() { cancelAnimationFrame(raf); raf = 0; }
function Cover() {
  app.innerHTML = `<section class="cover">
    <canvas id="cv"></canvas>
    <div class="cover-text">
      <div class="page-label">כריכה</div>
      <h1>הנול</h1>
      <div class="sub">השלטון הוא הלך רוח שנארג משישה חוטים</div>
      <div class="haiku">אלף קולות בכיס
כל אחד צודק לבדו
מי יאסוף את החוט?</div>
      <dl class="cover-row">
        <dt>חזון</dt><dd>להבין את הממסד השלטוני כצילום של מה שאנשים מאמינים על הסמכות.</dd>
        <dt>מטרה</dt><dd>לזהות מתי שלטון, כלכלה, מדע, דת, אמנות ותקשורת <b>מסתנכרנים</b>, ולדייק את תפיסת העולם שלי.</dd>
      </dl>
      <div class="cover-actions">
        <a class="btn primary" href="#open">${svg('open', 18)} פתיחה</a>
        <button class="btn" id="shareBtn">${svg('share', 18)} שיתוף</button>
      </div>
    </div>
    <div class="cover-caption">האמנות נבנית מהנתונים: כל חוט הוא תחום, כל עמודה היא תקופה, ובכל תקופה החוטים מתכנסים לקשר אחד, הלך הרוח שלה.</div>
  </section>`;
  $('#shareBtn').onclick = share;
  drawCover();
}
function drawCover() {
  const cv = $('#cv'); if (!cv) return;
  const ctx = cv.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = cv.clientWidth, H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
  const n = ERAS.length, left = W * 0.04, right = W * 0.96;
  const colX = i => right - (i + 0.5) * (right - left) / n; // ימין לשמאל: מהעבר לעתיד
  const t0 = performance.now();
  function frame(now) {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    // עמודות התקופות
    ERAS.forEach((e, i) => {
      ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.018)' : 'rgba(0,0,0,0)';
      const w = (right - left) / n;
      ctx.fillRect(colX(i) - w / 2, 0, w, H);
      ctx.fillStyle = '#8e8e88'; ctx.font = '300 11px Chivo'; ctx.textAlign = 'center';
      ctx.fillText(e.short, colX(i), H - 18);
    });
    // החוטים: כל תחום זורם בגובה משלו, ובכל תקופה מתכנס לקשר שגובהו נגזר מהמיקום של התקופה על המפה
    STRANDS.forEach((s, k) => {
      ctx.beginPath(); ctx.strokeStyle = s.color; ctx.lineWidth = 1.6; ctx.globalAlpha = .85;
      const base = H * (0.18 + k * 0.11);
      for (let x = right; x >= left; x -= 4) {
        const f = (right - x) / (right - left) * n - 0.5;
        const i = Math.max(0, Math.min(n - 1, Math.round(f)));
        const e = ERAS[i];
        const knotY = H * (0.82 - e.map.y * 0.64);
        const d = Math.abs(f - i); // 0 במרכז העמודה
        const pull = 0.5 * (1 + Math.cos(Math.PI * Math.min(1, d * 2))) * (0.86 + 0.14 * Math.sin(t * 0.7 + i));
        const wave = Math.sin(x * 0.006 + t * 0.5 + k) * 8;
        const y = base + wave + (knotY - base - wave) * pull;
        x === right ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    // הקשרים
    ERAS.forEach((e, i) => {
      const y = H * (0.82 - e.map.y * 0.64);
      ctx.beginPath(); ctx.arc(colX(i), y, e.future ? 7 : 5, 0, Math.PI * 2);
      ctx.fillStyle = e.future ? 'rgba(251,234,160,.9)' : '#33332f'; ctx.fill();
      if (e.future) { ctx.strokeStyle = '#33332f'; ctx.setLineDash([2, 3]); ctx.stroke(); ctx.setLineDash([]); }
    });
    if (t < 40) raf = requestAnimationFrame(frame); // תנועה שמסבירה ונעצרת
  }
  raf = requestAnimationFrame(frame);
}
function share() {
  const url = location.href;
  if (navigator.share) navigator.share({ title: 'הנול: השלטון כהלך רוח', url }).catch(() => {});
  else navigator.clipboard.writeText(url).then(() => toast('הקישור הועתק'));
}

/* ===== פתיחה ===== */
function Open() {
  app.innerHTML = `<section class="page open">
    <div class="open-head"><div class="page-label">פתיחה</div>
      <h1>צורת השלטון היא <b>תוצאה</b> של הלך רוח, לא הסיבה שלו</h1></div>
    <div class="open-main">
      <p class="thesis">מלך־אל, דמוקרטיה, קיסרות, חוקה ומדינת רווחה הם לא המצאות של מחוקקים.
      הם הצילום של מה שאנשים מאמינים באותו זמן: <b>מאיפה באה הסמכות</b>.
      האמונה הזו נארגת משישה חוטים, ו<mark>כשהחוטים מסתנכרנים, השלטון משתנה</mark>.</p>
      <div class="overview">${ERAS.map((e, i) => `<a href="#loom/${e.id}" class="${e.future ? 'future' : ''}"><span class="num">${i + 1}</span><b>${e.short}</b><span>${e.mind}</span></a>`).join('')}</div>
      <div class="pages-map">${PAGES.filter(p => p.id !== 'open').map(p => `<a class="pcard" style="--c:${p.c}" href="#${p.id}"><span class="force">${p.force}</span><h3>${svg(p.icon)}${p.name}</h3><p>${p.desc}</p></a>`).join('')}</div>
    </div>
    <aside class="open-side">
      <div class="panel"><h3>איך קוראים את הנול</h3>
        <p class="tiny" style="margin:0">כל <b>עמודה</b> היא תקופה, מהעבר בימין אל העתיד בשמאל. כל <b>שורה</b> היא חוט. בתחתית: <b>הלך הרוח</b>, הקשר שבו החוטים נפגשים.</p>
        <div class="strand-legend">${STRANDS.map(s => `<span style="--c:${s.color}"><i></i>${s.name}</span>`).join('')}</div>
      </div>
      <div class="panel"><h3>ארבע רמות ידע</h3>
        <ul class="legend-list">
          <li>${lv('f')}<span>ידע היסטורי מוסכם, שאפשר לבדוק.</span></li>
          <li>${lv('i')}<span>קריאה של העובדות. אפשר לחלוק עליה.</span></li>
          <li>${lv('h')}<span>טענה שעוד לא הוכרעה.</span></li>
          <li>${lv('d')}<span>יצירה, מסומנת, שנשענת על ידע.</span></li>
        </ul>
      </div>
      <div class="panel"><h3>חיבור לתחום רחוק: האריגה</h3>
        <p class="tiny" style="margin:0">באריגה, חוטי השתי נמתחים לאורך, וחוט הערב עובר ביניהם ויוצר בד. כאן התחומים הם השתי, והזמן הוא הערב. <b>הבד שנוצר הוא הלך הרוח.</b> אם חוט אחד נמשך חזק מדי, כל הבד מתעוות.</p>
      </div>
    </aside>
  </section>`;
}

/* ===== הנול ===== */
function Loom() {
  const durations = ERAS.slice(0, -1).map(e => e.y1 - e.y0);
  const first = durations[0], last = durations[durations.length - 1];
  const maxLog = Math.log10(first);
  app.innerHTML = `<section class="page loom">
    <div class="loom-head">
      <div><div class="page-label">הנול</div>
        <h1>כל הלך רוח חי פחות מקודמו: מ-<span class="num">${first.toLocaleString('he')}</span> שנה ל-<span class="num">${last}</span></h1>
        <div class="caveat">החלוקה לתקופות היא הערכה של העורך. הגבולות בפועל רכים, והתקופות חופפות בין תרבויות.</div></div>
      <div><div class="spark" id="spark">${durations.map((d, i) => `<div data-era="${ERAS[i].id}" class="${ERAS[i].id === state.era ? 'on' : ''}" style="height:${Math.max(6, Math.log10(d) / maxLog * 100)}%" title="${ERAS[i].short}: ${d} שנים"></div>`).join('')}</div>
        <div class="spark-cap"><span>משך כל תקופה, בסקאלה לוגריתמית</span><span class="num">${first} ← ${last}</span></div></div>
    </div>
    <div class="weave" id="weave"></div>
    <div class="mobile-eras" id="mEras"></div>
    <aside class="detail" id="detail"></aside>
  </section>`;
  buildWeave();
  $('#spark').onclick = e => { const id = e.target.dataset.era; if (id) selectEra(id); };
  renderDetail();
}
function buildWeave() {
  const w = $('#weave');
  let h = `<div></div>` + ERAS.map((e, i) => `<div class="whead" data-era="${e.id}" style="grid-column:${i + 2};grid-row:1"><b>${e.short}</b><small>${e.years.replace(' לפנה"ס', '').replace(' ואילך', '+')}</small></div>`).join('');
  STRANDS.forEach((s, r) => {
    h += `<div class="wrow" style="--c:${s.color};grid-row:${r + 2}">${svg(s.id)}${s.name}</div>`;
    ERAS.forEach((e, i) => { h += `<div class="wcell" data-era="${e.id}" data-s="${s.id}" style="grid-column:${i + 2};grid-row:${r + 2}"><span>${e.keys[s.id]}</span></div>`; });
  });
  h += `<div class="wrow" style="grid-row:8;--c:#33332f"><svg viewBox="0 0 24 24"><path d="M12 4v8M6 8l6 6 6-6"/><circle cx="12" cy="18" r="2.5"/></svg>הלך רוח</div>`;
  h += ERAS.map((e, i) => `<div class="wmind ${e.future ? 'future' : ''}" data-era="${e.id}" style="grid-column:${i + 2};grid-row:8">${e.mind}</div>`).join('');
  h += `<svg class="threads" id="threads"></svg>`;
  w.innerHTML = h;
  w.onclick = ev => { const c = ev.target.closest('[data-era]'); if (c) selectEra(c.dataset.era); };
  $('#mEras').innerHTML = ERAS.map(e => `<button data-era="${e.id}">${e.short}</button>`).join('');
  $('#mEras').onclick = ev => { const b = ev.target.closest('button'); if (b) selectEra(b.dataset.era); };
  markCol(); requestAnimationFrame(drawThreads);
}
function markCol() {
  document.querySelectorAll('[data-era]').forEach(el => el.classList.toggle('col-on', el.dataset.era === state.era && !el.closest('.spark')));
  document.querySelectorAll('#spark div').forEach(el => el.classList.toggle('on', el.dataset.era === state.era));
  document.querySelectorAll('#mEras button').forEach(el => el.classList.toggle('on', el.dataset.era === state.era));
}
function drawThreads() {
  const w = $('#weave'), sv = $('#threads'); if (!w || !sv) return;
  const R = w.getBoundingClientRect();
  sv.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`);
  const center = el => { const r = el.getBoundingClientRect(); return [r.left - R.left + r.width / 2, r.top - R.top + r.height / 2]; };
  let out = '';
  STRANDS.forEach(s => {
    const pts = ERAS.map(e => center(w.querySelector(`.wcell[data-era="${e.id}"][data-s="${s.id}"]`)));
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const mx = (x0 + x1) / 2; d += ` C${mx},${y0 + 7} ${mx},${y1 - 7} ${x1},${y1}`; }
    out += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="1.3" opacity=".55"/>`;
  });
  // ההתכנסות: מכל חוט בתקופה הנבחרת אל קשר הלך הרוח
  const m = w.querySelector(`.wmind[data-era="${state.era}"]`);
  if (m) {
    const r = m.getBoundingClientRect(); const mx = r.left - R.left + r.width / 2, my = r.top - R.top + 4;
    STRANDS.forEach((s, k) => {
      const [x, y] = center(w.querySelector(`.wcell[data-era="${state.era}"][data-s="${s.id}"]`));
      const off = (k - 2.5) * 5;
      out += `<path class="conv" d="M${x + off},${y} C${x + off * 3},${(y + my) / 2} ${mx},${my - 30} ${mx},${my}" fill="none" stroke="${s.color}" stroke-width="2" stroke-dasharray="600" stroke-dashoffset="600"><animate attributeName="stroke-dashoffset" from="600" to="0" dur=".9s" begin="${k * 0.07}s" fill="freeze"/></path>`;
    });
    out += `<circle cx="${mx}" cy="${my}" r="4" fill="#33332f"/>`;
  }
  sv.innerHTML = out;
}
window.addEventListener('resize', () => { drawThreads(); if ($('#cv')) { stopCover(); drawCover(); } if ($('#map')) drawMap(); });
function selectEra(id) {
  state.era = id; store.set({ era: id });
  history.replaceState(null, '', '#loom/' + id);
  markCol(); drawThreads(); renderDetail();
}
function renderDetail() {
  const e = eraById[state.era]; const i = ERAS.indexOf(e);
  const prev = ERAS[i - 1], next = ERAS[i + 1];
  const mechs = MECHANISMS.filter(m => m.chain.some(c => c[0] === e.id));
  $('#detail').innerHTML = `
    <div class="detail-top"><span class="yrs">${e.years}</span><h2>${e.mind}</h2>
      <div class="authority">מקור הסמכות: <b>${e.authority}</b></div></div>
    <div class="detail-body scroll">
      <p class="sync" style="margin:0"><mark>${e.sync}</mark> ${lv('i')}</p>
      <div class="story"><h4>${e.story.title} ${lv(e.story.level)}</h4><div class="quote" style="font-size:var(--t1)">${e.story.text}</div></div>
      <ul class="slist">${STRANDS.map(s => `<li style="--c:${s.color}"><div><div class="sh"><span>${s.name}</span>${lv(e.strands[s.id][0])}</div>${e.strands[s.id][1]}</div></li>`).join('')}</ul>
      ${e.note ? `<p class="tiny muted" style="margin:0">${e.note}</p>` : ''}
      ${mechs.length ? `<div class="tiny">מנגנונים שעוברים כאן: ${mechs.map(m => `<a href="#mech/${m.id}">${m.title}</a>`).join(' · ')}</div>` : ''}
    </div>
    <div class="detail-nav">
      <button class="btn" ${prev ? `data-go="${prev.id}"` : 'disabled style="opacity:.4"'}>${svg('prev', 16)} ${prev ? prev.short : ''}</button>
      <span class="tiny muted num">${i + 1} / ${ERAS.length}</span>
      <button class="btn" ${next ? `data-go="${next.id}"` : 'disabled style="opacity:.4"'}>${next ? next.short : ''} ${svg('next', 16)}</button>
    </div>`;
  $('#detail').querySelectorAll('[data-go]').forEach(b => b.onclick = () => selectEra(b.dataset.go));
}
document.addEventListener('keydown', ev => {
  if (!location.hash.startsWith('#loom')) return;
  const i = ERAS.findIndex(e => e.id === state.era);
  if (ev.key === 'ArrowLeft' && ERAS[i + 1]) selectEra(ERAS[i + 1].id);
  if (ev.key === 'ArrowRight' && ERAS[i - 1]) selectEra(ERAS[i - 1].id);
});

/* ===== מנגנונים ===== */
function Mech() {
  const m = MECHANISMS.find(x => x.id === state.mech) || MECHANISMS[0];
  const linked = new Set(MECHANISMS.flatMap(x => x.chain.map(c => c[0])));
  app.innerHTML = `<section class="page mech">
    <div class="mech-head"><div class="page-label">מנגנונים</div>
      <h1><span class="num">${MECHANISMS.length}</span> דפוסים חוזרים עוברים ב-<span class="num">${linked.size}</span> מתוך <span class="num">${ERAS.length}</span> התקופות</h1></div>
    <div class="mech-list scroll">${MECHANISMS.map(x => `<button class="mitem ${x.id === m.id ? 'on' : ''}" data-m="${x.id}"><b>${x.title}${lv(x.level)}</b><small>${x.line}</small></button>`).join('')}</div>
    <div class="mech-stage">
      <div><h2>${m.title}</h2><p class="mech-line" style="margin:6px 0 0"><mark>${m.line}</mark></p></div>
      <div class="chain">${m.chain.map((c, k) => `<div class="link ${c[2] === '?' ? 'q' : ''}" data-era="${c[0]}" style="animation-delay:${k * 0.12}s"><span class="era">${eraById[c[0]].short}</span><div class="cause">${c[1]}</div><div class="arr"><svg viewBox="0 0 18 26"><path d="M9 2v20M3 16l6 6 6-6"/></svg></div><div class="effect">${c[2]}</div></div>`).join('')}</div>
      <div class="mech-foot"><p>${m.body}</p><p class="tiny muted">${m.source}</p></div>
      <div class="era-strip">${ERAS.map(e => { const hit = m.chain.some(c => c[0] === e.id); return `<a href="#loom/${e.id}" class="${hit ? 'hit' : ''}" title="${e.mind}"><i></i><span>${e.short}</span></a>`; }).join('')}</div>
      <div class="tiny muted">הפס: באילו תקופות המנגנון פועל. לחיצה פותחת את התקופה בנול.</div>
    </div>
  </section>`;
  app.querySelector('.mech-list').onclick = ev => { const b = ev.target.closest('[data-m]'); if (b) { state.mech = b.dataset.m; store.set({ mech: state.mech }); history.replaceState(null, '', '#mech/' + state.mech); Mech(); } };
  app.querySelector('.chain').onclick = ev => { const l = ev.target.closest('[data-era]'); if (l) location.hash = 'loom/' + l.dataset.era; };
}

/* ===== מצפן ===== */
const TEST_DIR = [1, 1, 1, 1, -1]; // "כן" מצביע על הקצה הגבוה, חוץ מהאחרונה
function nearest() {
  const a = state.axes;
  const ranked = ERAS.map(e => ({ e, d: Math.sqrt(e.axes.reduce((s, v, k) => s + (v - a[k]) ** 2 * (state.star === k ? 2 : 1), 0)) })).sort((x, y) => x.d - y.d);
  return ranked;
}
function userMap() { const a = state.axes; return { x: ((a[0] - 1) / 4) * 0.6 + ((5 - a[4]) / 4) * 0.4, y: ((a[2] - 1) / 4) * 0.7 + ((a[3] - 1) / 4) * 0.3 }; }
function Compass() {
  app.innerHTML = `<section class="page compass">
    <div class="compass-head"><div><div class="page-label">מצפן</div><h1>לא תווית, אלא מיקום על כל ציר</h1></div>
      <div class="tiny muted">סמני 1 עד 5 לכל ציר, וכוכב לציר שהכי קשה לך לוותר עליו. הציונים של התקופות הם הערכה של העורך. הבחירות נשמרות במכשיר הזה.</div></div>
    <div class="controls scroll" id="controls"></div>
    <div class="result">
      <div class="map-wrap"><svg id="map"></svg></div>
      <div class="result-side scroll" id="verdict"></div>
    </div>
  </section>`;
  renderControls(); drawMap(); renderVerdict();
}
function renderControls() {
  $('#controls').innerHTML = AXES.map((ax, k) => `<div class="axis"><div class="axis-top"><b>${ax.name}</b><span><span class="val">${state.axes[k]}</span><button class="star ${state.star === k ? 'on' : ''}" data-star="${k}" title="הציר שהכי קשה לי לוותר עליו">${svg('star', 16)}</button></span></div>
    <div class="dots">${[1, 2, 3, 4, 5].map(v => `<button class="${state.axes[k] === v ? 'on' : ''}" data-ax="${k}" data-v="${v}">${v}</button>`).join('')}</div>
    <div class="axis-ends"><span>${ax.lo}</span><span>${ax.hi}</span></div></div>`).join('') +
    `<div class="panel" style="padding:12px"><h3>שאלות מבחן מהמציאות</h3><div class="tests">${TESTS.map((t, i) => {
      const ans = state.tests[i]; const k = AXES.findIndex(a => a.id === t.axis);
      let clash = '';
      if (ans) { const implied = (ans === 'y') === (TEST_DIR[i] > 0) ? 5 : 1; if (Math.abs(implied - state.axes[k]) >= 3) clash = `<span class="why">התשובה הזו לא מתיישבת עם ${state.axes[k]} בציר "${AXES[k].name}". זה המקום שבו כדאי לחשוב.</span>`; }
      return `<div class="test ${clash ? 'clash' : ''}"><span>${t.q}</span><span class="yn"><button class="${ans === 'y' ? 'on' : ''}" data-t="${i}" data-a="y">${i === 4 ? 'מהירה' : 'כן'}</button><button class="${ans === 'n' ? 'on' : ''}" data-t="${i}" data-a="n">${i === 4 ? 'כולם' : 'לא'}</button></span>${clash}</div>`;
    }).join('')}</div></div>`;
  $('#controls').onclick = ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.ax) state.axes[+b.dataset.ax] = +b.dataset.v;
    if (b.dataset.star) state.star = state.star === +b.dataset.star ? null : +b.dataset.star;
    if (b.dataset.t) state.tests[b.dataset.t] = state.tests[b.dataset.t] === b.dataset.a ? undefined : b.dataset.a;
    store.set({ axes: state.axes, star: state.star, tests: state.tests });
    renderControls(); drawMap(); renderVerdict();
  };
}
function mapFrame(sv) {
  const R = sv.getBoundingClientRect(); const W = R.width, H = R.height;
  sv.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const pad = { l: 46, r: 46, t: 34, b: 40 };
  // ימין = ריכוז, שמאל = פיזור (RTL: קריאה מימין)
  const X = x => W - pad.r - x * (W - pad.l - pad.r), Y = y => H - pad.b - y * (H - pad.t - pad.b);
  let g = `<rect x="${pad.l}" y="${pad.t}" width="${W - pad.l - pad.r}" height="${H - pad.t - pad.b}" fill="none" stroke="#dcdcd6"/>
    <line x1="${X(.5)}" y1="${pad.t}" x2="${X(.5)}" y2="${H - pad.b}" stroke="#eeeeea"/><line x1="${pad.l}" y1="${Y(.5)}" x2="${W - pad.r}" y2="${Y(.5)}" stroke="#eeeeea"/>
    <text x="${W - pad.r}" y="${H - 14}" text-anchor="start" font-size="11" fill="#5c5c57" direction="rtl">ריכוז: אחד מחליט</text>
    <text x="${pad.l}" y="${H - 14}" text-anchor="end" font-size="11" fill="#5c5c57" direction="rtl">פיזור: רבים מחליטים</text>
    <text x="${W - pad.r - 6}" y="${pad.t + 16}" text-anchor="start" font-size="11" fill="#5c5c57" direction="rtl">↑ סמכות מבפנים: תבונה ופרט</text>
    <text x="${W - pad.r - 6}" y="${H - pad.b - 8}" text-anchor="start" font-size="11" fill="#5c5c57" direction="rtl">↓ סמכות מבחוץ: אל ומסורת</text>`;
  return { W, H, X, Y, g };
}
function trajectory(X, Y, labels = true) {
  let g = '';
  const pts = ERAS.map(e => [X(e.map.x), Y(e.map.y)]);
  let d = `M${pts[0]}`; for (let i = 1; i < pts.length; i++) d += ` L${pts[i]}`;
  g += `<path d="${d}" fill="none" stroke="#8e8e88" stroke-width="1.2" stroke-dasharray="6000" stroke-dashoffset="6000"><animate attributeName="stroke-dashoffset" from="6000" to="0" dur="2.4s" fill="freeze"/></path>`;
  ERAS.forEach((e, i) => {
    const [x, y] = pts[i];
    g += `<g class="pt"><circle cx="${x}" cy="${y}" r="${e.future ? 6 : 4}" fill="${e.future ? '#fbeaa0' : '#33332f'}" stroke="#33332f" ${e.future ? 'stroke-dasharray="2 2"' : ''}/>${labels ? `<text x="${x + 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#2E2E2B" font-family="IBM Plex Sans Hebrew" direction="rtl">${i + 1} ${e.short}</text>` : `<text x="${x}" y="${y - 8}" text-anchor="middle" font-size="10" fill="#8e8e88" font-family="Chivo">${i + 1}</text>`}</g>`;
  });
  return g;
}
function drawMap() {
  const sv = $('#map'); if (!sv) return;
  const { X, Y, g } = mapFrame(sv);
  const u = userMap(); const near = nearest()[0].e;
  let out = g + trajectory(X, Y);
  out += `<line x1="${X(u.x)}" y1="${Y(u.y)}" x2="${X(near.map.x)}" y2="${Y(near.map.y)}" stroke="#A87A1E" stroke-width="1.2" stroke-dasharray="3 3"/>`;
  out += `<circle cx="${X(u.x)}" cy="${Y(u.y)}" r="13" fill="rgba(168,122,30,.15)"/><circle cx="${X(u.x)}" cy="${Y(u.y)}" r="6" fill="#A87A1E"/><text x="${X(u.x)}" y="${Y(u.y) - 18}" text-anchor="middle" font-size="12" font-weight="600" fill="#A87A1E" font-family="IBM Plex Sans Hebrew">את כאן</text>`;
  out += `<text x="${X(0.5)}" y="22" text-anchor="middle" font-size="12" fill="#5c5c57" font-family="IBM Plex Sans Hebrew">הקו: המסלול של הלך הרוח לאורך 5,000 שנה (הערכה)</text>`;
  sv.innerHTML = out;
}
function radar(a, b) {
  const S = 220, c = S / 2, r = 78, n = 5;
  const pt = (k, v) => { const ang = -Math.PI / 2 + k * 2 * Math.PI / n; const rr = r * v / 5; return [c + rr * Math.cos(ang), c + rr * Math.sin(ang)]; };
  let g = '';
  [1, 2, 3, 4, 5].forEach(v => g += `<polygon points="${AXES.map((_, k) => pt(k, v)).join(' ')}" fill="none" stroke="#eeeeea"/>`);
  AXES.forEach((ax, k) => { const [x, y] = pt(k, 6.1); g += `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" fill="#5c5c57" font-family="IBM Plex Sans Hebrew" ${state.star === k ? 'font-weight="600"' : ''}>${ax.name}</text>`; });
  g += `<polygon points="${b.map((v, k) => pt(k, v)).join(' ')}" fill="rgba(51,51,47,.08)" stroke="#33332f" stroke-dasharray="3 2"/>`;
  g += `<polygon points="${a.map((v, k) => pt(k, v)).join(' ')}" fill="rgba(168,122,30,.2)" stroke="#A87A1E" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 ${S} ${S}">${g}</svg>`;
}
function renderVerdict() {
  const ranked = nearest(); const n = ranked[0].e, far = ranked[ranked.length - 1].e;
  const spread = Math.max(...state.axes) - Math.min(...state.axes);
  $('#verdict').innerHTML = `<div class="verdict"><div class="tiny muted">הלך הרוח הקרוב אלייך</div><h2>${n.short}: ${n.mind}</h2>
    <p class="tiny" style="margin:6px 0 0">מקור הסמכות שם: <b>${n.authority}</b>. <a href="#loom/${n.id}">לתקופה בנול</a></p></div>
    <div class="radar">${radar(state.axes, n.axes)}</div>
    <div class="tiny"><span style="color:#A87A1E">■</span> את &nbsp; <span>▫</span> ${n.short} (הערכה)</div>
    <div class="panel" style="padding:12px"><h3>מה זה אומר</h3>
      <p class="tiny" style="margin:0">הכי רחוקה ממך: <b>${far.short}</b> ("${far.mind}").
      ${spread >= 3 ? 'הפער בין הצירים שלך גדול: <b>אין לך תווית אחת</b>, וזה בסדר. רוב האנשים מורכבים מכמה תקופות.' : 'הצירים שלך קרובים זה לזה: יש לך <b>הלך רוח עקבי</b>. כדאי לבדוק מה מערער אותו.'}
      ${state.star !== null ? `הציר שסימנת, <b>${AXES[state.star].name}</b>, הוא כנראה הזהות הפוליטית שלך יותר מכל תווית.` : 'סמני כוכב לציר שהכי קשה לך לוותר עליו.'}</p></div>`;
}

/* ===== לאן ===== */
function Future() {
  const recent = ERAS.slice(-5, -1).map(e => e.y1 - e.y0); const avg = Math.round(recent.reduce((a, b) => a + b, 0) / recent.length);
  app.innerHTML = `<section class="page future">
    <div class="future-head"><div class="page-label">לאן</div>
      <h1>ארבעת הסיבובים האחרונים נמשכו בממוצע <span class="num">${avg}</span> שנה. הסיבוב הנוכחי כבר בעיצומו</h1>
      <div class="tiny muted">חישוב מתוך החלוקה לתקופות בנול, שהיא הערכה. ההמשך הוא ${LV.h}, לא תחזית.</div></div>
    <aside class="signals scroll"><div class="panel"><h3>אותות מההווה</h3><ul>${SIGNALS.map(s => `<li>${lv(s[0])}<span>${s[1]}</span></li>`).join('')}</ul></div>
      <div class="panel"><h3>מה המנגנונים צופים</h3><p class="tiny" style="margin:0">אם <a href="#mech/medium">המדיום קודם לשלטון</a>, הבינה המלאכותית היא מהפכת תקשורת, ותזיז את הסמכות בתוך דור. ההבדל: <mark>המדיום הזה לא רק מעביר קול, הוא מנסח אותו</mark>. ${lv('h')}</p></div>
      <div class="panel"><h3>שאלות פתוחות</h3><div class="oq">${OPEN_QUESTIONS.map(q => `<p>${q}</p>`).join('')}</div></div></aside>
    <div class="fork">
      <div class="scen">${SCENARIOS.map(s => `<div class="scard ${state.scen === s.id ? 'on' : ''}" data-s="${s.id}"><span class="wins">מה מנצח: ${s.wins}</span><h3>${s.name}</h3><p class="tiny" style="margin:0">${s.text}</p><div class="echo">${s.echoLine}</div>${lv('d')}</div>`).join('')}</div>
      <div class="fork-map"><svg id="fork"></svg></div>
    </div>
  </section>`;
  app.querySelector('.scen').onclick = ev => { const c = ev.target.closest('[data-s]'); if (c) { state.scen = state.scen === c.dataset.s ? null : c.dataset.s; store.set({ scen: state.scen }); Future(); } };
  drawFork();
}
function drawFork() {
  const sv = $('#fork'); if (!sv) return;
  const { X, Y, g } = mapFrame(sv);
  let out = g + trajectory(X, Y, false);
  const last = ERAS[ERAS.length - 1];
  const now = [X(last.map.x), Y(last.map.y)];
  out += `<text x="${now[0]}" y="${now[1] + 22}" text-anchor="middle" font-size="12" font-family="IBM Plex Sans Hebrew" fill="#2E2E2B">היום</text>`;
  SCENARIOS.forEach((s, k) => {
    const p = [X(s.map.x), Y(s.map.y)], on = state.scen === s.id, dim = state.scen && !on;
    const e = eraById[s.echo];
    out += `<path d="M${now} Q${(now[0] + p[0]) / 2},${Math.min(now[1], p[1]) - 40} ${p}" fill="none" stroke="#6A4C8C" stroke-width="${on ? 2.4 : 1.4}" stroke-dasharray="5 4" opacity="${dim ? .25 : 1}"/>`;
    out += `<line x1="${p[0]}" y1="${p[1]}" x2="${X(e.map.x)}" y2="${Y(e.map.y)}" stroke="#6A4C8C" stroke-width=".8" opacity="${on ? .8 : 0}" stroke-dasharray="1 3"/>`;
    out += `<rect x="${p[0] - 6}" y="${p[1] - 6}" width="12" height="12" fill="${on ? '#6A4C8C' : '#fff'}" stroke="#6A4C8C" opacity="${dim ? .3 : 1}"/><text x="${p[0]}" y="${p[1] - 12}" text-anchor="middle" font-size="12" font-weight="500" fill="#6A4C8C" font-family="IBM Plex Sans Hebrew" opacity="${dim ? .3 : 1}">2040: ${s.name}</text>`;
  });
  out += `<text x="${X(0.5)}" y="22" text-anchor="middle" font-size="12" fill="#5c5c57" font-family="IBM Plex Sans Hebrew">המסלול של הלך הרוח, והפיצול מהיום ל-2040 (דמיון מבוסס)</text>`;
  sv.innerHTML = out;
}

/* ===== יצירות ===== */
function Works(arg) {
  const types = Object.fromEntries(OUTPUT_TYPES.map(t => [t.id, t]));
  const list = OUTPUTS.map((o, i) => ({ ...o, i })).filter(o => state.filter === 'all' || o.type === state.filter);
  app.innerHTML = `<section class="page works scroll">
    <div class="works-head"><div><div class="page-label">יצירות</div><h1>ארבעה מנגנוני חשיבה על אותו ידע</h1></div>
      <div class="filters"><button class="btn ${state.filter === 'all' ? 'on' : ''}" data-f="all">הכול <span class="num">${OUTPUTS.length}</span></button>${OUTPUT_TYPES.map(t => `<button class="btn ${state.filter === t.id ? 'on' : ''}" data-f="${t.id}" style="--c:${t.color}" title="${t.mech}"><i></i>${t.name}</button>`).join('')}</div></div>
    <div class="tiny muted">${OUTPUT_TYPES.map(t => `<b>${t.name}</b>: ${t.mech}`).join(' · ')}</div>
    <div class="wgrid">${list.map(o => `<button class="wcard" data-w="${o.i}" style="--c:${types[o.type].color}"><span class="type"><span>${types[o.type].name}</span>${lv(o.level)}</span><h3>${o.title}</h3><p>${o.lead}</p><p class="ex">${o.body[0]}</p><span class="era">${eraById[o.era].short}, ${eraById[o.era].years}</span></button>`).join('')}</div>
  </section>`;
  app.querySelector('.filters').onclick = ev => { const b = ev.target.closest('[data-f]'); if (b) { state.filter = b.dataset.f; store.set({ filter: state.filter }); Works(); } };
  app.querySelector('.wgrid').onclick = ev => { const c = ev.target.closest('[data-w]'); if (c) openReader(+c.dataset.w); };
  if (arg !== undefined && OUTPUTS[+arg]) openReader(+arg);
}
function openReader(i) {
  const o = OUTPUTS[i]; const t = OUTPUT_TYPES.find(x => x.id === o.type); const e = eraById[o.era];
  const related = OUTPUTS.map((x, k) => ({ ...x, k })).filter(x => x.k !== i && (x.era === o.era || x.type !== o.type)).slice(0, 3);
  closeReader();
  const d = document.createElement('div'); d.className = 'reader'; d.id = 'reader';
  d.innerHTML = `<article class="sheet" style="--c:${t.color}">
    <button class="icon-btn close" title="סגירה">${svg('close', 18)}</button>
    <div class="page-label" style="--page:${t.color}">${t.name} · ${t.mech}</div>
    <h2>${o.title}</h2><p class="lead" style="margin:0">${o.lead}</p>
    <div>${lv(o.level)}</div>
    <div class="body">${o.body.map(p => `<p>${p}</p>`).join('')}</div>
    ${o.quote ? `<div><div class="quote">"${o.quote}"</div><div class="quote-by">${o.quoteBy}</div></div>` : ''}
    ${o.certainty ? `<div class="meter"><span>מד ודאות</span><span class="track"><i style="width:${o.certainty * 100}%"></i></span><span class="num">${Math.round(o.certainty * 100)}%</span></div>` : ''}
    ${o.mark ? `<p class="tiny muted" style="margin:0">${o.mark}</p>` : ''}
    <div class="foot"><a class="btn" href="#loom/${e.id}">${svg('loom', 16)} ${e.short} בנול</a>${related.map(r => `<button class="btn" data-w="${r.k}">${OUTPUT_TYPES.find(x => x.id === r.type).name}: ${r.title}</button>`).join('')}</div>
  </article>`;
  document.body.appendChild(d);
  d.onclick = ev => { if (ev.target === d || ev.target.closest('.close')) closeReader(); const b = ev.target.closest('[data-w]'); if (b) openReader(+b.dataset.w); };
}
function closeReader() { const r = $('#reader'); if (r) r.remove(); }
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') closeReader(); });

/* ===== מקורות ===== */
function Sources() {
  app.innerHTML = `<section class="page sources">
    <div class="sources-head"><div class="page-label">מקורות</div><h1>כל טענה מסומנת לפי רמת הידע שלה</h1></div>
    <ol class="src scroll">${SOURCES.map((s, i) => `<li><span class="num">${i + 1}</span><span>${s[0]}<small>${s[1]}</small></span></li>`).join('')}</ol>
    <aside class="open-side">
      <div class="panel"><h3>מה בדקתי ומה לא</h3>
        <p class="tiny" style="margin:0"><b>עובדות היסטוריות</b> (שנים, אירועים, ספרים) הן ידע כללי מוסכם, ולא נבדקו כאן מול מקור נפרד.
        <b>נתוני הסקר והבחירות</b> לקוחים מהמסמך המקורי, כפי שהוא מצטט אותם.
        <b>ציוני הצירים והמיקום על המפה</b> הם הערכה של העורך, לצורך השוואה, ולא מדידה.</p></div>
      <div class="panel"><h3>ארבע רמות ידע</h3><ul class="legend-list">
        <li>${lv('f')}<span>ידע מוסכם, ניתן לבדיקה.</span></li><li>${lv('i')}<span>קריאה של העובדות.</span></li>
        <li>${lv('h')}<span>טענה פתוחה.</span></li><li>${lv('d')}<span>יצירה מסומנת.</span></li></ul></div>
    </aside>
  </section>`;
}

/* ===== תפריט הלוגו ===== */
$('#logoBtn').onclick = ev => { ev.stopPropagation(); $('#menu').hidden = !$('#menu').hidden; };
document.addEventListener('click', () => $('#menu').hidden = true);
$('#menu').onclick = ev => {
  const a = ev.target.dataset.act; if (!a) return;
  if (a === 'cover') location.hash = 'cover';
  if (a === 'share') navigator.clipboard.writeText(location.href).then(() => toast('הקישור לדף הועתק'));
  if (a === 'print') window.print();
  if (a === 'reset') { state.axes = [3, 3, 3, 3, 3]; state.star = null; state.tests = {}; store.set({ axes: state.axes, star: null, tests: {} }); toast('המצפן אופס'); if (location.hash.startsWith('#compass')) Compass(); }
  if (a === 'legend') {
    const d = $('#legend');
    d.innerHTML = `<h2>מקרא</h2><div class="strand-legend" style="margin-bottom:14px">${STRANDS.map(s => `<span style="--c:${s.color}"><i></i>${s.name}: ${s.q}</span>`).join('')}</div>
      <ul class="legend-list">${['f', 'i', 'h', 'd'].map(k => `<li>${lv(k)}<span>${{ f: 'ידע מוסכם', i: 'קריאה של העובדות', h: 'טענה פתוחה', d: 'יצירה מסומנת' }[k]}</span></li>`).join('')}</ul>
      <p class="tiny muted">מרקר צהוב: התובנה של הדף. נקודה מקווקווה: העתיד, שעוד לא הוכרע.</p>
      <form method="dialog"><button class="btn primary">סגירה</button></form>`;
    d.showModal();
  }
};

route();
