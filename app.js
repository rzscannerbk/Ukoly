/* Úkoly – úkoly, povinnosti a nápady. Data jsou v localStorage tohoto zařízení. */
(function () {
  'use strict';

  const KEY = 'ukoly.v1';
  const APP_VERSION = '2.1.0';
  const LIST_COLORS = ['#2F5BEA', '#0E7C66', '#7A4BD1', '#C2410C', '#B42318', '#0369A1', '#4D7C0F', '#9D174D'];
  const REPEATS = [
    ['', 'Neopakovat'], ['1d', 'Každý den'], ['1w', 'Každý týden'], ['2w', 'Každé 2 týdny'],
    ['1m', 'Měsíčně'], ['3m', 'Každé 3 měsíce'], ['6m', 'Každých 6 měsíců'], ['1y', 'Ročně'], ['2y', 'Každé 2 roky']
  ];
  const TYPES = { ukol: 'Úkol', povinnost: 'Povinnost', napad: 'Nápad', zabava: 'Zábava' };
  const NOVY = { ukol: 'Nový úkol', povinnost: 'Nová povinnost', napad: 'Nový nápad', zabava: 'Nová zábava' };
  const KINDS = { serial: 'Seriál', film: 'Film', koncert: 'Koncert', akce: 'Akce' };
  const MES_K = ['LED', 'ÚNO', 'BŘE', 'DUB', 'KVĚ', 'ČVN', 'ČVC', 'SRP', 'ZÁŘ', 'ŘÍJ', 'LIS', 'PRO'];
  const TMDB_KEY = 'ecfdddd566c0588070a56c76eba2c49a';
  const TMDB = 'https://api.themoviedb.org/3';
  const TMDB_IMG = 'https://image.tmdb.org/t/p/';
  const DNY = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];
  const DNY_K = ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'];
  const MESICE_1 = ['Leden', 'Únor', 'Březen', 'Duben', 'Květen', 'Červen', 'Červenec', 'Srpen', 'Září', 'Říjen', 'Listopad', 'Prosinec'];
  const MESICE = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];

  const IC = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    idea: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
    type: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12h8"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
    rep: '<svg class="mini" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
    pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M14 6l4 4"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2.5"/></svg>',
    tv: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>',
    film: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
    music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.6.6-5 4.5 1.5 6.6L12 16.8 6 20l1.5-6.6-5-4.5 6.6-.6z"/></svg>',
    qr: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M14 21h3M21 18v3h-3"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    image: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    task: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 12l2 2 4-4"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/></svg>'
  };

  const TYPE_IC = { ukol: IC.task, povinnost: IC.repeat, napad: IC.idea, zabava: IC.ticket };
  const KIND_IC = { serial: IC.tv, film: IC.film, koncert: IC.music, akce: IC.star };
  const isEvent = i => i.type === 'zabava' && (i.kind === 'koncert' || i.kind === 'akce');

  /* ---------- Data ---------- */
  let db = load();

  function defaults() {
    return {
      items: [],
      lists: [
        { id: 'domacnost', name: 'Domácnost', color: LIST_COLORS[0] },
        { id: 'auto', name: 'Auto', color: LIST_COLORS[1] },
        { id: 'prace', name: 'Práce', color: LIST_COLORS[2] }
      ],
      settings: { theme: 'auto', ahead: 7 }
    };
  }
  /* Více štítků: starý jeden „tag“ → pole „tags“ */
  function migrate(items) {
    items.forEach(i => {
      if (!Array.isArray(i.tags)) i.tags = i.tag ? [i.tag] : [];
      delete i.tag;
    });
    return items;
  }
  const tagsOf = i => Array.isArray(i.tags) ? i.tags : (i.tag ? [i.tag] : []);
  // velké první písmeno, ale „iPad“ nechat
  const cap = x => !x ? x : (/^\p{Ll}\p{Lu}/u.test(x) ? x : x[0].toUpperCase() + x.slice(1));
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const d = JSON.parse(raw);
        const def = defaults();
        return {
          items: migrate(Array.isArray(d.items) ? d.items : []),
          lists: Array.isArray(d.lists) ? d.lists : def.lists,
          settings: Object.assign(def.settings, d.settings || {})
        };
      }
    } catch (e) { console.warn('Načtení dat selhalo', e); }
    return defaults();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); }
    catch (e) { toast('Uložení se nepovedlo – plné úložiště?'); }
    updateBadge();
  }
  function badgeCount() {
    const td = today(), mode = db.settings.badge || 'both';
    if (mode === 'off') return 0;
    return db.items.filter(i => !i.done && (i.type === 'ukol' || i.type === 'povinnost') && i.due && (mode === 'late' ? i.due < td : i.due <= td)).length;
  }
  function updateBadge() {
    try {
      if (!('setAppBadge' in navigator)) return;
      const n = badgeCount();
      (n ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(() => {});
    } catch (e) { /* nepodporováno */ }
  }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const byId = id => db.items.find(i => i.id === id);
  const listById = id => db.lists.find(l => l.id === id);

  function newItem(p) {
    return Object.assign({
      id: uid(), type: 'ukol', title: '', note: '', list: '', due: '', time: '', repeat: '',
      tags: [], steps: [], done: false, doneAt: null, created: Date.now(), updated: Date.now()
    }, p);
  }

  /* ---------- Datumy ---------- */
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function toDate(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
  const today = () => iso(new Date());
  function addDays(s, n) { const d = toDate(s); d.setDate(d.getDate() + n); return iso(d); }
  function diffDays(a, b) { return Math.round((toDate(b) - toDate(a)) / 86400000); }
  function addRepeat(s, code) {
    const n = parseInt(code, 10), u = code.slice(-1);
    if (u === 'd') return addDays(s, n);
    if (u === 'w') return addDays(s, n * 7);
    const d = toDate(s), day = d.getDate();
    const months = u === 'm' ? n : n * 12;
    const t = new Date(d.getFullYear(), d.getMonth() + months, 1);
    const last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
    t.setDate(Math.min(day, last));
    return iso(t);
  }
  const pl = (n, one, few, many) => n === 1 ? one : (n >= 2 && n <= 4 ? few : many);
  function fmtLong(s) { const d = toDate(s); const t = DNY[d.getDay()] + ' ' + d.getDate() + '. ' + MESICE[d.getMonth()]; return t[0].toUpperCase() + t.slice(1); }
  function fmtShort(s) { const d = toDate(s); return DNY_K[d.getDay()] + ' ' + d.getDate() + '. ' + (d.getMonth() + 1) + '.'; }
  function dueLabel(s) {
    const n = diffDays(today(), s);
    if (n === 0) return 'dnes';
    if (n === 1) return 'zítra';
    if (n === -1) return 'včera';
    if (n > 1 && n < 7) return DNY[toDate(s).getDay()];
    return fmtShort(s);
  }
  function relDays(n) {
    if (n < 0) { const a = -n; return a === 1 ? 'včera' : 'před ' + a + ' dny'; }
    if (n === 0) return 'dnes';
    if (n === 1) return 'zítra';
    if (n < 14) return 'za ' + n + ' ' + pl(n, 'den', 'dny', 'dní');
    const w = Math.round(n / 7);
    if (w < 9) return 'za ' + w + ' ' + pl(w, 'týden', 'týdny', 'týdnů');
    const m = Math.round(n / 30);
    return 'za ' + m + ' ' + pl(m, 'měsíc', 'měsíce', 'měsíců');
  }
  const repeatLabel = c => (REPEATS.find(r => r[0] === c) || ['', ''])[1];
  function daysLabel(days) {
    const order = [1, 2, 3, 4, 5, 6, 0];
    const ds = order.filter(d => days.includes(d)).map(d => DNY_K[d]);
    if (ds.length === 7) return 'každý den';
    if (ds.length === 5 && !days.includes(0) && !days.includes(6)) return 'v pracovní dny';
    return ds.length <= 2 ? ds.join(' a ') : ds.slice(0, -1).join(', ') + ' a ' + ds[ds.length - 1];
  }
  function repeatText(it) {
    if (!it.repeat) return '';
    if (it.repeat === '1w' && it.repeatDays && it.repeatDays.length) return daysLabel(it.repeatDays);
    return repeatLabel(it.repeat).replace(/^Každý týden$/, 'každý týden').replace(/^Každý den$/, 'každý den').toLowerCase();
  }
  /* Další termín opakované položky */
  function nextDue(it) {
    const base = it.repeatFrom === 'done' ? today() : (it.due || today());
    if (it.repeat === '1w' && it.repeatDays && it.repeatDays.length) {
      for (let k = 1; k <= 7; k++) { const d = addDays(base, k); if (it.repeatDays.includes(toDate(d).getDay())) return d; }
    }
    let n = addRepeat(base, it.repeat);
    if (it.repeatFrom !== 'done') { let g = 0; while (n <= today() && it.repeat && g++ < 500) n = addRepeat(n, it.repeat); }
    return n;
  }
  const timeOf = ts => { const d = new Date(ts); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const isoOf = ts => iso(new Date(ts));

  /* ---------- Pomocné ---------- */
  const $ = s => document.querySelector(s);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  let toastTimer;
  function toast(msg, undo, label) {
    const t = $('#toast');
    t.innerHTML = '<span>' + esc(msg) + '</span>' + (undo ? '<button type="button">' + esc(label || 'Zpět') + '</button>' : '');
    if (undo) t.querySelector('button').onclick = () => { undo(); t.classList.remove('show'); };
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), undo ? 5000 : 2500);
  }
  function snapshot() { const s = JSON.stringify(db.items); return () => { db.items = JSON.parse(s); save(); render(); }; }

  function ordCmp(a, b) {
    const ao = typeof a.order === 'number', bo = typeof b.order === 'number';
    if (ao && bo) return a.order - b.order;
    if (ao) return -1;
    if (bo) return 1;
    return 0;
  }
  // nápady: důležité, pak ruční pořadí, pak nejnovější
  function sortIdeas(a, b) { return (!!b.important - !!a.important) || ordCmp(a, b) || b.created - a.created; }
  function sortOpen(a, b) {
    return (!!b.important - !!a.important) || ordCmp(a, b) || (a.due || '9999').localeCompare(b.due || '9999') || (a.time || '99').localeCompare(b.time || '99') || a.created - b.created;
  }

  /* ---------- Akce ---------- */
  function toggleDone(id) {
    const it = byId(id); if (!it) return;
    const undo = snapshot();
    if (it.done) {
      it.done = false; it.doneAt = null; it.updated = Date.now();
      save(); render(); return;
    }
    if (it.repeat && it.due) {
      const copy = newItem(Object.assign({}, it, { id: uid(), repeat: '', done: true, doneAt: Date.now(), series: it.id, steps: it.steps.map(s => Object.assign({}, s)) }));
      db.items.push(copy);
      it.due = nextDue(it);
      it.steps.forEach(s => { s.done = false; });
      it.updated = Date.now();
      save(); render();
      toast('Hotovo. Další termín: ' + fmtShort(it.due), undo);
      return;
    }
    it.done = true; it.doneAt = Date.now(); it.updated = Date.now();
    save(); render();
    toast('Hotovo', undo);
  }

  function postpone(id) {
    const it = byId(id); if (!it) return;
    const undo = snapshot();
    const base = it.due && it.due > today() ? it.due : today();
    it.due = addDays(base, 1); it.updated = Date.now();
    save(); render();
    toast('Odloženo na ' + dueLabel(it.due), undo);
  }

  function deleteItem(id, stay) {
    const it = byId(id); if (!it) return;
    const undo = snapshot();
    db.items = db.items.filter(i => i.id !== id);
    save();
    if (stay) render(); else goBack();
    toast('Smazáno', undo);
  }
  const removeItem = id => deleteItem(id, false);

  /* Nový seznam z výběru „+ Nový seznam…“ */
  function promptNewList() {
    const n = (prompt('Název nového seznamu') || '').trim();
    if (!n) return '';
    const ex = db.lists.find(l => l.name.toLowerCase() === n.toLowerCase());
    if (ex) return ex.id;
    const l = { id: uid(), name: n, color: LIST_COLORS[db.lists.length % LIST_COLORS.length] };
    db.lists.push(l); save();
    return l.id;
  }
  const NEW_LIST_OPT = '<option value="__new">+ Nový seznam…</option>';

  /* ---------- Odkazy v poznámkách ---------- */
  function linkInfo(raw) {
    let u;
    try { u = new URL(raw); } catch (e) { return { href: raw, name: raw, host: '' }; }
    // přesměrování z reklam a vyhledávání → skutečný cíl
    const redirect = u.searchParams.get('adurl') || (/google\./.test(u.hostname) && u.pathname === '/url' ? (u.searchParams.get('q') || u.searchParams.get('url')) : '');
    if (redirect && /^https?:/i.test(redirect)) { const r = linkInfo(redirect); r.href = raw; return r; }
    const host = u.hostname.replace(/^www\./, '');
    let best = '';
    u.pathname.split('/').forEach(seg => {
      let t = seg; try { t = decodeURIComponent(seg); } catch (e) { /* nic */ }
      t = t.replace(/\.(html?|php|aspx?)$/i, '');
      const words = t.split(/[-_+\s]+/).filter(w => w && !/^[a-z]?\d[\w]*$/i.test(w) && !/^\d+$/.test(w));
      const cand = words.join(' ');
      if (words.length >= 2 && /[a-zá-ž]/i.test(cand) && cand.length > best.length) best = cand;
    });
    if (!best) {
      const q = u.searchParams.get('q') || u.searchParams.get('query') || u.searchParams.get('search') || u.searchParams.get('k');
      if (q && q.length > 2) best = q;
    }
    if (best.length > 60) best = best.slice(0, 57).replace(/\s+\S*$/, '') + '…';
    const name = best ? best[0].toUpperCase() + best.slice(1) : host;
    return { href: raw, name, host };
  }
  function linkify(text) {
    const re = /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>"]+)/g;
    let out = '', last = 0, m;
    while ((m = re.exec(text))) {
      out += esc(text.slice(last, m.index));
      let url = m[2] || m[3], trail = '';
      if (!m[2]) { const t = url.match(/[.,;:!?)]+$/); if (t) { trail = t[0]; url = url.slice(0, -trail.length); } }
      const info = linkInfo(url);
      const name = m[1] || info.name;
      out += '<a class="lnk" href="' + esc(info.href) + '" target="_blank" rel="noopener noreferrer">' + IC.link + '<span><b>' + esc(name) + '</b>' + (info.host && name !== info.host ? '<small>' + esc(info.host) + '</small>' : '') + '</span></a>' + esc(trail);
      last = m.index + m[0].length;
    }
    return out + esc(text.slice(last));
  }

  /* ---------- Router ---------- */
  let dnesFilter = 'vse';
  let ideaTag = '';
  let doneLimit = 30;
  let searchQ = '';
  let noteEditing = false;
  let tlFilter = 'vse', tlSegHidden = false;
  let tlLimit = 50;
  let calMonth = '';
  let calSel = '';
  let lastListHash = '#/dnes';

  function route() {
    const h = location.hash || '#/dnes';
    const [, name, arg] = h.split('/');
    return { name: name || 'dnes', arg: arg ? decodeURIComponent(arg) : '' };
  }
  function goBack() {
    if (history.length > 1 && route().name === 'detail') history.back();
    else location.hash = lastListHash;
  }

  function render() {
    const r = route();
    const view = $('#view');
    const tabFor = { dnes: 'dnes', povinnosti: 'dnes', hotovo: 'dnes', hledat: 'dnes', timeline: 'timeline', kalendar: '', stitek: '', seznam: '', napady: 'napady', zabava: 'zabava', vice: '' };
    document.querySelectorAll('.tab').forEach(t => {
      const on = t.dataset.tab === tabFor[r.name];
      t.classList.toggle('on', on);
      if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
    const isDetail = r.name === 'detail';
    document.body.classList.toggle('hide-tabbar', isDetail);
    view.classList.toggle('no-tabbar', isDetail);
    if (!isDetail) { lastListHash = (r.name === 'stitek' || r.name === 'seznam') ? location.hash : '#/' + r.name; noteEditing = false; }
    const fn = { zabava: vZabava, stitek: vStitek, seznam: vSeznam, dnes: vDnes, timeline: vTimeline, kalendar: vKalendar, napady: vNapady, vice: vVice, povinnosti: vPovinnosti, hotovo: vHotovo, detail: vDetail, hledat: vHledat }[r.name] || vDnes;
    const keepScroll = view.dataset.route === location.hash;
    const y = window.scrollY;
    if (!keepScroll) tlSegHidden = false;
    let out = fn(r.arg), foot = '';
    const fi = out.indexOf('<!--foot-->');
    if (fi >= 0) { foot = '<div class="footbar">' + out.slice(fi + 11) + '</div>'; out = out.slice(0, fi); }
    const ti = out.indexOf('<!--/top-->');
    if (ti >= 0) out = '<div class="topbar">' + out.slice(0, ti) + '</div>' + out.slice(ti + 11);
    view.innerHTML = out + foot;
    view.classList.toggle('no-top', ti < 0);
    view.classList.toggle('has-foot', !!foot);
    view.dataset.route = location.hash;
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    if (r.name === 'detail') { autosize(); hydrateFiles(); }
    if (r.name === 'hledat') { const s = $('#q'); if (s && document.activeElement !== s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); } }
  }

  /* ---------- Řádek ---------- */
  function rowHTML(it, opt) {
    opt = opt || {};
    const td = today();
    const meta = [];
    let badge = '';
    let red = false;
    if (opt.created) meta.push(timeOf(it.created));
    if (it.important && !it.done) meta.push('<b class="imp-t">Důležité</b>');
    let extra = '';
    if (it.type === 'zabava') {
      const z = zMeta(it); meta.push(...z.meta); badge = z.badge; extra = z.extra;
    } else if (it.type === 'napad') {
      /* štítek je v čipu */
    } else if (it.done) {
      meta.push('hotovo ' + (isoOf(it.doneAt) === td ? 'dnes ' + timeOf(it.doneAt) : fmtShort(isoOf(it.doneAt))));
    } else if (it.type === 'povinnost') {
      if (it.repeat) meta.push(IC.rep + repeatText(it));
      if (it.due) {
        meta.push(fmtShort(it.due));
        const n = diffDays(td, it.due);
        badge = '<span class="badge ' + (n < 0 ? 'red' : n <= db.settings.ahead && n <= 7 ? 'warn' : '') + '">' + relDays(n) + '</span>';
      }
    } else {
      if (it.due) {
        const n = diffDays(td, it.due);
        if (n < 0) { red = true; meta.push('Zpožděno · ' + dueLabel(it.due)); }
        else if (!(opt.hideToday && n === 0)) meta.push(dueLabel(it.due));
      }
      if (it.time) meta.push((it.due === td && opt.hideToday ? 'do ' : '') + it.time);
      if (it.repeat) meta.push(IC.rep + repeatText(it));
    }
    if (it.steps && it.steps.length && it.type !== 'napad') meta.push(it.steps.filter(s => s.done).length + '/' + it.steps.length + ' kroků');
    const lead = it.type === 'zabava' ? zLead(it) : '<span class="tico ' + it.type + (it.done ? ' done' : '') + '" title="' + TYPES[it.type] + '">' + TYPE_IC[it.type] + '<span class="sr">' + TYPES[it.type] + '</span>' +
      (it.important && !it.done ? '<i class="imp-dot" aria-label="Důležité">!</i>' : '') + '</span>';
    return '<div class="sw" data-id="' + it.id + '">' +
      '<div class="sw-bg sw-r" aria-hidden="true">' + IC.check + (it.done ? 'Vrátit' : it.type === 'zabava' ? (isEvent(it) ? 'Byl jsem tam' : 'Zhlédnuto') : 'Splněno') + '</div>' +
      '<div class="sw-bg sw-l" aria-hidden="true">Smazat' + IC.trash + '</div>' +
      '<div class="row' + (it.done ? ' done' : '') + (it.important && !it.done ? ' imp' : '') + '">' + lead +
      '<div class="row-body"><button type="button" class="row-main" data-act="open" data-id="' + it.id + '"><span class="row-title">' + esc(it.title) + '</span>' +
      (meta.length ? '<span class="row-meta' + (red ? ' red' : '') + '">' + meta.join(' · ') + '</span>' : '') + '</button>' + metaChips(it, opt) + '</div>' + extra + badge + '</div></div>';
  }
  /* Klikací štítek a seznam s ikonou */
  function metaChips(it, opt) {
    opt = opt || {};
    const r = route();
    const l = it.list && listById(it.list);
    let h = '';
    tagsOf(it).forEach(t => { if (!(r.name === 'stitek' && r.arg === t)) h += '<a class="mchip" href="#/stitek/' + encodeURIComponent(t) + '">' + IC.tag + '<span>' + esc(t) + '</span></a>'; });
    if (l && !(r.name === 'seznam' && r.arg === l.id)) h += '<a class="mchip" href="#/seznam/' + encodeURIComponent(l.id) + '">' + IC.list + '<span>' + esc(l.name) + '</span><i style="background:' + esc(l.color) + '"></i></a>';
    return h ? '<span class="mchips' + (opt.inline ? ' inline' : '') + '">' + h + '</span>' : '';
  }
  function cardHTML(title, items, opt) {
    opt = opt || {};
    return '<section class="card' + (opt.alert ? ' alert' : '') + (opt.sortable ? ' sortable' : '') + '"><h2 class="card-title' + (opt.red ? ' red' : '') + '"><span>' + title + '</span>' + (opt.right || '') + '</h2>' +
      (items.length ? items.map(i => rowHTML(i, opt)).join('') : '<div class="empty">' + (opt.empty || 'Nic tu není.') + '</div>') + '</section>';
  }
  function headHTML(sub, title, right) {
    return '<header class="head"><div class="head-top"><span class="head-sub">' + sub + '</span>' + (right || '') + '</div><h1>' + title + '</h1></header>';
  }
  const searchBtn = '<a class="icon-btn" href="#/hledat" aria-label="Hledat">' + IC.search + '</a>';
  const headBtns = '<div style="display:flex;gap:0"><a class="icon-btn" href="#/kalendar" aria-label="Měsíční kalendář">' + IC.cal + '</a>' + searchBtn + '<a class="icon-btn" href="#/vice" aria-label="Nastavení">' + IC.gear + '</a></div>';

  /* ---------- Dnes ---------- */
  function vDnes() {
    const td = today();
    const ahead = addDays(td, db.settings.ahead);
    const doneToday = i => i.done && i.doneAt && isoOf(i.doneAt) === td;
    const ukolyOpen = db.items.filter(i => i.type === 'ukol' && !i.done && (!i.due || i.due <= td)).sort(sortOpen);
    const ukolyDone = db.items.filter(i => i.type === 'ukol' && doneToday(i)).sort((a, b) => a.doneAt - b.doneAt);
    const povOpen = db.items.filter(i => i.type === 'povinnost' && !i.done && i.due && i.due <= ahead).sort(sortOpen);
    const povDone = db.items.filter(i => i.type === 'povinnost' && doneToday(i));
    const ideas = db.items.filter(i => i.type === 'napad' && !i.done).sort(sortIdeas).slice(0, 3);

    const doneN = ukolyDone.length + povDone.length;
    const total = doneN + ukolyOpen.filter(i => i.due && i.due <= td).length + povOpen.filter(i => i.due <= td).length;
    const pct = total ? Math.round(doneN / total * 100) : 0;
    const prog = total
      ? '<a class="progress" href="#/hotovo"><span class="bar"><span style="width:' + pct + '%"></span></span><span>' + doneN + ' z ' + total + ' hotovo ›</span></a>'
      : '<a class="progress" href="#/hotovo"><span>' + (doneN ? doneN + ' hotovo ›' : 'Na dnešek nic s termínem · historie ›') + '</span></a>';

    let html = '<header class="head"><div class="head-top"><span class="head-sub">' + fmtLong(td) + '</span>' + headBtns + '</div><h1>Dnes</h1>' + prog + '</header>';
    html += '<nav class="chips" aria-label="Filtr">' +
      '<button type="button" class="chip' + (dnesFilter === 'vse' ? ' on' : '') + '" data-act="filter" data-v="vse">Vše</button>' +
      '<button type="button" class="chip' + (dnesFilter === 'ukoly' ? ' on' : '') + '" data-act="filter" data-v="ukoly">Úkoly</button>' +
      '<a class="chip" href="#/povinnosti">Povinnosti</a><a class="chip" href="#/napady">Nápady</a><a class="chip fun" href="#/zabava">Zábava</a></nav><!--/top-->';
    html += '<div class="stack">';
    html += cardHTML('Úkoly', ukolyOpen.concat(ukolyDone), { hideToday: true, sortable: true, empty: 'Na dnešek žádné úkoly. Přidej je tlačítkem +.' });
    if (dnesFilter === 'vse') {
      if (povOpen.length || povDone.length) html += cardHTML('Povinnosti', povOpen.concat(povDone), { sortable: true, right: '<a href="#/povinnosti" style="text-decoration:none;text-transform:none;letter-spacing:0">Vše ›</a>' });
      const evs = db.items.filter(i => isEvent(i) && !i.done && i.due && i.due >= td && i.due <= addDays(td, 2)).sort((a, b) => (a.due + a.time).localeCompare(b.due + b.time));
      if (evs.length) html += cardHTML('Zábava', evs, { right: '<a href="#/zabava" style="text-decoration:none;text-transform:none;letter-spacing:0">Vše ›</a>' });
      if (ideas.length) html += cardHTML('Nápady', ideas, { sortable: true, right: '<a href="#/napady" style="text-decoration:none;text-transform:none;letter-spacing:0">Vše ›</a>' });
    }
    html += '</div>';
    return html;
  }

  /* ---------- Povinnosti ---------- */
  function vPovinnosti() {
    const td = today();
    const all = db.items.filter(i => i.type === 'povinnost' && !i.done).sort(sortOpen);
    const over = all.filter(i => i.due && i.due < td);
    const week = all.filter(i => i.due && i.due >= td && i.due <= addDays(td, 7));
    const later = all.filter(i => i.due && i.due > addDays(td, 7));
    const nodate = all.filter(i => !i.due);
    const sub = all.length + ' ' + pl(all.length, 'aktivní', 'aktivní', 'aktivních') + (over.length ? ' · <span style="color:var(--danger);font-weight:600">' + over.length + ' po termínu</span>' : '');
    let html = '<header class="head"><div class="head-top"><span class="head-sub">Opakující se a s termínem</span>' + searchBtn + '</div><h1>Povinnosti</h1><span class="head-sub" style="margin-top:4px">' + sub + '</span></header>';
    html += '<nav class="chips" aria-label="Filtr"><a class="chip" href="#/dnes" data-act="filter" data-v="vse">Vše</a><a class="chip" href="#/dnes" data-act="filter" data-v="ukoly">Úkoly</a><span class="chip on" aria-current="page">Povinnosti</span><a class="chip" href="#/napady">Nápady</a></nav><!--/top-->';
    if (!all.length) return html + emptyBig('Zatím žádné povinnosti', 'Platby, STK, pojištění, odečty… Přidej je tlačítkem + a nastav opakování.');
    html += '<div class="stack">';
    if (over.length) html += cardHTML('Po termínu', over, { red: true, alert: true, sortable: true });
    if (week.length) html += cardHTML('Tento týden', week, { sortable: true });
    if (later.length) html += cardHTML('Později', later, { sortable: true });
    if (nodate.length) html += cardHTML('Bez termínu', nodate, { sortable: true });
    return html + '</div>';
  }

  /* ---------- Timeline: vše zadané, nejnovější nahoře ---------- */
  function vTimeline() {
    const all = db.items.filter(i => !i.series).sort((a, b) => b.created - a.created);
    const st = db.settings.tlState || 'open';
    const byState = st === 'open' ? all.filter(i => !i.done) : st === 'done' ? all.filter(i => i.done) : all;
    const list = tlFilter === 'vse' ? byState : byState.filter(i => i.type === tlFilter);
    const sub = st === 'open' ? list.length + ' ' + pl(list.length, 'nedokončená', 'nedokončené', 'nedokončených')
      : st === 'done' ? list.length + ' ' + pl(list.length, 'hotová', 'hotové', 'hotových')
      : list.length + ' ' + pl(list.length, 'položka', 'položky', 'položek');
    let html = headHTML(sub + (st === 'vse' ? ' · nejnovější nahoře' : ''), 'Timeline', headBtns);
    html += '<div class="tl-seg' + (tlSegHidden ? ' hide' : '') + '" role="tablist" aria-label="Stav">' + [['open', 'Nedokončené'], ['vse', 'Vše'], ['done', 'Hotové']].map(x =>
      '<button type="button" role="tab" aria-selected="' + (st === x[0]) + '" class="' + (st === x[0] ? 'on' : '') + '" data-act="tlst" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
    const f = [['vse', 'Vše'], ['ukol', 'Úkoly'], ['povinnost', 'Povinnosti'], ['napad', 'Nápady'], ['zabava', 'Zábava']];
    html += '<nav class="chips" aria-label="Filtr">' + f.map(x => '<button type="button" class="chip' + (tlFilter === x[0] ? ' on' : '') + '" data-act="tlf" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</nav><!--/top-->';
    if (!list.length) return html + (all.length && st === 'open' ? emptyBig('Všechno hotovo', 'Nic nedokončeného tu není. Hotové věci najdeš pod „Hotové“.')
      : all.length ? emptyBig('Nic tu není', 'V tomhle výběru zatím nic nemáš.') : emptyBig('Zatím nic', 'Všechno, co přidáš tlačítkem +, se tu seřadí od nejnovějšího.'));
    const td = today();
    const groups = {};
    list.slice(0, tlLimit).forEach(i => { const d = isoOf(i.created); (groups[d] = groups[d] || []).push(i); });
    html += '<div class="stack timeline">';
    Object.keys(groups).forEach(d => {
      const n = diffDays(d, td);
      const title = n === 0 ? 'Dnes' : n === 1 ? 'Včera' : fmtLong(d);
      html += '<section class="card"><h2 class="card-title"><span>' + title + '</span><span>' + groups[d].length + '</span></h2>' + groups[d].map(i => rowHTML(i, { created: true })).join('') + '</section>';
    });
    if (list.length > tlLimit) html += '<div class="center"><button type="button" class="link-btn" data-act="tlmore">Zobrazit starší</button></div>';
    return html + '</div>';
  }


  /* ================= ZÁBAVA: seriály, filmy, koncerty, akce ================= */
  let zFilter = 'vse';
  const provLoading = {};
  function posterHTML(path, size) {
    return path ? '<img class="poster" src="' + TMDB_IMG + size + esc(path) + '" alt="" loading="lazy">' : '<span class="poster none">' + IC.film + '</span>';
  }
  async function tmdbSearch(q, kind) {
    const type = kind === 'film' ? 'movie' : 'tv';
    const r = await fetch(TMDB + '/search/' + type + '?api_key=' + TMDB_KEY + '&language=cs-CZ&include_adult=false&query=' + encodeURIComponent(q));
    if (!r.ok) throw new Error('TMDB ' + r.status);
    const j = await r.json();
    return (j.results || []).slice(0, 8).map(x => ({
      id: x.id, type, title: x.title || x.name || '', orig: x.original_title || x.original_name || '',
      year: (x.release_date || x.first_air_date || '').slice(0, 4), poster: x.poster_path || '', overview: x.overview || ''
    }));
  }
  /* Kde se dívat – streamovací služby (víc najednou, uloženo jako „A, B“) */
  const SLUZBY = ['Netflix', 'HBO Max', 'Disney+', 'Apple TV+', 'Prime Video', 'SkyShowtime', 'Oneplay', 'Voyo', 'iVysílání ČT', 'Kino', 'TV'];
  const PROV_MAP = { 'Disney Plus': 'Disney+', 'Apple TV Plus': 'Apple TV+', 'Apple TV': 'Apple TV+', 'Amazon Prime Video': 'Prime Video', 'Amazon Video': 'Prime Video', 'Max': 'HBO Max', 'HBO Max Amazon Channel': 'HBO Max', 'Netflix basic with Ads': 'Netflix', 'Netflix Standard with Ads': 'Netflix', 'SkyShowtime Amazon Channel': 'SkyShowtime' };
  function normProvs(list) {
    const out = [];
    (list || []).forEach(x => {
      let n = String(x).replace(/\s+(Amazon|Apple TV|Roku Premium)\s+Channel$/i, '').replace(/\s+with Ads$/i, '').trim();
      n = PROV_MAP[n] || n;
      if (!out.includes(n)) out.push(n);
    });
    return out;
  }
  const whereList = v => (v || '').split(',').map(x => x.trim()).filter(Boolean);
  function allWheres() {
    const used = [];
    db.items.forEach(i => whereList(i.where).forEach(w => { if (!used.some(u => normTxt(u) === normTxt(w))) used.push(w); }));
    return SLUZBY.concat(used.filter(u => !SLUZBY.some(x => normTxt(x) === normTxt(u))));
  }
  function addWhere(cur, raw) {
    const list = whereList(cur);
    raw.split(',').forEach(v => {
      v = v.trim(); if (!v) return;
      const canon = allWheres().find(x => normTxt(x) === normTxt(v)) || cap(v);
      if (!list.some(x => normTxt(x) === normTxt(canon))) list.push(canon);
    });
    return list.join(', ');
  }
  // napsaný text → hotová služba (začátek názvu stačí: „voy“ → Voyo)
  function pickWhere(v, prov) {
    const n = normTxt(v.trim()); if (!n) return '';
    const pool = normProvs(prov).concat(allWheres());
    return pool.find(x => normTxt(x) === n) || pool.find(x => normTxt(x).startsWith(n)) || v.trim();
  }
  const delWhere = (cur, v) => whereList(cur).filter(x => x !== v).join(', ');
  function whereBoxHTML(cur, inputId, delAttr) {
    const list = whereList(cur);
    return '<div class="tagchips">' + list.map(w => '<span class="tchip svc">' + esc(w) +
      '<button type="button" ' + delAttr + ' data-v="' + esc(w) + '" aria-label="Odebrat ' + esc(w) + '">' + IC.x + '</button></span>').join('') +
      '<label class="sr" for="' + inputId + '">Přidat službu</label><input id="' + inputId + '" class="tag-input" placeholder="' + (list.length ? '+ další služba' : '+ přidat službu') + '" enterkeyhint="enter" autocomplete="off"></div>';
  }
  function whereSuggest(q, attr, cur, prov) {
    const have = whereList(cur).map(normTxt), nq = normTxt((q || '').trim());
    const ok = x => !have.includes(normTxt(x)) && (!nq || normTxt(x).includes(nq));
    const pv = normProvs(prov).filter(ok);
    const rest = allWheres().filter(x => ok(x) && !pv.some(p => normTxt(p) === normTxt(x))).slice(0, nq ? 8 : 11);
    const btn = (x, on) => '<button type="button" class="chip sm' + (on ? ' svc-on' : '') + '" ' + attr + ' data-v="' + esc(x) + '">' + esc(x) + '</button>';
    let h = '';
    if (pv.length) h += '<span class="sug-lbl">Dostupné v ČR</span><div class="chips wrap">' + pv.map(x => btn(x, true)).join('') + '</div>';
    if (rest.length) h += '<span class="sug-lbl">Služby</span><div class="chips wrap">' + rest.map(x => btn(x)).join('') + '</div>';
    return h;
  }
  async function tmdbProviders(t) {
    const r = await fetch(TMDB + '/' + (t.type === 'movie' ? 'movie' : 'tv') + '/' + t.id + '/watch/providers?api_key=' + TMDB_KEY);
    if (!r.ok) throw new Error('TMDB ' + r.status);
    const cz = ((await r.json()).results || {}).CZ || {};
    const out = [];
    ['flatrate', 'free', 'ads'].forEach(k => (cz[k] || []).forEach(x => out.push(x.provider_name)));
    return normProvs(out);
  }
  async function tmdbTv(id) {
    const r = await fetch(TMDB + '/tv/' + id + '?api_key=' + TMDB_KEY + '&language=cs-CZ');
    if (!r.ok) throw new Error('TMDB ' + r.status);
    const j = await r.json();
    return (j.seasons || []).filter(x => x.season_number > 0 && x.episode_count > 0).map(x => ({ n: x.season_number, eps: x.episode_count }));
  }
  const epsOf = (it, n) => { const x = (it.seasons || []).find(q => q.n === n); return x ? x.eps : 0; };
  // ČSFD: seriál hledá jen v seriálech, film jen ve filmech
  const csfdUrl = it => 'https://www.csfd.cz/hledat/?' + (it.kind === 'film' ? 'series=0' : 'films=0') + '&creators=0&users=0&q=' + encodeURIComponent(((it.tmdb && it.tmdb.orig) || it.title).trim());
  const starsTxt = n => '★★★★★'.slice(0, n) + '<span class="st-off">' + '★★★★★'.slice(n) + '</span>';

  function zLead(it) {
    if (isEvent(it) && it.due && !it.done) {
      const d = toDate(it.due);
      return '<span class="tico zabava datebox" title="' + KINDS[it.kind] + '"><b>' + d.getDate() + '</b><small>' + MES_K[d.getMonth()] + '</small></span>';
    }
    if (it.tmdb && it.tmdb.poster) return '<span class="tico zabava has-poster' + (it.done ? ' done' : '') + '">' + posterHTML(it.tmdb.poster, 'w92') + '</span>';
    return '<span class="tico zabava' + (it.done ? ' done' : '') + '" title="' + KINDS[it.kind || 'film'] + '">' + KIND_IC[it.kind || 'film'] + '</span>';
  }
  function zMeta(it) {
    const meta = [], td = today(); let badge = '', extra = '';
    meta.push(KINDS[it.kind || 'film'] + (it.tmdb && it.tmdb.year ? ' ' + it.tmdb.year : ''));
    if (isEvent(it)) {
      if (it.due) meta.push(DNY_K[toDate(it.due).getDay()] + (it.time ? ' ' + it.time : ''));
      if (it.place) meta.push(esc(it.place));
      if (it.tickets === 'koupeno') meta.push('lístky ✓' + (it.tcount ? ' ' + esc(it.tcount) + '×' : ''));
      else if (it.tickets === 'koupit') meta.push('<b class="imp-t">koupit lístky</b>');
      if (it.due && !it.done) { const n = diffDays(td, it.due); badge = '<span class="badge ' + (n < 0 ? '' : 'fun') + '">' + (n < 0 ? 'proběhlo' : relDays(n)) + '</span>'; }
    } else if (it.kind === 'serial' && !it.done && ((it.ep || 0) > 0 || (it.season || 1) > 1)) {
      const n = epsOf(it, it.season || 1);
      meta.push('<span class="zprog-mini"><i style="width:' + (n ? Math.min(100, Math.round((it.ep || 0) / n * 100)) : 0) + '%"></i></span>' + (it.season || 1) + '. řada · díl ' + (it.ep || 0) + (n ? '/' + n : ''));
      extra = '<button type="button" class="ep1" data-act="ep1" data-id="' + it.id + '" aria-label="Další díl">+1</button>';
    } else {
      if (it.where) meta.push(esc(it.where));
      if (it.rec && !it.done) meta.push('doporučil(a) ' + esc(it.rec));
    }
    if (it.done && it.rating) meta.push('<span class="stars">' + starsTxt(it.rating) + '</span>');
    return { meta, badge, extra };
  }
  function bumpEp(it, d) {
    it.season = it.season || 1; it.ep = (it.ep || 0) + d;
    if (it.ep < 0) { if (it.season > 1) { it.season--; it.ep = epsOf(it, it.season); } else it.ep = 0; }
    const n = epsOf(it, it.season);
    if (n && it.ep > n) it.ep = n;
    it.updated = Date.now(); save(); render();
    if (d > 0 && n && it.ep >= n) {
      const next = (it.seasons || []).find(q => q.n === it.season + 1);
      if (next) toast('Dokoukána ' + it.season + '. řada', () => { it.season++; it.ep = 0; save(); render(); }, 'Další řada');
      else toast('Poslední díl – celé dokoukáno', () => toggleDone(it.id), 'Zhlédnuto');
    }
  }

  function vZabava() {
    const td = today();
    const all = db.items.filter(i => i.type === 'zabava' && !i.series);
    const list = zFilter === 'vse' ? all : all.filter(i => i.kind === zFilter);
    const soon = list.filter(i => !i.done && isEvent(i) && i.due && i.due >= td).sort((a, b) => (a.due + (a.time || '')).localeCompare(b.due + (b.time || '')));
    const watching = list.filter(i => !i.done && i.kind === 'serial' && ((i.ep || 0) > 0 || (i.season || 1) > 1)).sort(sortIdeas);
    const want = list.filter(i => !i.done && !soon.includes(i) && !watching.includes(i)).sort(sortIdeas);
    const seen = list.filter(i => i.done).sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0));
    const open = all.filter(i => !i.done).length, evN = all.filter(i => !i.done && isEvent(i) && i.due && i.due >= td).length;
    let html = headHTML(open + ' ' + pl(open, 'tip', 'tipy', 'tipů') + (evN ? ' · ' + evN + ' ' + pl(evN, 'akce', 'akce', 'akcí') + ' brzy' : ''), 'Zábava', headBtns);
    const f = [['vse', 'Vše'], ['serial', 'Seriály'], ['film', 'Filmy'], ['koncert', 'Koncerty'], ['akce', 'Akce']];
    html += '<nav class="chips" aria-label="Druh">' + f.map(x => '<button type="button" class="chip fun' + (zFilter === x[0] ? ' on' : '') + '" data-act="zf" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</nav><!--/top-->';
    if (!list.length) return html + emptyBig('Zatím nic', 'Seriály, filmy, koncerty a akce, které chceš vidět. Přidej je tlačítkem + → Zábava.', 'ticket');
    html += '<div class="stack">';
    if (soon.length) html += cardHTML('Brzy', soon, { fun: true });
    if (watching.length) html += cardHTML('Rozkoukané', watching, { sortable: true });
    if (want.length) html += cardHTML('Chci vidět · ' + want.length, want, { sortable: true });
    if (seen.length) html += cardHTML('Zhlédnuto', seen.slice(0, 30));
    return html + '</div>';
  }

  function vDetailZ(it, backLbl) {
    const ev = isEvent(it), td = today();
    const status = it.done ? (ev ? 'byl jsem' : 'zhlédnuto') : ev ? (it.due ? (it.due < td ? 'proběhlo' : relDays(diffDays(td, it.due))) : 'bez data') : (it.kind === 'serial' && ((it.ep || 0) > 0 || (it.season || 1) > 1) ? 'rozkoukáno' : 'chci vidět');
    let html = '<div class="head-top"><button type="button" class="back" data-act="back">' + IC.back + backLbl + '</button>' +
      '<span class="created">Přidáno ' + fmtShort(isoOf(it.created)) + '</span></div>';
    html += '<div style="padding:0 8px 10px;display:flex;flex-direction:column;gap:10px">' +
      '<span class="type-pill zabava">' + KINDS[it.kind || 'film'] + ' · ' + status + '</span>' +
      '<label for="dTitle" class="sr">Název</label><textarea id="dTitle" class="title-input" rows="1" data-field="title">' + esc(it.title) + '</textarea></div><!--/top--><div class="stack">';
    // plakát + ČSFD
    if (ev && it.poster) html += '<section class="card ev-poster"><button type="button" data-act="posteropen"><img alt="Plakát" data-fid="' + it.poster + '"></button></section>';
    if (!ev) {
      html += '<section class="card zinfo">' + (it.tmdb ? posterHTML(it.tmdb.poster, 'w185') : '') +
        '<div class="zinfo-t">' + (it.tmdb ? '<b>' + esc([it.tmdb.year, it.tmdb.orig && it.tmdb.orig !== it.title ? it.tmdb.orig : ''].filter(Boolean).join(' · ')) + '</b>' + (it.seasons && it.seasons.length ? '<small>' + it.seasons.length + ' ' + pl(it.seasons.length, 'řada', 'řady', 'řad') + ' · ' + it.seasons.reduce((a, q) => a + q.eps, 0) + ' dílů</small>' : '') : '<small>Bez propojení s databází filmů</small>') +
        '<a class="csfd" href="' + csfdUrl(it) + '" target="_blank" rel="noopener noreferrer">Otevřít na ČSFD ›</a></div></section>';
    }
    // sledování dílů
    if (it.kind === 'serial') {
      const n = epsOf(it, it.season || 1), pct = n ? Math.min(100, Math.round((it.ep || 0) / n * 100)) : 0;
      html += '<section class="card zprog"><div class="card-title" style="padding:0 0 8px"><span>Kde jsem skončil</span>' + (n ? '<span>' + pct + ' %</span>' : '') + '</div>' +
        '<div class="zprog-row"><button type="button" class="zbtn" data-act="zep" data-v="-1" aria-label="O díl zpět">−</button>' +
        '<div class="zprog-mid"><b>díl ' + (it.ep || 0) + (n ? ' <span>/ ' + n + '</span>' : '') + '</b>' +
        '<span class="zseason"><button type="button" data-act="zseason" data-v="-1" aria-label="Předchozí řada">‹</button>' + (it.season || 1) + '. řada<button type="button" data-act="zseason" data-v="1" aria-label="Další řada">›</button></span></div>' +
        '<button type="button" class="zbtn plus" data-act="zep" data-v="1" aria-label="Další díl">+1</button></div>' +
        (n ? '<span class="zbar"><i style="width:' + pct + '%"></i></span>' : '') + '</section>';
    }
    // údaje
    html += '<section class="card" style="padding:0">';
    html += field(IC.ticket, 'Druh', 'dKind', '<select id="dKind" data-field="kind">' + Object.keys(KINDS).map(k => '<option value="' + k + '"' + (k === it.kind ? ' selected' : '') + '>' + KINDS[k] + '</option>').join('') + '</select>');
    if (ev) {
      html += field(IC.cal, 'Datum', 'dDue', pickHTML('dDue', 'date', 'due', it.due, it.due ? fmtLong(it.due) : 'Bez data'));
      html += field(IC.clock, 'Čas', 'dTime', pickHTML('dTime', 'time', 'time', it.time, it.time || 'Kdykoli'));
      html += field(IC.pin, 'Kde', 'zPlaceD', '<input id="zPlaceD" data-zf="place" value="' + esc(it.place || '') + '" placeholder="město, obec" autocomplete="off" autocorrect="off">' +
        (it.place ? '<a class="navi" href="https://maps.apple.com/?q=' + encodeURIComponent(it.place) + '" target="_blank" rel="noopener">Navigovat</a>' : '')) +
        '<div id="placeSugD" class="place-sug"></div>';
      html += field(IC.ticket, 'Vstupenky', 'zTixD', '<select id="zTixD" data-zf="tickets">' + [['', '—'], ['koupit', 'Koupit'], ['koupeno', 'Koupeno']].map(o => '<option value="' + o[0] + '"' + ((it.tickets || '') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>');
      if (it.tickets === 'koupeno') html += field('', 'Počet lístků', 'zCountD', '<input id="zCountD" data-zf="tcount" type="number" inputmode="numeric" min="1" value="' + esc(it.tcount || '') + '" placeholder="2">');
    } else {
      html += '<div class="field-block wherebox"><span class="lbl">' + IC.tv + 'Kde se dívat</span>' + whereBoxHTML(it.where, 'zWhereD', 'data-act="wdel"') +
        '<div id="whereSugD" class="tag-sug">' + whereSuggest('', 'data-act="wadd"', it.where, it.tmdb && it.tmdb.prov) + '</div></div>';
      if (it.tmdb && it.tmdb.id && !it.tmdb.prov && !provLoading[it.id]) {
        provLoading[it.id] = 1;
        tmdbProviders(it.tmdb).then(pv => { it.tmdb.prov = pv; save(); const bx = $('#whereSugD'); if (bx && curDetail() === it) bx.innerHTML = whereSuggest($('#zWhereD') ? $('#zWhereD').value : '', 'data-act="wadd"', it.where, pv); }).catch(() => {});
      }
      html += field(IC.user, 'Doporučil(a)', 'zRecD', '<input id="zRecD" data-zf="rec" value="' + esc(it.rec || '') + '" placeholder="kdo" autocomplete="off">');
    }
    html += '</section>';
    if (ev && it.tickets === 'koupeno') html += tixCardHTML(it);
    // hodnocení
    html += '<section class="card" style="padding:14px 16px"><div class="card-title" style="padding:0 0 6px"><span>Hodnocení</span></div><div class="rate" role="radiogroup" aria-label="Hodnocení">' +
      [1, 2, 3, 4, 5].map(n => '<button type="button" role="radio" aria-checked="' + ((it.rating || 0) === n) + '" class="' + ((it.rating || 0) >= n ? 'on' : '') + '" data-act="rate" data-v="' + n + '" aria-label="' + n + ' z 5">★</button>').join('') + '</div>' +
      (it.done ? '' : '<p class="empty" style="padding:6px 0 0">Ohodnotíš po zhlédnutí – ukáže se ve Zhlédnuto.</p>') + '</section>';
    // poznámka
    if (it.note && !noteEditing) {
      html += '<section class="card" style="padding:14px 16px"><div class="card-title" style="padding:0 0 6px"><span>Poznámka</span><button type="button" class="note-edit" data-act="editnote">Upravit</button></div>' +
        '<div class="note-view" data-act="editnote">' + linkify(it.note) + '</div></section>';
    } else {
      html += '<section class="card" style="padding:14px 16px"><label for="dNote" class="card-title" style="padding:0 0 6px">Poznámka</label><textarea id="dNote" class="note" data-field="note" placeholder="Doplňující informace…">' + esc(it.note) + '</textarea></section>';
    }
    if (it.tmdb) html += '<p class="tmdb-note">Údaje a plakát z TMDB.</p>';
    html += '</div><!--foot--><div class="actions">';
    html += it.done
      ? '<button type="button" class="btn" data-act="toggle" data-id="' + it.id + '">Vrátit mezi ' + (ev ? 'plánované' : 'nezhlédnuté') + '</button>'
      : '<button type="button" class="btn fun" data-act="toggle" data-id="' + it.id + '">' + IC.check + (ev ? 'Byl jsem tam' : 'Zhlédnuto') + '</button>';
    return html + '</div>';
  }

  /* ---------- Vše se štítkem / v seznamu ---------- */
  function groupView(title, iconHTML, items, emptyText, extra) {
    const open = items.filter(i => !i.done).sort((a, b) => (a.type === 'napad') - (b.type === 'napad') || sortOpen(a, b));
    const done = items.filter(i => i.done).sort((a, b) => b.doneAt - a.doneAt);
    let html = '<div class="head-top" style="padding:0 8px"><button type="button" class="back" data-act="histback">' + IC.back + 'Zpět</button>' + (extra || '') + '</div>';
    html += '<header class="head" style="padding-top:0"><span class="head-sub">' + open.length + ' ' + pl(open.length, 'otevřená položka', 'otevřené položky', 'otevřených položek') + (done.length ? ' · ' + done.length + ' hotovo' : '') + '</span>' +
      '<h1 class="group-h">' + iconHTML + '<span>' + esc(title) + '</span></h1></header><!--/top-->';
    if (!items.length) return html + emptyBig('Nic tu není', emptyText);
    html += '<div class="stack">';
    if (open.length) html += cardHTML('Otevřené', open, { sortable: true });
    if (done.length) html += cardHTML('Hotovo', done);
    return html + '</div>';
  }
  function vStitek(tag) {
    return groupView(tag, '<span class="tico napad">' + IC.tag + '</span>', db.items.filter(i => tagsOf(i).includes(tag) && !i.series), 'S tímto štítkem nic není.');
  }
  function vSeznam(id) {
    const l = listById(id);
    if (!l) return groupView('Seznam neexistuje', '', [], 'Možná byl smazán.');
    return groupView(l.name, '<span class="tico" style="background:' + esc(l.color) + ';color:#fff">' + IC.list + '</span>', db.items.filter(i => i.list === id && !i.series), 'V seznamu zatím nic není. Přidej položku a vyber tento seznam.',
      '<button type="button" class="back" data-act="renlist" data-lid="' + l.id + '" style="padding:0 8px">Přejmenovat</button>');
  }

  /* ---------- Měsíční kalendář ---------- */
  function vKalendar() {
    const td = today();
    if (!calSel) calSel = td;
    if (!calMonth) calMonth = calSel.slice(0, 8) + '01';
    const first = toDate(calMonth);
    const y = first.getFullYear(), m = first.getMonth();
    const startDow = (first.getDay() + 6) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    const weeks = Math.ceil((startDow + days) / 7);
    const gridStart = addDays(calMonth, -startDow);
    const byDay = {};
    db.items.forEach(i => { if (i.due) (byDay[i.due] = byDay[i.due] || []).push(i); });

    let html = '<div class="head-top" style="padding:0 8px"><a class="back" href="#/dnes">' + IC.back + 'Dnes</a>' + searchBtn + '</div>';
    html += '<header class="head" style="padding-top:0"><div class="cal-title"><h1>' + MESICE_1[m] + ' <span style="color:var(--muted);font-weight:500">' + y + '</span></h1>' +
      '<div class="cal-nav"><button type="button" class="icon-btn" data-act="calprev" aria-label="Předchozí měsíc">' + IC.back + '</button>' +
      '<button type="button" class="icon-btn" data-act="calnext" aria-label="Další měsíc" style="transform:scaleX(-1)">' + IC.back + '</button></div></div>' +
      (calMonth !== td.slice(0, 8) + '01' || calSel !== td ? '<button type="button" class="chip" data-act="caltoday" style="align-self:flex-start;margin-top:4px">Dnes</button>' : '') + '</header><!--/top-->';
    html += '<section class="card cal" id="calGrid"><div class="cal-grid cal-dow">' + ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'].map(d => '<span>' + d + '</span>').join('') + '</div><div class="cal-grid">';
    for (let k = 0; k < weeks * 7; k++) {
      const d = addDays(gridStart, k);
      const its = byDay[d] || [];
      const open = its.filter(i => !i.done);
      const types = [...new Set(open.map(i => i.type))].slice(0, 3);
      const dots = types.map(t => '<i class="dot ' + t + '"></i>').join('') + (!open.length && its.length ? '<i class="dot gray"></i>' : '');
      const cls = ['cal-cell'];
      if (d.slice(0, 7) !== calMonth.slice(0, 7)) cls.push('out');
      if (d === td) cls.push('today');
      if (d === calSel) cls.push('sel');
      if (open.some(i => i.type !== 'napad' && d < td)) cls.push('late');
      html += '<button type="button" class="' + cls.join(' ') + '" data-act="calday" data-d="' + d + '" aria-label="' + fmtLong(d) + (open.length ? ', ' + open.length + ' ' + pl(open.length, 'položka', 'položky', 'položek') : '') + '"' + (d === calSel ? ' aria-pressed="true"' : '') + '><span>' + toDate(d).getDate() + '</span><b>' + dots + '</b></button>';
    }
    html += '</div></section>';
    const its = (byDay[calSel] || []).slice().sort((a, b) => (a.done - b.done) || sortOpen(a, b));
    const n = diffDays(td, calSel);
    const selTitle = (n === 0 ? 'Dnes · ' : n === 1 ? 'Zítra · ' : n === -1 ? 'Včera · ' : '') + fmtLong(calSel);
    html += '<div class="stack" style="margin-top:16px"><section class="card"><h2 class="card-title"><span>' + selTitle + '</span></h2>' +
      (its.length ? its.map(i => rowHTML(i, { showList: true })).join('') : '<div class="empty">Nic naplánováno.</div>') +
      '<div class="cal-add"><button type="button" class="cal-add-btn ukol" data-act="caladd" data-t="ukol">' + IC.plus + 'Úkol</button>' +
      '<button type="button" class="cal-add-btn povinnost" data-act="caladd" data-t="povinnost">' + IC.plus + 'Povinnost</button></div></section></div>';
    return html;
  }

  /* ---------- Nápady ---------- */
  function vNapady() {
    const all = db.items.filter(i => i.type === 'napad' && !i.done).sort(sortIdeas);
    const tags = [...new Set(all.flatMap(tagsOf))].sort((a, b) => a.localeCompare(b, 'cs'));
    if (ideaTag && !tags.includes(ideaTag)) ideaTag = '';
    const shown = ideaTag ? all.filter(i => tagsOf(i).includes(ideaTag)) : all;
    let html = headHTML(all.length + ' ' + pl(all.length, 'nápad', 'nápady', 'nápadů') + ' · nech je dozrát', 'Nápady', headBtns);
    if (!all.length) return html + '<!--/top-->' + emptyBig('Žádné nápady', 'Co tě napadne, to sem hoď. Až dozraje, převedeš to na úkol.', 'idea');
    if (tags.length) {
      html += '<nav class="chips" aria-label="Štítky"><button type="button" class="chip' + (!ideaTag ? ' on' : '') + '" data-act="tag" data-v="">Vše</button>' +
        tags.map(t => '<button type="button" class="chip' + (ideaTag === t ? ' on' : '') + '" data-act="tag" data-v="' + esc(t) + '">' + esc(t) + '</button>').join('') + '</nav>';
    }
    html += '<!--/top-->';
    html += '<div class="ideas">' + shown.map(i =>
      '<article class="idea"><button type="button" class="idea-head" data-act="open" data-id="' + i.id + '"><span class="idea-ic">' + IC.idea + '</span><span>' + esc(i.title) + '</span></button>' +
      (i.note ? '<p>' + linkify(i.note) + '</p>' : '') +
      '<div class="idea-foot">' + (metaChips(i, { inline: true }) || '<span></span>') +
      '<button type="button" class="link-btn" data-act="convert" data-id="' + i.id + '">Převést na úkol →</button></div></article>').join('') + '</div>';
    return html;
  }

  /* ---------- Hotovo ---------- */
  function vHotovo() {
    const td = today();
    const done = db.items.filter(i => i.done && i.doneAt).sort((a, b) => b.doneAt - a.doneAt);
    const dow = (toDate(td).getDay() + 6) % 7;
    const mon = addDays(td, -dow);
    const counts = [];
    for (let k = 0; k < 7; k++) { const d = addDays(mon, k); counts.push(done.filter(i => isoOf(i.doneAt) === d).length); }
    const week = counts.reduce((a, b) => a + b, 0);
    const prevMon = addDays(mon, -7);
    const prev = done.filter(i => { const d = isoOf(i.doneAt); return d >= prevMon && d < mon; }).length;
    const max = Math.max(1, ...counts);
    const diff = week - prev;
    let html = '<div><a class="back" href="#/dnes">' + IC.back + 'Dnes</a></div><header class="head" style="padding-top:0"><h1>Hotovo</h1></header><!--/top--><div class="stack">';
    html += '<section class="card stats"><div class="stats-top"><div style="display:flex;flex-direction:column;gap:2px"><span class="head-sub">Tento týden</span><span class="stats-num">' + week + ' hotovo</span></div>' +
      (prev || week ? '<span class="badge ' + (diff >= 0 ? '' : '') + '" style="' + (diff >= 0 ? 'background:var(--ok-soft);color:var(--ok)' : '') + '">' + (diff >= 0 ? '+' : '') + diff + ' oproti minule</span>' : '') + '</div>' +
      '<div class="bars" role="img" aria-label="Hotové po dnech: ' + counts.map((c, k) => DNY_K[(k + 1) % 7] + ' ' + c).join(', ') + '">' +
      counts.map((c, k) => '<div class="' + (k === dow ? 'cur' : '') + '"><b style="height:' + (k > dow ? 4 : Math.max(4, Math.round(c / max * 80))) + 'px"></b><small>' + DNY_K[(k + 1) % 7].replace(/^./, m => m.toUpperCase()) + '</small></div>').join('') + '</div></section>';
    if (!done.length) return html + '</div>' + emptyBig('Zatím nic hotového', 'Odškrtnuté úkoly a povinnosti se objeví tady.');
    const shown = done.slice(0, doneLimit);
    const groups = {};
    shown.forEach(i => { const d = isoOf(i.doneAt); (groups[d] = groups[d] || []).push(i); });
    Object.keys(groups).forEach(d => {
      const n = diffDays(d, td);
      const title = n === 0 ? 'Dnes' : n === 1 ? 'Včera' : fmtLong(d);
      html += '<section class="card"><h2 class="card-title"><span>' + title + '</span></h2>' + groups[d].map(i =>
        '<div class="row"><span class="done-ic ' + i.type + '">' + IC.check + '</span><button type="button" class="row-main" data-act="open" data-id="' + i.id + '"><span class="row-title">' + esc(i.title) + '</span></button><span class="row-meta">' + timeOf(i.doneAt) + '</span></div>').join('') + '</section>';
    });
    if (done.length > doneLimit) html += '<div class="center"><button type="button" class="link-btn" data-act="more">Zobrazit starší</button></div>';
    return html + '</div>';
  }

  /* ---------- Hledat ---------- */
  function vHledat() {
    const q = searchQ.trim().toLowerCase();
    const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const nq = norm(q);
    let html = '<div class="search"><a class="back" href="#/dnes" aria-label="Zpět">' + IC.back + '</a><label for="q" class="sr">Hledat</label><input id="q" class="inp" type="search" placeholder="Hledat v úkolech, povinnostech a nápadech" value="' + esc(searchQ) + '" autocomplete="off"></div><!--/top--><div id="results">';
    html += resultsHTML(nq, norm) + '</div>';
    return html;
  }
  function resultsHTML(nq, norm) {
    if (!nq) return '<div class="empty-big">' + IC.search + '<div>Začni psát…</div></div>';
    const res = db.items.filter(i => norm(i.title + ' ' + i.note + ' ' + tagsOf(i).join(' ') + ' ' + (i.steps || []).map(s => s.t).join(' ')).includes(nq))
      .sort((a, b) => (a.done - b.done) || sortOpen(a, b));
    if (!res.length) return '<div class="empty-big">Nic nenalezeno.</div>';
    return '<div class="stack">' + cardHTML('Nalezeno ' + res.length, res, { showList: true }) + '</div>';
  }

  /* ---------- Detail ---------- */
  function vDetail(id) {
    const it = byId(id);
    if (!it) return '<div><a class="back" href="#/dnes">' + IC.back + 'Dnes</a></div>' + emptyBig('Položka neexistuje', 'Možná byla smazána.');
    const backLbl = lastListHash.startsWith('#/stitek') ? 'Štítek' : lastListHash.startsWith('#/seznam') ? 'Seznam' : { '#/dnes': 'Dnes', '#/timeline': 'Timeline', '#/kalendar': 'Kalendář', '#/napady': 'Nápady', '#/povinnosti': 'Povinnosti', '#/hotovo': 'Hotovo', '#/hledat': 'Hledat', '#/vice': 'Nastavení', '#/zabava': 'Zábava' }[lastListHash] || 'Zpět';
    if (it.type === 'zabava') return vDetailZ(it, backLbl);
    const isIdea = it.type === 'napad';
    const listName = it.list && listById(it.list) ? listById(it.list).name : '';
    let html = '<div class="head-top"><button type="button" class="back" data-act="back">' + IC.back + backLbl + '</button>' +
      '<span class="created">Vytvořeno ' + fmtShort(isoOf(it.created)) + ' ' + timeOf(it.created) + '</span></div>';
    html += '<div style="padding:0 8px 10px;display:flex;flex-direction:column;gap:10px">' +
      '<span class="type-pill ' + it.type + '">' + TYPES[it.type] + (listName ? ' · ' + esc(listName) : '') + (it.done ? ' · hotovo' : '') + '</span>' +
      '<label for="dTitle" class="sr">Název</label><textarea id="dTitle" class="title-input" rows="1" data-field="title">' + esc(it.title) + '</textarea></div><!--/top--><div class="stack">';

    html += '<section class="card" style="padding:0">';
    html += field(IC.type, 'Typ', 'dType', '<select id="dType" data-field="type">' + Object.keys(TYPES).map(k => '<option value="' + k + '"' + (k === it.type ? ' selected' : '') + '>' + TYPES[k] + '</option>').join('') + '</select>');
    if (!isIdea || it.due) {
      html += field(IC.cal, 'Termín', 'dDue', pickHTML('dDue', 'date', 'due', it.due, it.due ? fmtLong(it.due) : 'Bez termínu') +
        (it.due ? '<button type="button" class="icon-btn" data-act="cleardue" aria-label="Zrušit termín" style="width:36px;height:36px;color:var(--muted)">' + IC.x + '</button>' : ''));
    }
    if (!isIdea) {
      html += field(IC.clock, 'Čas', 'dTime', pickHTML('dTime', 'time', 'time', it.time, it.time || 'Kdykoli') +
        (it.time ? '<button type="button" class="icon-btn" data-act="cleartime" aria-label="Zrušit čas" style="width:36px;height:36px;color:var(--muted)">' + IC.x + '</button>' : ''));
      html += field(IC.repeat, 'Opakovat', 'dRep', '<select id="dRep" data-field="repeat">' + REPEATS.map(r => '<option value="' + r[0] + '"' + (r[0] === it.repeat ? ' selected' : '') + '>' + r[1] + '</option>').join('') + '</select>');
      if (it.repeat === '1w') {
        const days = it.repeatDays || [];
        html += '<div class="field-block"><span class="lbl">Ve které dny <small>(nic = stejný den jako termín)</small></span><div class="daypick">' +
          [1, 2, 3, 4, 5, 6, 0].map(d => '<button type="button" class="' + (days.includes(d) ? 'on' : '') + '" data-act="repday" data-d="' + d + '" aria-pressed="' + days.includes(d) + '">' + DNY_K[d][0].toUpperCase() + DNY_K[d].slice(1) + '</button>').join('') + '</div></div>';
      }
      if (it.repeat) {
        html += '<div class="field-block"><span class="lbl">Další termín počítat</span><div class="seg two">' +
          '<button type="button" class="' + (it.repeatFrom !== 'done' ? 'on' : '') + '" data-act="repfrom" data-v="cal">podle kalendáře</button>' +
          '<button type="button" class="' + (it.repeatFrom === 'done' ? 'on' : '') + '" data-act="repfrom" data-v="done">od splnění</button></div></div>';
      }
    }
    html += field('<b class="imp-ic">!</b>', 'Důležité', 'dImp', '<button type="button" id="dImp" class="switch" role="switch" aria-checked="' + !!it.important + '" data-act="imptoggle"></button>');
    html += field(IC.list, 'Seznam', 'dList', '<select id="dList" data-field="list"><option value="">Žádný</option>' + db.lists.map(l => '<option value="' + l.id + '"' + (l.id === it.list ? ' selected' : '') + '>' + esc(l.name) + '</option>').join('') + NEW_LIST_OPT + '</select>');
    html += '<div class="field-block tagbox" style="border-bottom:none">' + IC.tag + tagBoxHTML(tagsOf(it), 'dTag', 'data-act="tagdel"') + '</div>';
    html += '</section>';
    html += '<div id="tagSugD" class="tag-sug">' + tagSuggest('', 'data-act="tagpick"', tagsOf(it)) + '</div>';

    if (it.repeat && !it.due) html += '<div class="empty" style="padding:0 8px;color:var(--warn)">Pro opakování nastav termín – od něj se počítá další.</div>';

    const sd = it.steps.filter(s => s.done).length;
    html += '<section class="card"><h2 class="card-title"><span id="stepsTitle">' + stepsTitle(it) + '</span></h2>' +
      it.steps.map(stepRowHTML).join('') +
      '<div class="row" id="newStepRow"><span class="check sq" aria-hidden="true" style="opacity:.5"><i></i></span><label class="sr" for="newStep">Nový krok</label><input id="newStep" class="step-input" placeholder="Přidat krok" enterkeyhint="enter" autocomplete="off"></div></section>';

    if (it.note && !noteEditing) {
      html += '<section class="card" style="padding:14px 16px"><div class="card-title" style="padding:0 0 6px"><span>Poznámka</span><button type="button" class="note-edit" data-act="editnote">Upravit</button></div>' +
        '<div class="note-view" data-act="editnote">' + linkify(it.note) + '</div></section>';
    } else {
      html += '<section class="card" style="padding:14px 16px"><label for="dNote" class="card-title" style="padding:0 0 6px">Poznámka</label><textarea id="dNote" class="note" data-field="note" placeholder="Doplňující informace… (odkazy se zobrazí jako klikací)">' + esc(it.note) + '</textarea></section>';
    }

    html += '</div><!--foot--><div class="actions">';
    if (isIdea && !it.done) {
      html += '<button type="button" class="btn" data-act="convert" data-id="' + it.id + '">Převést na úkol</button>';
    } else if (it.done) {
      html += '<button type="button" class="btn" data-act="toggle" data-id="' + it.id + '">Vrátit mezi nehotové</button>';
    } else {
      html += '<button type="button" class="btn" data-act="toggle" data-id="' + it.id + '">' + IC.check + (it.repeat && it.due ? 'Hotovo – naplánovat další' : 'Označit jako hotové') + '</button>';
      html += '<button type="button" class="btn ghost" data-act="postpone" data-id="' + it.id + '">Odložit o den</button>';
    }
    html += '</div>';
    return html;
  }
  function stepsTitle(it) {
    return 'Kroky' + (it.steps.length ? ' · ' + it.steps.filter(s => s.done).length + '/' + it.steps.length : '');
  }
  function stepRowHTML(s) {
    return '<div class="row' + (s.done ? ' done' : '') + '"><button type="button" class="check sq' + (s.done ? ' on' : '') + '" data-act="step" data-sid="' + s.id + '" aria-label="' + (s.done ? 'Krok nehotový' : 'Krok hotový') + '"><i>' + IC.check + '</i></button>' +
      '<label class="sr" for="s_' + s.id + '">Krok</label><input id="s_' + s.id + '" class="step-input" data-step="' + s.id + '" value="' + esc(s.t) + '" enterkeyhint="enter" autocomplete="off">' +
      '<button type="button" class="icon-btn" data-act="stepdel" data-sid="' + s.id + '" aria-label="Smazat krok" style="width:36px;height:36px;color:var(--muted)">' + IC.x + '</button></div>';
  }
  /* Přidá krok bez překreslení celé stránky – klávesnice zůstane otevřená */
  function addStep(input) {
    const v = input.value.trim(); const d = curDetail();
    if (!v || !d) return false;
    const st = { id: uid(), t: v, done: false };
    d.steps.push(st); d.updated = Date.now(); save();
    input.value = '';
    const row = $('#newStepRow');
    if (row) row.insertAdjacentHTML('beforebegin', stepRowHTML(st));
    const t = $('#stepsTitle'); if (t) t.textContent = stepsTitle(d);
    return true;
  }
  function field(icon, label, forId, control) {
    return '<div class="field">' + icon + '<label for="' + forId + '">' + label + '</label>' + control + '</div>';
  }
  function pickHTML(id, type, fieldName, value, text) {
    return '<span style="position:relative;display:inline-flex;align-items:center;min-height:40px;color:var(--accent);font-size:15px">' + esc(text) +
      '<input id="' + id + '" type="' + type + '" data-field="' + fieldName + '" value="' + esc(value) + '" style="position:absolute;inset:0;opacity:0;width:100%;max-width:none"></span>';
  }
  function allTags() {
    const c = {};
    db.items.forEach(i => tagsOf(i).forEach(t => { c[t] = (c[t] || 0) + 1; }));
    return Object.keys(c).sort((a, b) => c[b] - c[a] || a.localeCompare(b, 'cs'));
  }
  function tagSuggest(cur, act, exclude) {
    const norm = x => (x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const q = norm(cur.trim());
    const tags = allTags().filter(t => t !== cur.trim() && !(exclude || []).includes(t) && (!q || norm(t).includes(q))).slice(0, 10);
    if (!tags.length) return '';
    return '<span class="sug-lbl">Použité štítky</span><div class="chips wrap">' + tags.map(t => '<button type="button" class="chip sm" ' + act + ' data-v="' + esc(t) + '">' + IC.tag + esc(t) + '</button>').join('') + '</div>';
  }
  /* Přidání štítku do pole – sjednotí s existujícím zápisem */
  function addTagTo(arr, raw) {
    const v = (raw || '').trim().replace(/^#/, '');
    if (!v) return arr;
    const nk = x => normTxt(x).replace(/\s+/g, '');
    const ex = allTags().find(x => nk(x) === nk(v)) || cap(v);
    return arr.some(x => nk(x) === nk(ex)) ? arr : arr.concat(ex);
  }
  function tagBoxHTML(tags, inputId, delAct) {
    return '<div class="tagchips">' + tags.map(t => '<span class="tchip">' + IC.tag + esc(t) +
      '<button type="button" ' + delAct + ' data-v="' + esc(t) + '" aria-label="Odebrat štítek ' + esc(t) + '">' + IC.x + '</button></span>').join('') +
      '<label class="sr" for="' + inputId + '">Přidat štítek</label><input id="' + inputId + '" class="tag-input" placeholder="' + (tags.length ? '+ další štítek' : '+ přidat štítek') + '" enterkeyhint="enter" autocomplete="off"></div>';
  }
  function tagDatalist() {
    const tags = allTags();
    return '<datalist id="tagList">' + tags.map(t => '<option value="' + esc(t) + '">').join('') + '</datalist>';
  }
  function autosize() {
    document.querySelectorAll('.title-input').forEach(t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; });
  }

  /* ---------- Více ---------- */
  function vVice() {
    const s = db.settings;
    const counts = id => db.items.filter(i => i.list === id && !i.done).length;
    let html = '<div class="head-top" style="padding:0 8px"><button type="button" class="back" data-act="histback">' + IC.back + 'Zpět</button></div><header class="head" style="padding-top:0"><h1>Nastavení</h1></header><!--/top--><div class="stack">';
    html += '<section class="card"><h2 class="card-title"><span>Seznamy</span></h2>' + db.lists.map(l =>
      '<div class="row"><span class="list-dot" style="background:' + esc(l.color) + '"></span><a class="row-main" href="#/seznam/' + encodeURIComponent(l.id) + '" style="text-decoration:none"><span class="row-title">' + esc(l.name) + '</span></a>' +
      '<span class="row-meta">' + counts(l.id) + '</span><button type="button" class="icon-btn" data-act="renlist" data-lid="' + l.id + '" aria-label="Přejmenovat seznam ' + esc(l.name) + '" style="color:var(--muted)">' + IC.pen + '</button><button type="button" class="icon-btn" data-act="dellist" data-lid="' + l.id + '" aria-label="Smazat seznam ' + esc(l.name) + '" style="color:var(--muted)">' + IC.trash + '</button></div>').join('') +
      '<button type="button" class="link-btn" data-act="newlist">' + IC.plus + 'Nový seznam</button></section>';
    html += '<section class="card" style="padding-bottom:0"><h2 class="card-title"><span>Nastavení</span></h2>';
    html += field('', 'Vzhled', 'sTheme', '<select id="sTheme" data-setting="theme"><option value="auto"' + (s.theme === 'auto' ? ' selected' : '') + '>Podle systému</option><option value="light"' + (s.theme === 'light' ? ' selected' : '') + '>Světlý</option><option value="dark"' + (s.theme === 'dark' ? ' selected' : '') + '>Tmavý</option></select>');
    html += field('', 'Povinnosti na Dnes předem', 'sAhead', '<select id="sAhead" data-setting="ahead">' + [0, 1, 3, 7, 14, 30].map(n => '<option value="' + n + '"' + (s.ahead === n ? ' selected' : '') + '>' + (n === 0 ? 'jen v den termínu' : n + ' ' + pl(n, 'den', 'dny', 'dní')) + '</option>').join('') + '</select>');
    html += field('', 'Číslo na ikoně aplikace', 'sBadge', '<select id="sBadge" data-setting="badge">' +
      [['both', 'Dnes + po termínu'], ['late', 'Jen po termínu'], ['off', 'Vypnuto']].map(o => '<option value="' + o[0] + '"' + ((s.badge || 'both') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>');
    if ((s.badge || 'both') !== 'off' && 'setAppBadge' in navigator && window.Notification && Notification.permission !== 'granted') {
      html += '<div class="row"><button type="button" class="row-main" data-act="badgeperm"><span class="row-title" style="color:var(--accent)">Povolit číslo na ikoně</span><span class="row-meta">iPhone to dovolí až po povolení oznámení – žádná oznámení ale chodit nebudou</span></button></div>';
    } else if ((s.badge || 'both') !== 'off' && !('setAppBadge' in navigator)) {
      html += '<div class="row"><span class="row-meta">Číslo na ikoně funguje jen v aplikaci přidané na plochu (iOS 16.4 a novější).</span></div>';
    }
    html += '</section>';
    const doneOld = db.items.filter(i => i.done && i.doneAt && diffDays(isoOf(i.doneAt), today()) > 30).length;
    html += '<section class="card"><h2 class="card-title"><span>Data</span></h2>' +
      '<div class="row"><button type="button" class="row-main" data-act="export"><span class="row-title">Zálohovat (export)</span><span class="row-meta">Stáhne soubor JSON se všemi položkami</span></button></div>' +
      '<div class="row"><label class="row-main" for="importFile" style="cursor:pointer"><span class="row-title">Obnovit ze zálohy</span><span class="row-meta">Nahradí data v tomto zařízení</span></label><input type="file" id="importFile" accept="application/json,.json" class="sr"></div>' +
      '<div class="row"><button type="button" class="row-main" data-act="purge"' + (doneOld ? '' : ' disabled') + '><span class="row-title">Uklidit hotové starší 30 dní</span><span class="row-meta">' + doneOld + ' ' + pl(doneOld, 'položka', 'položky', 'položek') + '</span></button></div></section>';
    html += '<section class="card" style="padding:14px 16px"><h2 class="card-title" style="padding:0 0 6px"><span>Data o filmech a seriálech</span></h2>' +
      '<p style="margin:0;font-size:14px;line-height:1.5;color:var(--muted)">Názvy, plakáty a počty dílů pochází z databáze <a href="https://www.themoviedb.org/" target="_blank" rel="noopener"><b>TMDB</b></a>.<br>This product uses the TMDB API but is not endorsed or certified by TMDB.</p></section>';
    html += '<p class="empty" style="text-align:center">Úkoly ' + APP_VERSION + ' · data jsou uložená jen v tomto zařízení</p></div>';
    return html;
  }

  function emptyBig(title, text, icon) {
    return '<div class="empty-big">' + (IC[icon] || IC.inbox) + '<div style="font-weight:600;color:var(--text);margin-bottom:4px">' + title + '</div><div>' + text + '</div></div>';
  }


  /* ---------- Chytré psaní: „zítra v 9 zavolat kominíkovi #dům @domácnost !“ ---------- */
  const DAY_RE = {
    1: 'pondělí|pondeli|po', 2: 'úterý|utery|út|ut', 3: 'středu|středa|stredu|streda|st', 4: 'čtvrtek|ctvrtek|čt|ct',
    5: 'pátek|patek|pá|pa', 6: 'sobotu|sobota|so', 0: 'neděli|neděle|nedeli|nedele|ne'
  };
  const ALL_DAYS = Object.values(DAY_RE).join('|');
  function dayNum(w) {
    w = w.toLowerCase();
    for (const k of Object.keys(DAY_RE)) if (new RegExp('^(' + DAY_RE[k] + ')$').test(w)) return Number(k);
    return -1;
  }
  const normTxt = x => (x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function parseSmart(text, opts) {
    const lite = opts && opts.lite;
    const r = { title: text, found: [] };
    const E = '(?=\\s|$|[,.;!?])';
    let t = ' ' + text + ' ';
    const take = (re, fn) => { t = t.replace(re, (...m) => { const ok = fn(m); return ok === false ? m[0] : ' '; }); };
    const td = today();
    if (!lite) {
    // opakování v konkrétní dny: „každé pondělí a čtvrtek“, „každou neděli“
    take(new RegExp('(^|\\s)každ\\S*\\s+((?:' + ALL_DAYS + ')(?:\\s*(?:,|a)\\s*(?:' + ALL_DAYS + '))*)' + E, 'i'), m => {
      const days = m[2].split(/\s*(?:,|\sa\s)\s*/).map(dayNum).filter(d => d >= 0);
      if (!days.length) return false;
      r.repeat = '1w'; r.repeatDays = [...new Set(days)];
    });
    if (!r.repeat) {
      const reps = [[/(^|\s)(každý den|každej den|denně|denne)(?=\s|$)/i, '1d'], [/(^|\s)(každé 2 týdny|ob týden)(?=\s|$)/i, '2w'],
        [/(^|\s)(každý týden|týdně|tydne)(?=\s|$)/i, '1w'], [/(^|\s)(každý měsíc|měsíčně|mesicne)(?=\s|$)/i, '1m'],
        [/(^|\s)(každý rok|ročně|rocne)(?=\s|$)/i, '1y']];
      for (const [re, code] of reps) { if (re.test(t)) { take(re, () => { r.repeat = code; }); break; } }
    }
    // datum
    take(/(^|\s)(\d{1,2})\.\s?(\d{1,2})\.(?:\s?(\d{4}))?(?=\s|$|[,;!?])/, m => {
      const d = +m[2], mo = +m[3]; let y = m[4] ? +m[4] : new Date().getFullYear();
      if (d < 1 || d > 31 || mo < 1 || mo > 12) return false;
      let iso2 = iso(new Date(y, mo - 1, d));
      if (!m[4] && iso2 < td) iso2 = iso(new Date(y + 1, mo - 1, d));
      r.due = iso2;
    });
    if (!r.due) take(/(^|\s)(dnes|dneska)(?=\s|$|[,.;!?])/i, () => { r.due = td; });
    if (!r.due) take(/(^|\s)(pozítří|pozitri)(?=\s|$|[,.;!?])/i, () => { r.due = addDays(td, 2); });
    if (!r.due) take(/(^|\s)(zítra|zitra)(?=\s|$|[,.;!?])/i, () => { r.due = addDays(td, 1); });
    if (!r.due) take(/(^|\s)(příští|pristi) týden(?=\s|$|[,.;!?])/i, () => { const dow = toDate(td).getDay(); r.due = addDays(td, dow === 0 ? 1 : 8 - dow); });
    if (!r.due) take(/(^|\s)za (\d+|týden|tyden|měsíc|mesic)(?:\s+(den|dny|dní|dni|týden|týdny|týdnů|tydny|tydnu|měsíce|měsíců))?(?=\s|$|[,.;!?])/i, m => {
      const w = m[2].toLowerCase(), u = (m[3] || '').toLowerCase();
      if (/^t/.test(w)) r.due = addDays(td, 7);
      else if (/^m/.test(w)) r.due = addRepeat(td, '1m');
      else if (/^t/.test(u)) r.due = addDays(td, 7 * +w);
      else if (/^m/.test(u)) r.due = addRepeat(td, +w + 'm');
      else if (u) r.due = addDays(td, +w);
      else return false;
    });
    if (!r.due && !r.repeatDays) take(new RegExp('(^|\\s)(?:v|ve|do|na)\\s+(' + Object.values(DAY_RE).map(x => x.split('|').filter(w => w.length > 2).join('|')).join('|') + ')' + E, 'i'), m => {
      const dn = dayNum(m[2]); if (dn < 0) return false;
      for (let k = 1; k <= 7; k++) { const d = addDays(td, k); if (toDate(d).getDay() === dn) { r.due = d; break; } }
    });
    // čas
    take(/(^|\s)(?:v|ve|do|od|kolem)\s+(\d{1,2})(?:[:.](\d{2}))?(?:\s*(?:h|hod|hodin))?(?=\s|$|[,;!?])/i, m => {
      const h = +m[2], mi = m[3] ? +m[3] : 0; if (h > 23 || mi > 59) return false;
      r.time = String(h).padStart(2, '0') + ':' + String(mi).padStart(2, '0');
    });
    if (!r.time) take(/(^|\s)(\d{1,2}):(\d{2})(?=\s|$|[,;!?])/, m => { if (+m[2] > 23 || +m[3] > 59) return false; r.time = m[2].padStart(2, '0') + ':' + m[3]; });
    if (!r.time) {
      const parts = [[/(^|\s)(ráno|rano)(?=\s|$)/i, '08:00'], [/(^|\s)(dopoledne)(?=\s|$)/i, '10:00'], [/(^|\s)(v poledne|poledne)(?=\s|$)/i, '12:00'],
        [/(^|\s)(odpoledne)(?=\s|$)/i, '15:00'], [/(^|\s)(večer|vecer)(?=\s|$)/i, '19:00']];
      for (const [re, tm] of parts) { if (re.test(t)) { take(re, () => { r.time = tm; }); break; } }
    }
    }
    // štítek, seznam, důležité
    r.tags = [];
    t = t.replace(/(^|\s)#([\p{L}\p{N}_-]+)/gu, (m0, a, tg) => { r.tags.push(tg); return ' '; });
    take(/(^|\s)@([\p{L}\p{N}_-]+)/u, m => { r.listName = m[2]; });
    take(/(^|\s)!+(?=\s|$)/, () => { r.important = true; });
    t = t.replace(/(^|\s)!(?=\S)/, () => { r.important = true; return ' '; });
    // výsledný název
    let title = t.replace(/\s+/g, ' ').trim().replace(/^[,.;:-]+\s*|\s*[,;:-]+$/g, '');
    r.title = title ? cap(title) : '';
    if (r.repeat && !r.due) r.due = r.repeatDays ? nextDue({ due: addDays(td, -1), repeat: '1w', repeatDays: r.repeatDays }) : td;
    const nk = x => normTxt(x).replace(/\s+/g, '');
    r.tags = r.tags.reduce(addTagTo, []);
    if (r.listName) {
      const l = db.lists.find(x => nk(x.name) === nk(r.listName)) || db.lists.find(x => nk(x.name).startsWith(nk(r.listName)));
      r.list = l ? l.id : ''; r.listLabel = l ? l.name : cap(r.listName); r.newList = !l;
    }
    if (r.due) r.found.push([IC.cal, (diffDays(td, r.due) <= 1 && diffDays(td, r.due) >= 0 ? dueLabel(r.due) + ' · ' : '') + fmtShort(r.due), 'blue']);
    if (r.time) r.found.push([IC.clock, r.time, 'blue']);
    if (r.repeat) r.found.push([IC.repeat, r.repeatDays ? daysLabel(r.repeatDays) : repeatLabel(r.repeat), 'blue']);
    r.tags.forEach(tg => r.found.push([IC.tag, tg, 'warn']));
    if (r.listName) r.found.push([IC.list, r.listLabel + (r.newList ? ' (nový)' : ''), 'ok']);
    if (r.important) r.found.push(['<b>!</b>', 'Důležité', 'red']);
    return r;
  }
  function smartHTML(p) {
    if (!p.found.length) return '';
    return '<span class="sug-lbl">Rozpoznáno z textu</span><div class="chips wrap">' + p.found.map(f => '<span class="rchip ' + f[2] + '">' + f[0] + esc(f[1]) + '</span>').join('') + '</div>' +
      '<div class="smart-title"><small>Uloží se jako</small><b>' + esc(p.title || '…') + '</b></div>';
  }

  /* ---------- Spodní panel: nová položka ---------- */
  function openSheet(pre) {
    pre = pre || {};
    const st = {
      type: pre.type || (route().name === 'napady' ? 'napad' : route().name === 'povinnosti' ? 'povinnost' : 'ukol'),
      title: pre.title || '', note: pre.note || '', list: pre.list || '', tags: (pre.tags || []).slice(),
      when: 'dnes', date: today(), repeat: '', important: !!pre.important, convertId: pre.convertId || null,
      kind: pre.kind || 'serial', zdate: pre.due || today(), ztime: '', place: '', where: '', rec: '', tickets: '', tcount: '',
      tmdb: null, seasons: null, tmdbRes: [], tmdbState: ''
    };
    if (st.type === 'povinnost') st.repeat = '1m';
    if (st.type === 'napad') st.when = 'zadny';
    else if (pre.due) { st.when = pre.due === today() ? 'dnes' : 'datum'; st.date = pre.due; }
    const root = $('#sheetRoot');
    const close = () => {
      root.innerHTML = '';
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', close);
      document.body.classList.remove('sheet-open');
      if (window.visualViewport) { visualViewport.removeEventListener('resize', fitSheet); visualViewport.removeEventListener('scroll', fitSheet); }
    };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', close);
    document.body.classList.add('sheet-open');
    if (window.visualViewport) { visualViewport.addEventListener('resize', fitSheet); visualViewport.addEventListener('scroll', fitSheet); }
    fitSheet();

    function whenDate() {
      const td = today();
      if (st.when === 'dnes') return td;
      if (st.when === 'zitra') return addDays(td, 1);
      if (st.when === 'tyden') { const dow = toDate(td).getDay(); return addDays(td, dow === 0 ? 0 : 7 - dow); }
      if (st.when === 'datum') return st.date;
      return '';
    }
    function zSheetBody() {
      const ev = st.kind === 'koncert' || st.kind === 'akce';
      let h = '<div class="kindpick" role="radiogroup" aria-label="Druh">' + Object.keys(KINDS).map(k =>
        '<button type="button" role="radio" aria-checked="' + (st.kind === k) + '" class="' + (st.kind === k ? 'on' : '') + '" data-s="kind" data-v="' + k + '">' + KIND_IC[k] + '<span>' + KINDS[k] + '</span></button>').join('') + '</div>';
      h += '<div><label class="lbl" id="shNameLbl" for="shName">' + zNameLbl() + '</label>' +
        '<div class="name-wrap' + (ev ? ' has-cam' : '') + '" id="nameWrap"><input id="shName" class="inp" value="' + esc(st.title) + '" autocomplete="off" autocorrect="off" enterkeyhint="done" placeholder="' + zNamePh() + '">' +
        '<label class="cam-btn" aria-label="Vyplnit z fotky plakátu">' + IC.camera + '<input id="posterFile" type="file" accept="image/*" hidden></label></div>' +
        '<div id="posterBox" class="poster-box">' + posterBoxHTML() + '</div>' +
        '<div id="tmdbBox" class="tmdb-box">' + (ev ? '' : tmdbBoxHTML()) + '</div></div>';
      return h + '<div id="zFields">' + zFieldsHTML() + '</div>';
    }
    const zIsEv = () => st.kind === 'koncert' || st.kind === 'akce';
    function posterBoxHTML() {
      if (!zIsEv()) return '';
      if (st.ocr === 'busy') return '<div class="pb-row"><span class="spin"></span><span>' + esc(st.ocrMsg || 'Čtu plakát…') + '</span></div>';
      if (st.ocr === 'err') return '<div class="pb-row err">' + esc(st.ocrMsg) + '</div>';
      if (st.ocr === 'ok') return '<div class="pb-row ok">' + (st.posterUrl ? '<img src="' + st.posterUrl + '" alt="">' : '') + '<span><b>Vyplněno z plakátu</b><small>' + esc(st.ocrMsg) + '</small></span></div>';
      return '';
    }
    async function readPoster(file) {
      st.ocr = 'busy'; st.ocrMsg = 'Čtu plakát…'; st.posterBlob = file;
      try { st.posterUrl = URL.createObjectURL(file); } catch (e) { st.posterUrl = ''; }
      const pb = () => { const b = $('#posterBox'); if (b) b.innerHTML = posterBoxHTML(); };
      pb();
      try {
        const r = await ocrPoster(file, m => { st.ocrMsg = m; pb(); });
        const f = parsePoster(r, await loadObce());
        readInputs();
        const got = [];
        if (f.title) { st.title = f.title; got.push('název'); }
        if (f.date) { st.zdate = f.date; got.push('datum'); }
        if (f.time) { st.ztime = f.time; got.push('čas'); }
        if (f.place) { st.place = f.place; got.push('místo'); }
        if (f.text && !st.note.includes(f.text)) st.note = (st.note ? st.note + '\n\n' : '') + f.text;
        st.ocr = got.length ? 'ok' : 'err';
        st.ocrMsg = got.length ? 'Načteno: ' + got.join(', ') + '. Zkontroluj, prosím.' : 'Na fotce jsem nic nepřečetl. Zkus ji vyfotit rovně a ostřeji.';
        const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
        set('shName', st.title); set('zDate', st.zdate); set('zTime', st.ztime); set('zPlace', st.place); set('shNote', st.note);
      } catch (err) {
        st.ocr = 'err'; st.ocrMsg = navigator.onLine === false ? 'Poprvé je potřeba internet – stáhne se čeština pro čtení textu.' : 'Plakát se nepodařilo přečíst. Zkus to znovu.';
      }
      pb();
    }
    const zNameLbl = () => zIsEv() ? 'Název akce' : st.kind === 'serial' ? 'Název seriálu' : 'Název filmu';
    const zNamePh = () => zIsEv() ? 'např. Vánoční koncert' : 'začni psát – nabídnu z databáze';
    function zFieldsHTML() {
      const ev = zIsEv();
      let h = '';
      if (ev) {
        h += '<div class="box">' +
          field(IC.cal, 'Datum', 'zDate', '<input id="zDate" type="date" value="' + esc(st.zdate) + '">') +
          field(IC.clock, 'Čas', 'zTime', '<input id="zTime" type="time" value="' + esc(st.ztime) + '">') +
          field(IC.pin, 'Kde', 'zPlace', '<input id="zPlace" value="' + esc(st.place) + '" placeholder="město, obec" autocomplete="off" autocorrect="off">') +
          '<div id="placeSugSh" class="place-sug"></div>' +
          field(IC.ticket, 'Vstupenky', 'zTix', '<select id="zTix">' + [['', '—'], ['koupit', 'Koupit'], ['koupeno', 'Koupeno']].map(o => '<option value="' + o[0] + '"' + (st.tickets === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>') +
          (st.tickets === 'koupeno' ? field('', 'Počet lístků', 'zCount', '<input id="zCount" type="number" inputmode="numeric" min="1" value="' + esc(st.tcount) + '" placeholder="2">') : '') +
          '</div>';
      } else {
        h += '<div class="box">' +
          '<div class="field-block wherebox"><span class="lbl">' + IC.tv + 'Kde se dívat</span>' + whereBoxHTML(st.where, 'zWhere', 'data-s="wdel"') +
          '<div id="whereSugSh" class="tag-sug">' + whereSuggest('', 'data-s="wadd"', st.where, st.prov) + '</div></div>' +
          field(IC.user, 'Doporučil(a)', 'zRec', '<input id="zRec" value="' + esc(st.rec) + '" placeholder="kdo to doporučil" autocomplete="off">') +
          '</div>';
      }
      return h;
    }
    function tmdbBoxHTML() {
      if (st.tmdb) {
        return '<div class="tmdb-pick">' + posterHTML(st.tmdb.poster, 'w92') + '<span><b>' + esc(st.title) + '</b><small>' + esc([st.tmdb.year, st.tmdb.orig && st.tmdb.orig !== st.title ? st.tmdb.orig : '', st.seasons ? st.seasons.length + ' ' + pl(st.seasons.length, 'řada', 'řady', 'řad') : (st.tmdb.type === 'tv' ? 'načítám řady…' : '')].filter(Boolean).join(' · ')) + '</small></span>' +
          '<button type="button" class="icon-btn" data-s="tmdbclear" aria-label="Zrušit výběr">' + IC.x + '</button></div>';
      }
      if (st.tmdbState === 'loading') return '<div class="tmdb-msg">Hledám…</div>';
      if (st.tmdbState === 'error') return '<div class="tmdb-msg">Databázi filmů se nepodařilo načíst. Název se uloží, jak ho píšeš.</div>';
      if (st.tmdbState === 'none') return '<div class="tmdb-msg">Nic nenalezeno – uloží se, jak píšeš.</div>';
      if (!st.tmdbRes.length) return '';
      return st.tmdbRes.map((r, k) => '<button type="button" class="tmdb-it" data-s="tmdbpick" data-i="' + k + '">' + posterHTML(r.poster, 'w92') +
        '<span><b>' + esc(r.title) + '</b><small>' + esc([r.year, r.type === 'tv' ? 'seriál' : 'film', r.orig && r.orig !== r.title ? r.orig : ''].filter(Boolean).join(' · ')) + '</small></span></button>').join('') +
        '<div class="tmdb-attr">Data: TMDB</div>';
    }
    let tmdbTimer = null, tmdbSeq = 0;
    function tmdbLookup(q) {
      clearTimeout(tmdbTimer);
      if (st.type !== 'zabava' || st.tmdb || !(st.kind === 'serial' || st.kind === 'film')) return;
      const qq = parseSmart(q, { lite: true }).title.trim();
      if (qq.length < 2) { st.tmdbRes = []; st.tmdbState = ''; const b = $('#tmdbBox'); if (b) b.innerHTML = tmdbBoxHTML(); return; }
      tmdbTimer = setTimeout(async () => {
        const my = ++tmdbSeq;
        st.tmdbState = 'loading'; { const b = $('#tmdbBox'); if (b && !st.tmdbRes.length) b.innerHTML = tmdbBoxHTML(); }
        try {
          const res = await tmdbSearch(qq, st.kind);
          if (my !== tmdbSeq) return;
          st.tmdbRes = res; st.tmdbState = res.length ? '' : 'none';
        } catch (e) { if (my !== tmdbSeq) return; st.tmdbRes = []; st.tmdbState = 'error'; }
        const b = $('#tmdbBox'); if (b) b.innerHTML = tmdbBoxHTML();
      }, 350);
    }
    function draw(focusTitle) {
      const isIdea = st.type === 'napad';
      const whenOpts = [['dnes', 'Dnes'], ['zitra', 'Zítra'], ['tyden', 'Do neděle'], ['datum', 'Vybrat datum'], ['zadny', 'Bez termínu']];
      // překreslení (štítek, volba…) bez animace a bez skoku nahoru
      const prev = root.querySelector('.sheet');
      const again = !!prev, keepTop = prev ? prev.scrollTop : 0;
      const stc = again ? ' static' : '';
      root.innerHTML =
        '<div class="sheet-backdrop' + stc + '" data-s="close"></div>' +
        '<section class="sheet' + stc + '" role="dialog" aria-modal="true" aria-labelledby="shTitle">' +
        '<div class="sheet-head"><h2 id="shTitle" class="sheet-h ' + st.type + '">' + TYPE_IC[st.type] + (st.convertId ? 'Převést na úkol' : NOVY[st.type]) + '</h2>' +
        '<button type="button" class="back" data-s="close" style="padding:0">Zrušit</button></div>' +
        (st.type === 'zabava' ? zSheetBody() : '<div><label class="lbl" for="shName">' + (isIdea ? 'Co tě napadlo' : st.type === 'povinnost' ? 'Jaká povinnost' : 'Co je potřeba udělat') + '</label><input id="shName" class="inp" value="' + esc(st.title) + '" autocomplete="off" enterkeyhint="done" placeholder="např. zítra v 9 zavolat #dům !">' +
        '<div class="qbar" role="toolbar" aria-label="Vložit do textu">' +
        '<button type="button" class="qb" data-ins="#"><b>#</b>štítek</button>' +
        '<button type="button" class="qb" data-ins="@"><b>@</b>seznam</button>' +
        '<button type="button" class="qb imp" data-ins="!"><b>!</b>důležité</button></div>' +
        '<div id="qsug" class="qsug"></div>' +
        '<div id="smartBox" class="smart-box">' + smartHTML(parseSmart(st.title)) + '</div></div>' +
        (isIdea ? '' : '<div><span class="lbl">Kdy</span><div class="chips wrap">' + whenOpts.map(w => '<button type="button" class="chip blue' + (st.when === w[0] ? ' on' : '') + '" data-s="when" data-v="' + w[0] + '">' + w[1] + '</button>').join('') + '</div>' +
          (st.when === 'datum' ? '<label class="sr" for="shDate">Datum</label><input id="shDate" type="date" class="inp" style="margin-top:10px" value="' + st.date + '">' : '') + '</div>') +
        '') +
        (st.type === 'zabava' ? '' : '<div class="box">' +
        field('<b class="imp-ic">!</b>', 'Důležité', 'shImp', '<button type="button" id="shImp" class="switch" role="switch" aria-checked="' + st.important + '" data-s="imp"></button>') +
        (!isIdea && st.type !== 'zabava' ? field(IC.repeat, 'Opakovat', 'shRep', '<select id="shRep">' + REPEATS.map(r => '<option value="' + r[0] + '"' + (r[0] === st.repeat ? ' selected' : '') + '>' + r[1] + '</option>').join('') + '</select>') : '') +
        field(IC.list, 'Seznam', 'shList', '<select id="shList"><option value="">Žádný</option>' + db.lists.map(l => '<option value="' + l.id + '"' + (l.id === st.list ? ' selected' : '') + '>' + esc(l.name) + '</option>').join('') + NEW_LIST_OPT + '</select>') +
        '<div class="field-block tagbox" style="border-bottom:none">' + IC.tag + tagBoxHTML(st.tags, 'shTag', 'data-s="tagdel"') + '</div>' +
        '</div>' +
        '<div id="tagSugSh" class="tag-sug">' + tagSuggest('', 'data-s="tagpick"', st.tags) + '</div>') +
        '<div><label class="lbl" for="shNote">Poznámka</label><textarea id="shNote" class="inp" placeholder="Nepovinné…">' + esc(st.note) + '</textarea></div>' +
        '<button type="button" class="btn fab-save ' + st.type + '" data-s="save">' + IC.check + 'Uložit</button></section>';
      const name = $('#shName');
      if (again) root.querySelector('.sheet').scrollTop = keepTop;
      if (focusTitle) { name.focus(); }
    }
    function readInputs() {
      const g = id => document.getElementById(id);
      if (g('shName')) st.title = g('shName').value;
      if (g('shNote')) st.note = g('shNote').value;
      if (g('shList')) st.list = g('shList').value;
      if (g('shTag') && g('shTag').value.trim()) { st.tags = addTagTo(st.tags, g('shTag').value); g('shTag').value = ''; }
      if (g('shRep')) st.repeat = g('shRep').value;
      if (g('shDate') && g('shDate').value) st.date = g('shDate').value;
      if (g('zDate')) st.zdate = g('zDate').value;
      if (g('zTime')) st.ztime = g('zTime').value;
      if (g('zPlace')) st.place = g('zPlace').value.trim();
      if (g('zTix')) st.tickets = g('zTix').value;
      if (g('zCount')) st.tcount = g('zCount').value;
      if (g('zWhere') && g('zWhere').value.trim()) { st.where = addWhere(st.where, pickWhere(g('zWhere').value, st.prov)); g('zWhere').value = ''; }
      if (g('zRec')) st.rec = g('zRec').value.trim();
    }
    function doSave() {
      readInputs();
      const title = st.title.trim();
      if (!title) { $('#shName').focus(); toast('Napiš název'); return; }
      const p = st.type === 'zabava' ? {} : parseSmart(title);
      if (st.type === 'zabava') {
        const ev = st.kind === 'koncert' || st.kind === 'akce';
        const nz = newItem({
          type: 'zabava', kind: st.kind, title: title, note: st.note.trim(), list: '',
          tags: [], important: false,
          due: ev ? st.zdate : '', time: ev ? st.ztime : '', place: ev ? st.place : '', tickets: ev ? st.tickets : '', tcount: ev ? st.tcount : '',
          where: ev ? '' : st.where, rec: ev ? '' : st.rec, tmdb: st.tmdb, seasons: st.seasons, season: 1, ep: 0, rating: 0
        });
        db.items.push(nz);
        if (ev && st.posterBlob) { const pid = uid(); nz.poster = pid; fPut(pid, st.posterBlob).catch(() => { delete nz.poster; save(); }); }
        if (st.convertId) db.items = db.items.filter(i => i.id !== st.convertId);
        save(); close();
        if (ev && st.tickets === 'koupeno') { location.hash = '#/detail/' + nz.id; toast('Přidej vstupenky – obrázek, PDF nebo QR kód'); }
        else { toast(KINDS[st.kind] + ' přidán' + (st.kind === 'akce' ? 'a' : '')); location.hash = '#/zabava'; }
        render();
        return;
      }
      let due = st.type === 'napad' ? '' : whenDate();
      if (p.due) due = p.due;
      if (p.listName && p.newList) {
        const l = { id: uid(), name: p.listLabel, color: LIST_COLORS[db.lists.length % LIST_COLORS.length] };
        db.lists.push(l); p.list = l.id;
      }
      const data = {
        type: st.type, title: p.title || title, note: st.note.trim(), list: p.listName ? p.list : st.list, due,
        time: p.time || '', tags: (p.tags || []).reduce(addTagTo, st.tags.slice()), important: st.important || !!p.important,
        repeat: st.type !== 'napad' && due ? (p.repeat || st.repeat) : '', repeatDays: p.repeatDays || []
      };
      if (st.convertId) {
        const it = byId(st.convertId);
        if (it) { Object.assign(it, data, { updated: Date.now() }); }
        toast('Převedeno na ' + TYPES[st.type].toLowerCase());
      } else {
        db.items.push(newItem(data));
        toast(TYPES[st.type] + ' přidán' + (st.type === 'povinnost' ? 'a' : ''));
      }
      save(); close(); render();
    }
    /* Vkládání #, @, ! bez zavření klávesnice */
    const keepFocus = e => {
      if (e.target.closest('[data-ins], [data-insv]')) e.preventDefault();
      // přepnutí druhu (seriál/film/koncert/akce) nesmí schovat klávesnici
      else if (e.target.closest('[data-s="kind"]') && document.activeElement && document.activeElement.id === 'shName') e.preventDefault();
    };
    root.onpointerdown = keepFocus;
    root.onmousedown = keepFocus;
    const TOKEN = /(^|\s)([#@])([\p{L}\p{N}_-]*)$/u;
    function refreshSmart() {
      const inp = $('#shName'); if (!inp) return;
      const box = $('#smartBox'); if (box) box.innerHTML = smartHTML(parseSmart(inp.value, { lite: st.type === 'zabava' }));
      const sug = $('#qsug'); if (!sug) return;
      const m = inp.value.slice(0, inp.selectionStart).match(TOKEN);
      if (!m) { sug.innerHTML = ''; return; }
      const nk = x => normTxt(x).replace(/\s+/g, '');
      const pool = m[2] === '#' ? allTags() : db.lists.map(l => l.name);
      const opts = pool.filter(x => nk(x).startsWith(nk(m[3]))).slice(0, 10);
      sug.innerHTML = opts.length
        ? opts.map(o => '<button type="button" class="chip sm" data-insv="' + esc(o) + '">' + (m[2] === '#' ? IC.tag : IC.list) + esc(o) + '</button>').join('')
        : '<span class="qhint">' + (m[2] === '#' ? 'Napiš nový štítek – uloží se' : 'Napiš název – nový seznam se založí') + '</span>';
    }
    function insertAtCursor(txt) {
      const inp = $('#shName'); if (!inp) return;
      const p = inp.selectionStart ?? inp.value.length, before = inp.value.slice(0, p), after = inp.value.slice(inp.selectionEnd ?? p);
      const sp = before && !/\s$/.test(before) ? ' ' : '';
      inp.value = before + sp + txt + after;
      const c = (before + sp + txt).length;
      inp.focus(); inp.setSelectionRange(c, c);
      st.title = inp.value; refreshSmart();
    }
    function completeToken(name) {
      const inp = $('#shName'); if (!inp) return;
      const p = inp.selectionStart ?? inp.value.length, before = inp.value.slice(0, p), after = inp.value.slice(p);
      const m = before.match(TOKEN); if (!m) return;
      const head = before.slice(0, before.length - m[2].length - m[3].length);
      const ins = m[2] + name.replace(/\s+/g, '') + ' ';
      inp.value = head + ins + after.replace(/^\s+/, '');
      const c = (head + ins).length;
      inp.focus(); inp.setSelectionRange(c, c);
      st.title = inp.value; refreshSmart();
    }
    root.onkeyup = e => { if (e.target.id === 'shName') refreshSmart(); };
    root.onclick = e => {
      const ins = e.target.closest('[data-ins]');
      if (ins) { insertAtCursor(ins.dataset.ins === '!' ? '! ' : ins.dataset.ins); return; }
      const insv = e.target.closest('[data-insv]');
      if (insv) { completeToken(insv.dataset.insv); return; }
      const b = e.target.closest('[data-s]'); if (!b) return;
      const a = b.dataset.s;
      if (a === 'placepick') { const pi = $('#zPlace'); if (pi) pi.value = b.dataset.v; st.place = b.dataset.v; const sg = $('#placeSugSh'); if (sg) sg.innerHTML = ''; return; }
      if (a === 'close') return close();
      if (a === 'save') return doSave();
      readInputs();
      if (a === 'type') {
        st.type = b.dataset.v;
        if (st.type === 'napad') st.when = 'zadny';
        else if (st.when === 'zadny' && st.type === 'povinnost') st.when = 'dnes';
      }
      if (a === 'when') st.when = b.dataset.v;
      if (a === 'kind') {
        // jen dílčí překreslení – pole s názvem zůstane, klávesnice ani obrazovka neposkočí
        st.kind = b.dataset.v; st.tmdb = null; st.seasons = null; st.tmdbRes = []; st.tmdbState = '';
        root.querySelectorAll('[data-s="kind"]').forEach(k => { const on = k.dataset.v === st.kind; k.classList.toggle('on', on); k.setAttribute('aria-checked', on); });
        const lb = $('#shNameLbl'); if (lb) lb.textContent = zNameLbl();
        const n = $('#shName'); if (n) n.placeholder = zNamePh();
        const tb = $('#tmdbBox'); if (tb) tb.innerHTML = zIsEv() ? '' : tmdbBoxHTML();
        const nw = $('#nameWrap'); if (nw) nw.classList.toggle('has-cam', zIsEv());
        const pbx = $('#posterBox'); if (pbx) pbx.innerHTML = posterBoxHTML();
        const zf = $('#zFields'); if (zf) zf.innerHTML = zFieldsHTML();
        if (!zIsEv()) tmdbLookup(st.title);
        return;
      }
      if (a === 'tmdbclear') { st.tmdb = null; st.seasons = null; draw(false); tmdbLookup(st.title); return; }
      if (a === 'tmdbpick') {
        const r = st.tmdbRes[+b.dataset.i]; if (!r) return;
        st.tmdb = { id: r.id, type: r.type, poster: r.poster, year: r.year, orig: r.orig }; st.prov = null;
        tmdbProviders(st.tmdb).then(pv => { if (st.tmdb && st.tmdb.id === r.id) { st.prov = pv; st.tmdb.prov = pv; const bx = $('#whereSugSh'); if (bx) bx.innerHTML = whereSuggest($('#zWhere') ? $('#zWhere').value : '', 'data-s="wadd"', st.where, pv); } }).catch(() => {});
        st.title = r.title; st.tmdbRes = [];
        if (!st.note && r.overview) st.note = r.overview;
        if (r.type === 'tv') {
          tmdbTv(r.id).then(se => { if (st.tmdb && st.tmdb.id === r.id) { st.seasons = se; const bx = $('#tmdbBox'); if (bx) bx.innerHTML = tmdbBoxHTML(); } }).catch(() => {});
        }
      }
      if (a === 'imp') st.important = !st.important;
      if (a === 'tagpick') st.tags = addTagTo(st.tags, b.dataset.v);
      if (a === 'tagdel') st.tags = st.tags.filter(t => t !== b.dataset.v);
      if (a === 'wadd') { const wi = $('#zWhere'); if (wi) wi.value = ''; readInputs(); st.where = addWhere(st.where, b.dataset.v); }
      if (a === 'wdel') st.where = delWhere(st.where, b.dataset.v);
      draw(false);
    };
    root.oninput = e => {
      if (e.target.id === 'shName') { refreshSmart(); if (st.type === 'zabava') { if (st.tmdb && e.target.value !== st.title) { st.tmdb = null; st.seasons = null; } tmdbLookup(e.target.value); } }
      if (e.target.id === 'zTix') { readInputs(); draw(false); }
      if (e.target.id === 'zPlace') showPlaceSug(e.target, 'placeSugSh', 'data-s="placepick"');
      if (e.target.id === 'zWhere') { const box = $('#whereSugSh'); if (box) box.innerHTML = whereSuggest(e.target.value, 'data-s="wadd"', st.where, st.prov); }
      if (e.target.id === 'shTag') { const box = $('#tagSugSh'); if (box) box.innerHTML = tagSuggest(e.target.value, 'data-s="tagpick"', st.tags); }
    };
    root.onchange = e => {
      if (e.target.id === 'posterFile') { const f = e.target.files[0]; e.target.value = ''; if (f) readPoster(f); return; }
      if (e.target.id === 'shList' && e.target.value === '__new') {
        readInputs();
        st.list = promptNewList();
        draw(false);
      }
    };
    root.onkeydown = e => {
      if (e.key === 'Enter' && e.target.id === 'zWhere') {
        e.preventDefault();
        if (e.target.value.trim()) { readInputs(); draw(false); const n = $('#zWhere'); if (n) n.focus(); } else e.target.blur();
        return;
      }
      if (e.key === 'Enter' && e.target.id === 'shTag') {
        e.preventDefault();
        if (e.target.value.trim()) { readInputs(); draw(false); const n = $('#shTag'); if (n) n.focus(); }
        return;
      }
      if (e.key === 'Enter' && e.target.id === 'shName') { e.preventDefault(); doSave(); }
    };
    draw(true);
  }

  /* ================= MÍSTA: našeptávač měst a obcí ================= */
  let obceP = null, placeSeq = 0;
  function loadObce() {
    return obceP || (obceP = fetch('obce.json').then(r => r.json()).then(d => {
      const cnt = {}; d.m.forEach(x => { cnt[x[0]] = (cnt[x[0]] || 0) + 1; });
      return d.m.map(x => ({ n: x[0], o: d.o[x[1]], k: normTxt(x[0]), dup: cnt[x[0]] > 1 }));
    }).catch(() => { obceP = null; return []; }));
  }
  async function placeSugHTML(val, attr) {
    const cut = val.lastIndexOf(',');
    const pre = cut >= 0 ? val.slice(0, cut + 1) + ' ' : '';
    const q = normTxt(val.slice(cut + 1).trim());
    if (q.length < 2) return '';
    const used = [];
    db.items.forEach(i => { if (i.place && !used.includes(i.place) && normTxt(i.place).includes(normTxt(val.trim())) && i.place !== val.trim()) used.push(i.place); });
    const all = await loadObce();
    // pořadí: přesná shoda, okresní města, začátek názvu, pak kratší názvy
    const seat = x => x.o === x.n || x.o === x.n + '-město';
    const score = x => (x.k === q ? 0 : 4) + (seat(x) ? 0 : 2) + (x.k.startsWith(q) ? 0 : 1);
    const hits = all.filter(x => x.k.startsWith(q) || x.k.includes(' ' + q) || x.k.includes('-' + q))
      .sort((a, b) => score(a) - score(b) || a.n.length - b.n.length || a.n.localeCompare(b.n, 'cs'))
      .slice(0, 8);
    const btn = (v, main, sub) => '<button type="button" class="psug" ' + attr + ' data-v="' + esc(v) + '">' + IC.pin + '<span><b>' + esc(main) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span></button>';
    return used.slice(0, 3).map(p => btn(p, p, 'už použité')).join('') +
      hits.map(x => btn(pre + (x.dup ? x.n + ', okres ' + x.o : x.n), pre + x.n, 'okres ' + x.o)).join('');
  }
  function showPlaceSug(inp, boxId, attr) {
    const my = ++placeSeq;
    placeSugHTML(inp.value, attr).then(h => { if (my !== placeSeq) return; const bx = document.getElementById(boxId); if (bx) bx.innerHTML = h; });
  }
  document.addEventListener('focusout', e => {
    if (e.target.id === 'zPlace' || e.target.id === 'zPlaceD') {
      const id = e.target.id === 'zPlace' ? 'placeSugSh' : 'placeSugD';
      setTimeout(() => { placeSeq++; const bx = document.getElementById(id); if (bx) bx.innerHTML = ''; }, 300);
    }
  });

  /* ================= VSTUPENKY: obrázek, PDF, QR kód (soubory v IndexedDB) ================= */
  function fdb() {
    return new Promise((res, rej) => { const r = indexedDB.open('ukoly-files', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  }
  async function fdo(mode, fn) {
    const d = await fdb();
    return new Promise((res, rej) => { const tx = d.transaction('f', mode); const out = fn(tx.objectStore('f')); tx.oncomplete = () => res(out && out.result); tx.onerror = () => rej(tx.error); });
  }
  const fPut = (id, blob) => fdo('readwrite', s => s.put(blob, id));
  const fGet = id => fdo('readonly', s => s.get(id));
  const fDel = id => fdo('readwrite', s => s.delete(id));
  const fUrls = {};
  async function fUrl(id) { if (fUrls[id]) return fUrls[id]; const b = await fGet(id); return b ? (fUrls[id] = URL.createObjectURL(b)) : ''; }
  const scripts = {};
  const loadScript = src => scripts[src] || (scripts[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { delete scripts[src]; rej(new Error(src)); }; document.head.appendChild(s); }));
  async function qrSvg(text, cell) {
    await loadScript('lib/qrcode.js');
    window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8'];
    const q = window.qrcode(0, 'M'); q.addData(text); q.make();
    return q.createSvgTag({ cellSize: cell || 4, margin: 2, scalable: true });
  }
  function tixCardHTML(it) {
    const list = it.tix || [];
    const lbl = t => t.t === 'qr' ? 'QR kód' : t.t === 'pdf' ? (t.name || 'PDF') : 'Obrázek';
    return '<section class="card tixcard"><h2 class="card-title"><span>Vstupenky</span><span>' + (list.length || '') + '</span></h2>' +
      (list.length ? '<div class="tix-list">' + list.map(t => '<button type="button" class="tix-it" data-act="tixopen" data-v="' + t.id + '">' +
        (t.t === 'img' ? '<img alt="" data-fid="' + t.id + '">' : t.t === 'qr' ? '<span class="tix-qr" data-qr="' + esc(t.text) + '">' + IC.qr + '</span>' : '<span class="tix-pdf">' + IC.doc + '<b>PDF</b></span>') +
        '<small>' + esc(lbl(t)) + '</small></button>').join('') + '</div>' : '<p class="empty" style="padding:2px 0 10px">Ulož si sem vstupenky – na místě je hned ukážeš.</p>') +
      '<div class="tix-add"><label class="btn-sm">' + IC.image + 'Obrázek / PDF<input id="tixFile" type="file" accept="image/*,application/pdf" multiple hidden></label>' +
      '<button type="button" class="btn-sm" data-act="tixscan">' + IC.qr + 'Naskenovat QR</button></div></section>';
  }
  function hydrateFiles() {
    document.querySelectorAll('img[data-fid]').forEach(im => fUrl(im.dataset.fid).then(u => { if (u) im.src = u; }));
    document.querySelectorAll('.tix-qr[data-qr]').forEach(el => qrSvg(el.dataset.qr, 2).then(svg => { el.innerHTML = svg; }).catch(() => {}));
  }
  async function addTixFiles(it, files) {
    it.tix = it.tix || [];
    for (const f of files) {
      const isPdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
      if (!isPdf && !/^image\//.test(f.type)) { toast('Tenhle soubor neumím – jen obrázek nebo PDF'); continue; }
      const id = uid();
      try { await fPut(id, f); } catch (err) { toast('Soubor se nepodařilo uložit'); continue; }
      it.tix.push({ id, t: isPdf ? 'pdf' : 'img', name: f.name || '' });
    }
    it.updated = Date.now(); save(); render();
  }
  function closeOverlay() { const o = $('#overlay'); if (o) o.remove(); document.body.classList.remove('sheet-open'); }
  async function openTix(it, fid) {
    const t = (it.tix || []).find(x => x.id === fid); if (!t) return;
    closeOverlay();
    const o = document.createElement('div'); o.id = 'overlay'; o.className = 'tixview' + (t.t === 'qr' ? ' light' : '');
    o.innerHTML = '<div class="tv-bar"><button type="button" class="tv-btn" data-tv="close">' + IC.x + 'Zavřít</button><span></span>' +
      (t.t !== 'qr' ? '<button type="button" class="tv-btn" data-tv="share" aria-label="Sdílet / otevřít">' + IC.share + '</button>' : '') +
      '<button type="button" class="tv-btn" data-tv="del" aria-label="Smazat">' + IC.trash + '</button></div><div class="tv-body"></div>';
    document.body.appendChild(o); document.body.classList.add('sheet-open');
    const body = o.querySelector('.tv-body');
    if (t.t === 'qr') {
      body.innerHTML = '<div class="tv-qr">' + await qrSvg(t.text, 8) + '</div><p class="tv-txt">' + linkify(t.text) + '</p>';
    } else {
      const u = await fUrl(t.id);
      body.innerHTML = t.t === 'img' ? '<img src="' + u + '" alt="Vstupenka">' : '<iframe src="' + u + '" title="Vstupenka PDF"></iframe>';
    }
    o.onclick = async e => {
      const b = e.target.closest('[data-tv]'); if (!b) return;
      const a = b.dataset.tv;
      if (a === 'close') closeOverlay();
      if (a === 'share') {
        const blob = await fGet(t.id); if (!blob) return;
        const file = new File([blob], t.name || (t.t === 'pdf' ? 'vstupenka.pdf' : 'vstupenka.jpg'), { type: blob.type });
        if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file] }).catch(() => {});
        else window.open(await fUrl(t.id), '_blank');
      }
      if (a === 'del') {
        if (!confirm('Smazat tuhle vstupenku?')) return;
        it.tix = it.tix.filter(x => x.id !== t.id); it.updated = Date.now(); save();
        if (t.t !== 'qr') fDel(t.id).catch(() => {});
        closeOverlay(); render(); toast('Vstupenka smazána');
      }
    };
  }
  async function scanQR(it) {
    closeOverlay();
    const o = document.createElement('div'); o.id = 'overlay'; o.className = 'tixview scan';
    o.innerHTML = '<div class="tv-bar"><button type="button" class="tv-btn" data-tv="close">' + IC.x + 'Zrušit</button></div>' +
      '<div class="tv-body"><video playsinline muted autoplay></video><div class="scan-frame"></div><p class="scan-msg">Namiř fotoaparát na QR kód vstupenky</p>' +
      '<label class="btn-sm light">' + IC.image + 'Načíst z fotky<input type="file" accept="image/*" hidden></label></div>';
    document.body.appendChild(o); document.body.classList.add('sheet-open');
    let stream = null, stop = false;
    const msg = o.querySelector('.scan-msg');
    const finish = text => {
      stop = true; if (stream) stream.getTracks().forEach(tr => tr.stop());
      closeOverlay();
      if (!text) return;
      if (navigator.vibrate) navigator.vibrate(60);
      it.tix = it.tix || []; it.tix.push({ id: uid(), t: 'qr', text }); it.updated = Date.now(); save(); render();
      toast('QR kód uložen');
    };
    o.onclick = e => { if (e.target.closest('[data-tv="close"]')) finish(''); };
    try { await loadScript('lib/jsQR.js'); } catch (err) { msg.textContent = 'Čtečku QR se nepodařilo načíst – zkus to s připojením k internetu.'; return; }
    const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
    const decode = (src, w, h) => {
      const sc = Math.min(1, 800 / Math.max(w, h)); cv.width = Math.round(w * sc); cv.height = Math.round(h * sc);
      cx.drawImage(src, 0, 0, cv.width, cv.height);
      const r = window.jsQR(cx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height, { inversionAttempts: 'attemptBoth' });
      return r && r.data ? r.data : '';
    };
    o.querySelector('input[type=file]').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const img = new Image();
      img.onload = () => { const t = decode(img, img.naturalWidth, img.naturalHeight); URL.revokeObjectURL(img.src); if (t) finish(t); else msg.textContent = 'Na fotce jsem QR kód nenašel. Zkus jinou nebo ho naskenuj fotoaparátem.'; };
      img.src = URL.createObjectURL(f);
    };
    const video = o.querySelector('video');
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      if (stop) { stream.getTracks().forEach(tr => tr.stop()); return; }
      video.srcObject = stream; await video.play();
    } catch (err) { msg.textContent = 'Fotoaparát není dostupný. Povol ho v nastavení, nebo načti QR z fotky.'; return; }
    const tick = () => {
      if (stop || !document.body.contains(o)) { if (stream) stream.getTracks().forEach(tr => tr.stop()); return; }
      if (video.readyState >= 2 && video.videoWidth) { const t = decode(video, video.videoWidth, video.videoHeight); if (t) return finish(t); }
      setTimeout(() => requestAnimationFrame(tick), 120);
    };
    tick();
  }

  /* ================= PLAKÁT → událost (rozpoznání textu v telefonu) ================= */
  let ocrW = null;
  async function ocrPoster(file, onMsg) {
    const bmp = await createImageBitmap(file);
    const sc = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * sc); cv.height = Math.round(bmp.height * sc);
    cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
    const png = await new Promise(r => cv.toBlob(r, 'image/png'));
    const img = new Uint8Array(await png.arrayBuffer());
    if (!ocrW) ocrW = new Worker('lib/ocr/ocr-worker.js');
    return new Promise((res, rej) => {
      ocrW.onmessage = e => { const d = e.data; if (d.progress) onMsg(d.progress); else if (d.error) { ocrW.terminate(); ocrW = null; rej(new Error(d.error)); } else res(d.tsv || []); };
      ocrW.onerror = e => { ocrW = null; rej(e); };
      ocrW.postMessage({ img }, [img.buffer]);
    });
  }
  const MES = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];
  const MES_N = ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'];
  function tsvLines(tsv) {
    const lines = {}, order = [];
    tsv.split('\n').forEach(r => {
      const c = r.split('\t'); if (c.length < 12 || c[0] !== '5') return;
      const w = c[11].trim(), conf = +c[10]; if (!w || conf < 35) return;
      const k = c[2] + '.' + c[3] + '.' + c[4];
      if (!lines[k]) { lines[k] = { w: [], h: 0, top: +c[7] }; order.push(k); }
      lines[k].w.push(w); lines[k].h = Math.max(lines[k].h, +c[9]);
    });
    return order.map(k => ({ t: lines[k].w.join(' ').replace(/\s+([,.:;])/g, '$1').trim(), h: lines[k].h, top: lines[k].top }))
      .filter(l => /\p{L}{3,}/u.test(l.t) || /\d{1,2}\s*[.:]\s*\d{1,2}/.test(l.t)).sort((a, b) => a.top - b.top);
  }
  function parsePoster(tsvs, obce) {
    // řádky textu s výškou písma; první průchod (rozvržení) má přednost, druhý doplní velké nápisy
    if (typeof tsvs === 'string') tsvs = [tsvs];
    const passes = tsvs.map(tsvLines);
    const main = passes[0] && passes[0].length ? passes[0] : (passes[1] || []);
    const L = main.slice();
    passes.slice(1).forEach(ps => ps.forEach(l => { if (!L.some(x => normTxt(x.t).includes(normTxt(l.t)))) L.push(l); }));
    const all = L.map(l => l.t).join('\n');
    const td = today(), y0 = +td.slice(0, 4);
    const pad = n => String(n).padStart(2, '0');
    const mk = (d, m, y) => {
      if (!(d >= 1 && d <= 31 && m >= 1 && m <= 12)) return '';
      if (!y) { y = y0; if (y + '-' + pad(m) + '-' + pad(d) < td) y++; }
      if (y < 100) y += 2000;
      return y + '-' + pad(m) + '-' + pad(d);
    };
    // datum
    let date = '', dateLine = -1;
    const nt = normTxt(all);
    L.forEach((l, i) => {
      if (date) return;
      const t = l.t;
      // tolerantní k chybám čtení: „15. 5- 2027“, „15,5.2027“, „2027-05-15“
      const iso = t.match(/(20\d{2})-(\d{1,2})-(\d{1,2})/);
      if (iso) { date = mk(+iso[3], +iso[2], +iso[1]); if (date) { dateLine = i; return; } }
      let m = t.match(/(\d{1,2})\s*[.\/,-]\s*(\d{1,2})\s*[.\/,-]\s*(\d{4}|\d{2})(?![\d:])/) || t.match(/(\d{1,2})\s*\.\s*(\d{1,2})\s*[.-](?!\s*\d)/);
      if (m) { date = mk(+m[1], +m[2], m[3] ? +m[3] : 0); if (date) dateLine = i; return; }
      const nl = normTxt(t);
      for (let mi = 0; mi < 12 && !date; mi++) {
        const re = new RegExp('(\\d{1,2})\\.?\\s*(' + normTxt(MES[mi]) + '|' + normTxt(MES_N[mi]) + ')\\b\\s*(\\d{4})?');
        const mm = nl.match(re);
        if (mm) { date = mk(+mm[1], mi + 1, mm[3] ? +mm[3] : 0); if (date) dateLine = i; }
      }
    });
    // čas – přednost „začátek“
    let time = '';
    const tm = l => { const m = l.match(/(?:^|[^\d])([01]?\d|2[0-3])\s*[:.]\s*([0-5]\d)(?!\d)(?!\s*(?:kč|czk|,-|\.-))/i) || l.match(/(?:^|\s)([01]?\d|2[0-3])\s*(?:h|hod\.?|hodin)(?:\s|$)/i); return m ? pad(+m[1]) + ':' + (m[2] || '00') : ''; };
    const startL = L.find(l => /začátek|zacatek|start|začíná/i.test(l.t) && tm(l.t));
    time = startL ? tm(startL.t.slice(startL.t.search(/začátek|zacatek|start|začíná/i))) || tm(startL.t) : '';
    if (!time) for (const l of L) { const t = tm(l.t.replace(/\d{1,2}\s*[.\/,-]\s*\d{1,2}\s*[.\/,-]\s*\d{2,4}/g, '')); if (t) { time = t; break; } }
    // město
    const byName = {};
    obce.forEach(x => { (byName[x.k] = byName[x.k] || []).push(x); });
    let city = null, cityLine = -1;
    L.forEach((l, i) => {
      const words = normTxt(l.t).replace(/[^\p{L}\d\s-]/gu, ' ').split(/\s+/).filter(Boolean);
      for (let n = 4; n >= 1; n--) for (let s = 0; s + n <= words.length; s++) {
        const k = words.slice(s, s + n).join(' ');
        if (k.length < 3 || !byName[k]) continue;
        const best = byName[k].find(x => x.o === x.n || x.o === x.n + '-město') || byName[k][0];
        const sc = (best.o === best.n || best.o === best.n + '-město' ? 3 : 0) + n + (byName[k].length === 1 ? 1 : 0);
        if (!city || sc > city.sc) { city = { x: best, sc, dup: byName[k].length > 1 }; cityLine = i; }
      }
    });
    if (city && city.sc < 3 && !/hala|klub|club|divadl|kulturn|dům|dum|sál|sal|amfite|arén|aren|stadion|náměstí|namesti|kostel|zámek|zamek|hrad|park|kino|music|centrum/i.test(L[cityLine].t)) city = null;
    const VENUE = /hala|klub|club|divadl|kulturn|\bdům\b|\bsál\b|amfite|arén|arena|stadion|náměstí|kostel|zámek|hrad|\bpark\b|kino|music|centrum|aula|areál|hospoda|pivovar|sokolovna/i;
    const vl = L.findIndex(l => VENUE.test(l.t) && !/vstupenk|předprodej|www\.|\.cz/i.test(l.t));
    let place = '';
    const cityName = city ? (city.dup && !(city.x.o === city.x.n || city.x.o === city.x.n + '-město') ? city.x.n + ', okres ' + city.x.o : city.x.n) : '';
    if (vl >= 0) {
      place = L[vl].t.replace(/[|•·]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (cityName && !normTxt(place).includes(normTxt(city.x.n))) place += ', ' + cityName;
      else if (cityName) place = place.replace(new RegExp('\\s*' + city.x.n + '\\s*$', 'i'), '').trim().replace(/,$/, '') + ', ' + cityName;
    } else place = cityName;
    // název – největší písmo, mimo datum/čas/místo
    const skip = new Set([dateLine, cityLine, vl]);
    const cand = L.map((l, i) => ({ l, i })).filter(o => !skip.has(o.i) && !/^\W*$/.test(o.l.t) && !/vstupenk|předprodej|kč\b|www|\.cz|začátek|vstup od/i.test(o.l.t));
    cand.sort((a, b) => b.l.h - a.l.h);
    let title = '';
    if (cand.length) {
      const top = cand[0];
      title = top.l.t;
      const nx = cand.find(o => o !== top && Math.abs(o.i - top.i) === 1 && o.l.h >= top.l.h * 0.75);
      if (nx) title = nx.i < top.i ? nx.l.t + ' ' + title : title + ' ' + nx.l.t;
      if (title === title.toUpperCase() && title.length > 3) title = title.charAt(0) + title.slice(1).toLowerCase();
    }
    return { title, date, time, place, text: L.slice().sort((a, b) => a.top - b.top).map(l => l.t).join('\n') };
  }
  function openImage(fid) {
    closeOverlay();
    const o = document.createElement('div'); o.id = 'overlay'; o.className = 'tixview';
    o.innerHTML = '<div class="tv-bar"><button type="button" class="tv-btn" data-tv="close">' + IC.x + 'Zavřít</button></div><div class="tv-body"><img alt="Plakát"></div>';
    document.body.appendChild(o); document.body.classList.add('sheet-open');
    fUrl(fid).then(u => { const im = o.querySelector('img'); if (im && u) im.src = u; });
    o.onclick = e => { if (e.target.closest('[data-tv="close"]')) closeOverlay(); };
  }

  /* ---------- Události ---------- */
  document.addEventListener('click', e => {
    const p = e.target;
    if (p.matches && p.matches('input[type="date"], input[type="time"]') && p.showPicker) { try { p.showPicker(); } catch (err) { /* iOS si poradí samo */ } }
    if (Date.now() < suppressClick) { e.preventDefault(); e.stopPropagation(); return; }
    if (e.target.closest('a.lnk')) return;
    const b = e.target.closest('[data-act]');
    if (!b || !$('#view').contains(b)) return;
    const a = b.dataset.act, id = b.dataset.id;
    const it = id ? byId(id) : null;
    switch (a) {
      case 'toggle': toggleDone(id); break;
      case 'open': location.hash = '#/detail/' + id; break;
      case 'back': goBack(); break;
      case 'filter': dnesFilter = b.dataset.v; if (route().name === 'dnes') { e.preventDefault(); render(); } break;
      case 'tag': ideaTag = b.dataset.v; render(); break;
      case 'more': doneLimit += 30; render(); break;
      case 'editnote': noteEditing = true; render(); { const n = $('#dNote'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } } break;
      case 'swyes': if (b.dataset.k === 'del') deleteItem(id, true); else toggleDone(id); break;
      case 'swno': swBack(b.closest('.sw'), b.dataset.dir === 'l' ? -1 : 1); break;
      case 'swdel': deleteItem(id, true); break;
      case 'swpost': postpone(id); break;
      case 'swconv': render(); if (it) openSheet({ type: 'ukol', title: it.title, note: it.note, list: it.list, tags: tagsOf(it), convertId: it.id }); break;
      case 'histback': if (history.length > 1) history.back(); else location.hash = '#/dnes'; break;
      case 'badgeperm':
        Notification.requestPermission().then(p => { if (p === 'granted') { updateBadge(); toast('Číslo na ikoně zapnuto'); } else toast('Bez povolení iPhone číslo neukáže'); render(); });
        break;
      case 'imptoggle': { const d = curDetail(); if (d) { d.important = !d.important; d.updated = Date.now(); save(); render(); } break; }
      case 'repday': { const d = curDetail(); if (d) { const n = +b.dataset.d; d.repeatDays = d.repeatDays || []; d.repeatDays = d.repeatDays.includes(n) ? d.repeatDays.filter(x => x !== n) : d.repeatDays.concat(n); d.updated = Date.now(); save(); render(); } break; }
      case 'repfrom': { const d = curDetail(); if (d) { d.repeatFrom = b.dataset.v; d.updated = Date.now(); save(); render(); } break; }
      case 'tagpick': { const d = curDetail(); if (d) { d.tags = addTagTo(tagsOf(d), b.dataset.v); d.updated = Date.now(); save(); render(); } break; }
      case 'wadd': { const d = curDetail(); if (d) { const inp = $('#zWhereD'); d.where = addWhere(d.where, b.dataset.v); if (inp) inp.value = ''; d.updated = Date.now(); save(); render(); } break; }
      case 'wdel': { const d = curDetail(); if (d) { d.where = delWhere(d.where, b.dataset.v); d.updated = Date.now(); save(); render(); } break; }
      case 'tagdel': { const d = curDetail(); if (d) { d.tags = tagsOf(d).filter(t => t !== b.dataset.v); d.updated = Date.now(); save(); render(); } break; }
      case 'zf': zFilter = b.dataset.v; render(); break;
      case 'ep1': if (it) bumpEp(it, 1); break;
      case 'zep': { const d = curDetail(); if (d) bumpEp(d, +b.dataset.v); break; }
      case 'zseason': { const d = curDetail(); if (d) { d.season = Math.max(1, (d.season || 1) + (+b.dataset.v)); d.ep = 0; d.updated = Date.now(); save(); render(); } break; }
      case 'rate': { const d = curDetail(); if (d) { const v = +b.dataset.v; d.rating = d.rating === v ? 0 : v; d.updated = Date.now(); save(); render(); } break; }
      case 'tlf': tlFilter = b.dataset.v; render(); break;
      case 'tlst': db.settings.tlState = b.dataset.v; save(); render(true); break;
      case 'placepick': { const d = curDetail(); if (d) { d.place = b.dataset.v; d.updated = Date.now(); save(); render(); } break; }
      case 'tixopen': { const d = curDetail(); if (d) openTix(d, b.dataset.v); break; }
      case 'posteropen': { const d = curDetail(); if (d && d.poster) openImage(d.poster); break; }
      case 'tixscan': { const d = curDetail(); if (d) scanQR(d); break; }
      case 'tlmore': tlLimit += 50; render(); break;
      case 'calprev': case 'calnext': calShift(a === 'calnext' ? 1 : -1); break;
      case 'caltoday': calSel = today(); calMonth = calSel.slice(0, 8) + '01'; render(); break;
      case 'calday': calSel = b.dataset.d; if (calSel.slice(0, 7) !== calMonth.slice(0, 7)) calMonth = calSel.slice(0, 8) + '01'; render(); break;
      case 'caladd': openSheet({ type: b.dataset.t || 'ukol', due: calSel }); break;
      case 'convert': if (it) openSheet({ type: 'ukol', title: it.title, note: it.note, list: it.list, tags: tagsOf(it), convertId: it.id }); break;
      case 'postpone': postpone(id); break;
      case 'delete': if (confirm('Opravdu smazat „' + (it ? it.title : '') + '“?')) removeItem(id); break;
      case 'cleardue': { const d = curDetail(); if (d) { d.due = ''; d.updated = Date.now(); save(); render(); } break; }
      case 'cleartime': { const d = curDetail(); if (d) { d.time = ''; d.updated = Date.now(); save(); render(); } break; }
      case 'step': { const d = curDetail(); const s = d && d.steps.find(x => x.id === b.dataset.sid); if (s) { s.done = !s.done; save(); render(); } break; }
      case 'stepdel': { const d = curDetail(); if (d) { d.steps = d.steps.filter(x => x.id !== b.dataset.sid); save(); render(); } break; }
      case 'newlist': {
        const n = (prompt('Název nového seznamu') || '').trim();
        if (n) { db.lists.push({ id: uid(), name: n, color: LIST_COLORS[db.lists.length % LIST_COLORS.length] }); save(); render(); }
        break;
      }
      case 'renlist': {
        const l = listById(b.dataset.lid); if (!l) break;
        const n = (prompt('Přejmenovat seznam', l.name) || '').trim();
        if (n) { l.name = n; save(); render(); }
        break;
      }
      case 'dellist': {
        const l = listById(b.dataset.lid); if (!l) break;
        if (confirm('Smazat seznam „' + l.name + '“? Položky zůstanou, jen bez seznamu.')) {
          db.lists = db.lists.filter(x => x.id !== l.id);
          db.items.forEach(i => { if (i.list === l.id) i.list = ''; });
          save(); render();
        }
        break;
      }
      case 'export': exportData(); break;
      case 'purge': {
        const old = db.items.filter(i => i.done && i.doneAt && diffDays(isoOf(i.doneAt), today()) > 30);
        if (old.length && confirm('Smazat ' + old.length + ' hotových položek starších 30 dní?')) {
          const ids = new Set(old.map(i => i.id));
          db.items = db.items.filter(i => !ids.has(i.id)); save(); render(); toast('Uklizeno');
        }
        break;
      }
    }
  });

  /* ---------- Swipe: doprava = splněno, doleva = smazat ---------- */
  let suppressClick = 0;
  let sw = null;
  document.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const row = e.target.closest && e.target.closest('.sw > .row');
    if (!row || e.target.closest('input, textarea, select, a.lnk')) return;
    sw = { row, wrap: row.parentElement, x: e.clientX, y: e.clientY, dx: 0, lock: null, pid: e.pointerId };
    const it = byId(sw.wrap.dataset.id);
    if (it && !it.done && row.closest('.card.sortable')) {
      sw.lp = setTimeout(() => { if (sw && sw.lock === null) dragStart(); }, 420);
    }
  });
  document.addEventListener('pointermove', e => {
    if (!sw || e.pointerId !== sw.pid) return;
    const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
    if (sw.drag) { e.preventDefault(); if (!sw.touch) dragMove(e.clientY); return; }
    if (sw.lp && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) { clearTimeout(sw.lp); sw.lp = null; }
    if (sw.lock === null) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        sw.lock = 'x';
        try { sw.row.setPointerCapture(sw.pid); } catch (err) { /* nic */ }
        sw.wrap.classList.add('swiping');
      } else if (Math.abs(dy) > 10) { sw = null; return; }
      else return;
    }
    e.preventDefault();
    sw.dx = dx;
    sw.row.style.transform = 'translateX(' + dx + 'px)';
    sw.wrap.classList.toggle('dir-r', dx > 0);
    sw.wrap.classList.toggle('dir-l', dx < 0);
    sw.wrap.classList.toggle('armed', Math.abs(dx) > sw.row.offsetWidth * 0.3);
  }, { passive: false });
  function swEnd(e) {
    if (!sw || (e && e.pointerId !== sw.pid)) return;
    if (sw.drag && sw.touch && e && e.type === 'pointercancel') return;   // iOS: dál vede dotyk
    const s = sw; sw = null;
    if (s.lp) clearTimeout(s.lp);
    if (s.drag) { dragEnd(s); return; }
    if (s.lock !== 'x') return;
    suppressClick = Date.now() + 400;
    const w = s.row.offsetWidth;
    s.row.style.transition = 'transform .2s ease-out';
    if (Math.abs(s.dx) > w * 0.3) {
      const kind = s.dx > 0 ? 'done' : 'del';
      s.row.style.transform = 'translateX(' + (s.dx > 0 ? w : -w) + 'px)';
      setTimeout(() => swConfirm(s.wrap, kind), 190);
    } else {
      s.row.style.transform = '';
      setTimeout(() => { s.wrap.classList.remove('swiping', 'dir-r', 'dir-l', 'armed'); s.row.style.transition = ''; }, 200);
    }
  }
  document.addEventListener('pointerup', swEnd);
  document.addEventListener('pointercancel', swEnd);
  /* Ruční řazení: podržet položku a přetáhnout */
  function dragStart() {
    const s = sw; if (!s) return;
    s.drag = true; s.lock = 'drag';
    s.card = s.wrap.closest('.card');
    s.top0 = s.wrap.offsetTop; s.scroll0 = window.scrollY; s.lastY = s.y;
    try { s.row.setPointerCapture(s.pid); } catch (err) { /* nic */ }
    s.wrap.classList.add('dragging');
    document.body.classList.add('drag-active');
    if (navigator.vibrate) navigator.vibrate(12);
    s.timer = setInterval(() => {            // posun stránky u okraje
      if (!sw || !sw.drag) return;
      const y = sw.lastY, top = ($('.topbar') ? $('.topbar').getBoundingClientRect().bottom : 0);
      if (y < top + 50) { window.scrollBy(0, -10); dragMove(y); }
      else if (y > window.innerHeight - 130) { window.scrollBy(0, 10); dragMove(y); }
    }, 30);
  }
  function dragMove(y) {
    const s = sw; if (!s || !s.drag) return;
    s.lastY = y;
    const place = () => {
      const shift = s.wrap.offsetTop - s.top0;
      s.wrap.style.transform = 'translateY(' + (y - s.y + (window.scrollY - s.scroll0) - shift) + 'px) scale(1.02)';
    };
    place();
    let prev = s.wrap.previousElementSibling, next = s.wrap.nextElementSibling;
    while (prev && !prev.classList.contains('sw')) prev = prev.previousElementSibling;
    while (next && !next.classList.contains('sw')) next = next.nextElementSibling;
    const nextIt = next && byId(next.dataset.id);
    if (prev) { const r = prev.getBoundingClientRect(); if (y < r.top + r.height / 2) { s.card.insertBefore(s.wrap, prev); place(); return; } }
    if (next && !(nextIt && nextIt.done)) { const r = next.getBoundingClientRect(); if (y > r.top + r.height / 2) { s.card.insertBefore(s.wrap, next.nextSibling); place(); } }
  }
  function dragEnd(s) {
    clearInterval(s.timer);
    suppressClick = Date.now() + 400;
    document.body.classList.remove('drag-active');
    const ids = [...s.card.querySelectorAll(':scope > .sw')].map(w => w.dataset.id);
    ids.forEach((id, k) => { const it = byId(id); if (it && !it.done) it.order = k; });
    s.wrap.style.transition = 'transform .15s';
    s.wrap.style.transform = '';
    setTimeout(() => { save(); render(); }, 150);
  }
  /* Dotyk (iPhone): po podržení vede přetahování přímo prst a stránka se neposouvá */
  document.addEventListener('touchstart', e => { if (sw) sw.touch = true; }, { passive: true });
  document.addEventListener('touchmove', e => {
    if (!sw) return;
    if (sw.drag) { e.preventDefault(); dragMove(e.touches[0].clientY); return; }
    if (sw.lp) {   // pohyb před podržením = obyčejné posouvání
      const t = e.touches[0];
      if (Math.abs(t.clientX - sw.x) > 8 || Math.abs(t.clientY - sw.y) > 8) { clearTimeout(sw.lp); sw.lp = null; }
    }
  }, { passive: false });
  const touchEnd = () => { if (sw && sw.drag) { const s = sw; sw = null; dragEnd(s); } };
  document.addEventListener('touchend', touchEnd);
  document.addEventListener('touchcancel', touchEnd);
  document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('.sw')) e.preventDefault(); });

  function swConfirm(wrap, kind) {
    const it = byId(wrap.dataset.id); if (!it) return;
    wrap._orig = wrap.innerHTML;          // původní řádek – pro návrat po zrušení
    if (kind === 'del') {
      // doleva: rovnou dvě akce bez dalšího potvrzování (Zpět je v oznámení)
      wrap.classList.remove('swiping', 'dir-r', 'dir-l', 'armed');
      const second = it.done || it.type === 'zabava' ? '' : it.type === 'napad'
        ? '<button type="button" class="sw-act conv" data-act="swconv" data-id="' + it.id + '">' + IC.task + 'Převést na úkol</button>'
        : '<button type="button" class="sw-act post" data-act="swpost" data-id="' + it.id + '">' + IC.cal + 'Odložit o den</button>';
      wrap.innerHTML = '<div class="sw-actions" role="group" aria-label="Akce pro ' + esc(it.title) + '">' +
        '<button type="button" class="sw-cancel" data-act="swno" data-dir="l" aria-label="Zrušit">' + IC.x + '</button>' + second +
        '<button type="button" class="sw-act del" data-act="swdel" data-id="' + it.id + '">' + IC.trash + 'Smazat</button></div>';
      return;
    }
    const q = kind === 'del' ? 'Smazat?' : it.done ? 'Vrátit mezi nehotové?' : it.type === 'zabava' ? (isEvent(it) ? 'Byl jsem tam?' : 'Zhlédnuto?') : (it.type === 'napad' ? 'Splněno? (nápad se archivuje)' : 'Splněno?');
    wrap.classList.remove('swiping', 'dir-r', 'dir-l', 'armed');
    wrap.innerHTML = '<div class="sw-confirm ' + kind + '" role="alertdialog" aria-label="' + q + '"><span class="sw-q">' + q + '</span><span class="sw-t">' + esc(it.title) + '</span>' +
      '<button type="button" class="sw-no" data-act="swno" data-dir="r">Ne</button>' +
      '<button type="button" class="sw-yes" data-act="swyes" data-k="' + kind + '" data-id="' + it.id + '">' + (kind === 'del' ? 'Smazat' : 'Ano') + '</button></div>';
  }

  /* Zrušení: položka přijede zpátky z té strany, kam odjela */
  function swBack(wrap, dir) {
    if (!wrap || !wrap._orig) { render(); return; }
    wrap.innerHTML = wrap._orig;
    const row = wrap.querySelector('.row');
    if (!row) return;
    const w = wrap.offsetWidth;
    wrap.classList.add(dir < 0 ? 'dir-l' : 'dir-r');
    row.style.transition = 'none';
    row.style.transform = 'translateX(' + (dir * w) + 'px)';
    void row.offsetWidth;                 // vynutit vykreslení výchozí pozice
    row.style.transition = 'transform .28s cubic-bezier(.2,.8,.3,1)';
    row.style.transform = 'translateX(0)';
    setTimeout(() => { wrap.classList.remove('dir-l', 'dir-r', 'armed', 'swiping'); row.style.transition = ''; row.style.transform = ''; }, 300);
  }

  function calShift(k) {
    const d = toDate(calMonth || today().slice(0, 8) + '01');
    calMonth = iso(new Date(d.getFullYear(), d.getMonth() + k, 1));
    render();
  }
  // Přejetí prstem v kalendáři = další/předchozí měsíc
  let swX = null, swY = null;
  document.addEventListener('touchstart', e => { if (e.target.closest && e.target.closest('#calGrid')) { swX = e.touches[0].clientX; swY = e.touches[0].clientY; } else swX = null; }, { passive: true });
  document.addEventListener('touchend', e => {
    if (swX === null) return;
    const dx = e.changedTouches[0].clientX - swX, dy = e.changedTouches[0].clientY - swY;
    swX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) calShift(dx < 0 ? 1 : -1);
  }, { passive: true });

  function curDetail() { const r = route(); return r.name === 'detail' ? byId(r.arg) : null; }

  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'q') { searchQ = t.value; const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); $('#results').innerHTML = resultsHTML(norm(searchQ.trim()), norm); return; }
    const d = curDetail(); if (!d) return;
    if (t.id === 'zPlaceD') showPlaceSug(t, 'placeSugD', 'data-act="placepick"');
    if (t.id === 'zWhereD') { const box = $('#whereSugD'); if (box) box.innerHTML = whereSuggest(t.value, 'data-act="wadd"', d.where, d.tmdb && d.tmdb.prov); return; }
    if (t.id === 'dTag') { const box = $('#tagSugD'); if (box) box.innerHTML = tagSuggest(t.value, 'data-act="tagpick"', tagsOf(d)); return; }
    if (t.dataset.zf && t.tagName === 'INPUT') { d[t.dataset.zf] = t.value.trim(); d.updated = Date.now(); save(); return; }
    if (t.dataset.field === 'title' || t.dataset.field === 'note') {
      d[t.dataset.field] = t.dataset.field === 'title' ? t.value.replace(/\n/g, ' ') : t.value;
      d.updated = Date.now(); save();
      if (t.classList.contains('title-input')) autosize();
    } else if (t.dataset.step) {
      const s = d.steps.find(x => x.id === t.dataset.step); if (s) { s.t = t.value; save(); }
    }
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'tixFile') { const d = curDetail(); if (d && t.files.length) addTixFiles(d, [...t.files]); t.value = ''; return; }
    if (t.dataset.setting) {
      db.settings[t.dataset.setting] = t.dataset.setting === 'ahead' ? Number(t.value) : t.value;
      save(); applyTheme(); render(); return;
    }
    if (t.id === 'importFile') { importData(t.files[0]); return; }
    const d = curDetail(); if (!d) return;
    const f = t.dataset.field;
    if (f === 'list' && t.value === '__new') {
      const nid = promptNewList();
      if (nid) d.list = nid;
      d.updated = Date.now(); save(); render(); return;
    }
    if (t.dataset.zf && t.tagName === 'SELECT') { d[t.dataset.zf] = t.value; d.updated = Date.now(); save(); render(); return; }
    if (f === 'kind') { d.kind = t.value; if (!(t.value === 'koncert' || t.value === 'akce')) { d.due = ''; d.time = ''; } d.updated = Date.now(); save(); render(); return; }
    if (f === 'type' && t.value === 'zabava' && !d.kind) d.kind = 'film';
    if (f === 'type' || f === 'due' || f === 'time' || f === 'repeat' || f === 'list') {
      d[f] = t.value;
      if (f === 'type' && t.value === 'napad') { d.repeat = ''; }
      if (f === 'repeat' && t.value && !d.due) d.due = today();
      d.updated = Date.now(); save(); render();
    }
  });

  // ťuk na nabídnutou službu nesmí sebrat focus poli (jinak by se uložil rozepsaný text)
  ['pointerdown', 'mousedown'].forEach(ev => document.addEventListener(ev, e => {
    if (e.target.closest && e.target.closest('[data-act="wadd"], [data-s="wadd"]')) e.preventDefault();
  }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.id === 'zWhereD') {
      e.preventDefault();
      const d = curDetail(); const v = e.target.value;
      if (d && v.trim()) { d.where = addWhere(d.where, pickWhere(v, d.tmdb && d.tmdb.prov)); d.updated = Date.now(); save(); render(); const n = $('#zWhereD'); if (n) n.focus(); }
      else e.target.blur();
      return;
    }
    if (e.key === 'Enter' && e.target.id === 'dTag') {
      e.preventDefault();
      const d = curDetail(); const v = e.target.value;
      if (d && v.trim()) { d.tags = addTagTo(tagsOf(d), v); d.updated = Date.now(); save(); render(); const n = $('#dTag'); if (n) n.focus(); }
      else e.target.blur();
      return;
    }
    if (e.key === 'Enter' && e.target.id === 'newStep') {
      e.preventDefault();
      if (addStep(e.target)) e.target.scrollIntoView({ block: 'nearest' });
      else e.target.blur();          // prázdný řádek + Enter = konec psaní
    } else if (e.key === 'Enter' && e.target.dataset && e.target.dataset.step) {
      e.preventDefault();            // Enter v existujícím kroku = skok na další
      const rows = [...document.querySelectorAll('.step-input')];
      const next = rows[rows.indexOf(e.target) + 1];
      if (next) next.focus();
    } else if (e.key === 'Enter' && e.target.classList.contains('title-input')) {
      e.preventDefault(); e.target.blur();
    }
  });
  document.addEventListener('focusout', e => {
    if (e.target.id === 'dNote' && noteEditing) { noteEditing = false; setTimeout(() => { if (route().name === 'detail' && document.activeElement.id !== 'dNote') render(); }, 150); }
    if (e.target.id === 'newStep') addStep(e.target);
    if (e.target.id === 'zWhereD' && e.target.value.trim()) {
      const d = curDetail(); if (d) { d.where = addWhere(d.where, pickWhere(e.target.value, d.tmdb && d.tmdb.prov)); d.updated = Date.now(); save(); setTimeout(render, 0); }
    }
    if (e.target.id === 'dTag' && e.target.value.trim()) {
      const d = curDetail(); if (d) { d.tags = addTagTo(tagsOf(d), e.target.value); d.updated = Date.now(); save(); setTimeout(render, 0); }
    }
  });

  /* Formulář drží v viditelné části obrazovky i s otevřenou klávesnicí (iOS) */
  function fitSheet() {
    const vv = window.visualViewport;
    const r = document.documentElement.style;
    if (!vv) return;
    r.setProperty('--vv-top', vv.offsetTop + 'px');
    r.setProperty('--vv-h', vv.height + 'px');
  }
  document.addEventListener('focusin', e => {
    if (e.target.closest && e.target.closest('.sheet') && e.target.id !== 'shName') {
      setTimeout(() => e.target.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 350);
    }
  });

  /* ---------- Tlačítko + : nabídka typu ---------- */
  const fabRoot = document.createElement('div');
  document.body.appendChild(fabRoot);
  function closeFab() { fabRoot.innerHTML = ''; document.body.classList.remove('fab-open'); $('#btnAdd').setAttribute('aria-expanded', 'false'); }
  function openFab() {
    document.body.classList.add('fab-open');
    $('#btnAdd').setAttribute('aria-expanded', 'true');
    fabRoot.innerHTML = '<div class="fab-backdrop" data-f="close"></div><div class="fab-menu" role="menu" aria-label="Přidat">' +
      ['zabava', 'napad', 'povinnost', 'ukol'].map(t => '<button type="button" role="menuitem" class="fab-item ' + t + '" data-f="' + t + '">' + TYPE_IC[t] + '<span>' + TYPES[t] + '</span></button>').join('') + '</div>';
  }
  fabRoot.addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    const t = b.dataset.f;
    closeFab();
    if (t !== 'close') openSheet({ type: t });
  });
  $('#btnAdd').addEventListener('click', () => { if (document.body.classList.contains('fab-open')) closeFab(); else openFab(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('fab-open')) closeFab(); });
  window.addEventListener('hashchange', closeFab);

  /* ---------- Záloha ---------- */
  function exportData() {
    const blob = new Blob([JSON.stringify({ app: 'ukoly', version: 1, exported: new Date().toISOString(), data: db }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ukoly-zaloha-' + today() + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  function importData(file) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const j = JSON.parse(r.result);
        const d = j.data || j;
        if (!Array.isArray(d.items)) throw new Error('Chybí položky');
        if (!confirm('Nahradit současná data zálohou (' + d.items.length + ' položek)?')) return;
        db = { items: migrate(d.items), lists: Array.isArray(d.lists) ? d.lists : defaults().lists, settings: Object.assign(defaults().settings, d.settings || {}) };
        save(); applyTheme(); render(); toast('Záloha obnovena');
      } catch (err) { toast('Soubor se nepodařilo načíst'); }
    };
    r.readAsText(file);
  }

  /* ---------- Vzhled ---------- */
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const t = db.settings.theme === 'auto' ? (mq.matches ? 'dark' : 'light') : db.settings.theme;
    document.documentElement.dataset.theme = t;
    document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', t === 'dark' ? '#121212' : '#F7F7F5'));
  }
  if (mq.addEventListener) mq.addEventListener('change', applyTheme);

  /* ---------- Zákaz přibližování (pinch, dvojklep) ---------- */
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(t => document.addEventListener(t, e => e.preventDefault(), { passive: false }));
  document.addEventListener('touchmove', e => { if (e.touches.length > 1 || (e.scale && e.scale !== 1)) e.preventDefault(); }, { passive: false });

  /* ---------- Start ---------- */
  window.addEventListener('hashchange', render);
  const isTyping = el => el && el.matches && el.matches('#view input:not([type="date"]):not([type="time"]):not([type="file"]), #view textarea');
  document.addEventListener('focusin', e => { if (isTyping(e.target)) document.body.classList.add('typing'); });
  document.addEventListener('focusout', () => setTimeout(() => { if (!isTyping(document.activeElement)) document.body.classList.remove('typing'); }, 50));
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    document.body.classList.toggle('scrolled', y > 4);
    const seg = document.querySelector('.tl-seg');
    if (!seg) return;
    // přepínač stavu se schová při rolování dolů, vrátí se až nahoře u nejnovějších
    if (!tlSegHidden && y > 60) { tlSegHidden = true; seg.classList.add('hide'); }
    else if (tlSegHidden && y <= 10) { tlSegHidden = false; seg.classList.remove('hide'); }
  }, { passive: true });
  // ťuknutí na aktivní záložku dole = plynule nahoru na nejnovější
  document.querySelectorAll('.tabbar a.tab').forEach(t => t.addEventListener('click', e => {
    if (location.hash === t.getAttribute('href')) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  }));
  window.addEventListener('storage', e => { if (e.key === KEY) { db = load(); render(); } });
  // po půlnoci / návratu do aplikace přepočítat „Dnes“
  let lastDay = today();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateBadge(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== lastDay) { lastDay = today(); render(); } });

  applyTheme();
  render();
  updateBadge();
  /* Úvodní animace – 2 sekundy, dole číslo verze */
  (function splash() {
    const sp = $('#splash'); if (!sp) return;
    $('#splashVer').textContent = 'verze ' + APP_VERSION;
    setTimeout(() => sp.classList.add('out'), 2700);
    setTimeout(() => sp.remove(), 3000);
    sp.addEventListener('click', () => sp.remove());
  })();
  if (!db.settings.swipeTip && db.items.length) {
    db.settings.swipeTip = true; save();
    setTimeout(() => toast('Tip: položku přejeď doprava = splněno, doleva = smazat'), 800);
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {}));
  }
})();
