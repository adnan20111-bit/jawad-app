(() => {
'use strict';
/* ====================== أدوات ====================== */
const $ = (s, r = document) => r.querySelector(s);
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DAY = 864e5;

/* ====================== المحتوى (من كتاب Elif-Bâ) ====================== */
const M = { a: 'َ', i: 'ِ', u: 'ُ', aa: 'َا', ii: 'ِي', uu: 'ُو' };
const LET = {
  alif: { g: 'ا', n: 'الألف', c: '#e0613f', forms: ['ا', 'ـا', 'ـا'] },
  ba:   { g: 'ب', n: 'الباء', c: '#2a9d8f', forms: ['بـ', 'ـبـ', 'ـب'] },
  ta:   { g: 'ت', n: 'التاء', c: '#3d85c6', forms: ['تـ', 'ـتـ', 'ـت'] },
  tha:  { g: 'ث', n: 'الثاء', c: '#c2548a', forms: ['ثـ', 'ـثـ', 'ـث'] },
  jim:  { g: 'ج', n: 'الجيم', c: '#8e5ea2', forms: ['جـ', 'ـجـ', 'ـج'] },
  ha:   { g: 'ح', n: 'الحاء', c: '#d9822b', forms: ['حـ', 'ـحـ', 'ـح'] },
  kha:  { g: 'خ', n: 'الخاء', c: '#4f9d5d', forms: ['خـ', 'ـخـ', 'ـخ'] },
};
const WORDS = {
  bathaa:  { t: 'بَثَ', p: [['ba','a'],['tha','a']] },
  thuba:   { t: 'ثُبَ', p: [['tha','u'],['ba','a']] },
  abati:   { t: 'اَبَتِ', p: [['alif','a'],['ba','a'],['ta','i']] },
  thabata: { t: 'ثَبَتَ', p: [['tha','a'],['ba','a'],['ta','a']] },
  habaa:   { t: 'حَبَا', p: [['ha','a'],['ba','a'],['alif','a']] },
  hajabu:  { t: 'حَجَبُ', p: [['ha','a'],['jim','a'],['ba','u']] },
  hijaju:  { t: 'حِجَجُ', p: [['ha','i'],['jim','a'],['jim','u']] },
  bahatha: { t: 'بَحَثَ', p: [['ba','a'],['ha','a'],['tha','a']] },
  khabaa:  { t: 'خَبَا', p: [['kha','a'],['ba','a'],['alif','a']] },
  khabutha:{ t: 'خَبُثَ', p: [['kha','a'],['ba','u'],['tha','a']] },
};
// الصفحات: المطبوعة (وبين قوسين PDF = المطبوعة + 1)
const LESSONS = [
  { id: 1, unit: 1, type: 'letter', letters: ['alif'], title: 'الأَلِف', pages: '6–8' },
  { id: 2, unit: 1, type: 'letter', letters: ['ba'], title: 'البَاء', pages: '9–10' },
  { id: 3, unit: 1, type: 'letter', letters: ['ta'], title: 'التَّاء', pages: '11–12' },
  { id: 4, unit: 1, type: 'letter', letters: ['tha'], title: 'الثَّاء', pages: '13–15' },
  { id: 5, unit: 1, type: 'review', letters: ['alif','ba','ta','tha'], title: 'مُرَاجَعَة', pages: '15–17' },
  { id: 6, unit: 1, type: 'haraka', h: ['a'], letters: ['alif','ba','ta','tha'], title: 'الفَتْحَة', pages: '19' },
  { id: 7, unit: 1, type: 'haraka', h: ['i'], mix: ['a'], letters: ['alif','ba','ta','tha'], title: 'الكَسْرَة', pages: '20' },
  { id: 8, unit: 1, type: 'haraka', h: ['u'], mix: ['a','i'], letters: ['alif','ba','ta','tha'], title: 'الضَّمَّة', pages: '21' },
  { id: 9, unit: 1, type: 'read', words: ['bathaa','thuba','abati','thabata'], title: 'نَقْرَأ', pages: '22' },
  { id: 10, unit: 2, type: 'letter', letters: ['jim'], title: 'الجِيم', pages: '23–25' },
  { id: 11, unit: 2, type: 'letter', letters: ['ha'], title: 'الحَاء', pages: '26–28' },
  { id: 12, unit: 2, type: 'letter', letters: ['kha'], title: 'الخَاء', pages: '29–31' },
  { id: 13, unit: 2, type: 'review', letters: ['jim','ha','kha'], title: 'مُرَاجَعَة', pages: '32–34' },
  { id: 14, unit: 2, type: 'haraka', h: ['a','i','u'], letters: ['jim','ha','kha'], title: 'الحَرَكَات', pages: '35' },
  { id: 15, unit: 2, type: 'read', words: ['habaa','hajabu','hijaju','bahatha','khabaa','khabutha'], title: 'نَقْرَأ', pages: '35–36' },
];
const UNIT_LETTERS = { 1: ['alif','ba','ta','tha'], 2: ['jim','ha','kha'] };
const UNIT_COLOR = { 1: '#2a9d8f', 2: '#8e5ea2' };

/* مسارات الكتابة (إحداثيات 0..100) — شكل مبسّط لحركة الحرف؛ تحتاج موافقة الأهل */
const bowl = y => [[90,y],[88,y+26],[78,y+38],[55,y+42],[30,y+40],[14,y+30],[8,y+14]];
const J = dy => [[74,26+dy],[50,16+dy],[32,16+dy],[28,26+dy],[46,38+dy],[68,48+dy],[70,62+dy],[58,74+dy],[36,78+dy],[16,70+dy],[8,56+dy]];
const PATHS = {
  alif: { s: [[[50,8],[50,92]]], d: [] },
  ba:   { s: [bowl(26)], d: [[50,88]] },
  ta:   { s: [bowl(46)], d: [[38,24],[62,24]] },
  tha:  { s: [bowl(50)], d: [[50,12],[34,30],[66,30]] },
  jim:  { s: [J(0)], d: [[42,60]] },
  ha:   { s: [J(0)], d: [] },
  kha:  { s: [J(10)], d: [[46,8]] },
};
const CLUE_DOTS = { // موضع النقاط للُّغز البصري
  alif: { bar: 'v', dots: [] }, ba: { bar: 'h', dots: [[0, 1]] }, ta: { bar: 'h', dots: [[-.5, -1], [.5, -1]] },
  tha: { bar: 'h', dots: [[0, -1.6], [-.5, -1], [.5, -1]] }, jim: { bar: 'h', dots: [[0, 0]] }, ha: { bar: 'h', dots: [] }, kha: { bar: 'h', dots: [[0, -1]] },
};

const CX = (window.CONTENT_X || {});
Object.assign(LET, CX.LET || {}); Object.assign(WORDS, CX.WORDS || {});
for (const [k, v] of Object.entries(CX.PATHS || {})) PATHS[k] = v;
Object.assign(CLUE_DOTS, CX.CLUE || {});
LESSONS.push(...(CX.LESSONS || []));
const UNIT_NAME = { 1: 'الأُولَى', 2: 'الثَّانِيَة' };
for (const [u, d] of Object.entries(CX.UNITS || {})) { UNIT_LETTERS[u] = d.letters; UNIT_COLOR[u] = d.color; UNIT_NAME[u] = d.name.replace('الوِحْدَةُ ', ''); }
const UNIT_IDS = [...new Set(LESSONS.map(l => l.unit))];
/* ====================== عناصر التعلّم ====================== */
function partOf([l, h, m, l2]) {
  const G = l === 'tam' ? 'ة' : LET[l].g, TN = { a: 'ً', i: 'ٍ', u: 'ٌ' };
  const alifA = (h === 'a' && l !== 'alif' && l !== 'tam') ? 'ا' : '';
  if (m === 'z') return { key: `z_${l}_${h}_${l2}`, glyph: G + M[h] + LET[l2].g + 'ْ' };
  if (m === 'tn') return { key: `t_${l}_${h}`, glyph: G + TN[h] + alifA };
  if (m === 'sh' && l2 === 'tn') return { key: `dt_${l}_${h}`, glyph: G + 'ّ' + TN[h] + alifA };
  if (m === 'sh') return { key: `d_${l}_${h}`, glyph: G + 'ّ' + M[h] };
  return { key: `s_${l}_${h}`, glyph: G + M[h] };
}
function ITEM(id) {
  const [t, a, b] = id.split(':');
  if (t === 'L') return { id, t, key: 'l_' + a, glyph: LET[a].g, color: LET[a].c, letter: a };
  if (t === 'S') return { id, t, key: `s_${a}_${b}`, glyph: LET[a].g.replace('ا', 'ا') + M[b], color: LET[a].c, letter: a, h: b };
  const w = WORDS[a];
  if (w.p[0][0] === '@') return { id, t: 'W', key: 'w_' + a, glyph: w.t, color: '#33415c', word: a, parts: [{ key: 'w_' + a, glyph: w.t }] };
  return { id, t: 'W', key: 'w_' + a, glyph: w.t || w.p.map(partOf).map(x => x.glyph).join(''), color: '#33415c', word: a, parts: w.p.map(partOf) };
}

/* ====================== الحالة والحفظ ====================== */
const KEY = 'jawad.v1';
let state = (() => {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return s; } catch (e) {}
  return { v: 1, stars: 0, done: {}, srs: {}, level: 2, streak: 0, session: null, prefs: { music: 0.12, voice: 1, mute: false, mv: 3, lang: 'tr' } };
})();
if (!state.prefs.lang) state.prefs.lang = 'tr';
if (!state.prefs.mv || state.prefs.mv < 3) { state.prefs.music = state.prefs.mute ? 0 : Math.min(state.prefs.music, 0.12); state.prefs.mv = 3; state.prefs.mute = false; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

/* ====================== الصوت ====================== */
let AUD = {};
const custom = new Map(); // key -> blob url (تسجيلات الأهل)
let voiceTok = 0, curAudio = null, musicEl = null, ducked = false, musicStarted = false;
let TRA = {};
const isTR = () => state.prefs.lang === 'tr';
const urlOf = k => custom.get(k) || ((isTR() || k.startsWith('tw_')) && TRA[k] ? `audio/tr/${k}.mp3` : `audio/${k}.mp3`);
function vVol() { return state.prefs.mute ? 0 : state.prefs.voice; }
// الموسيقى عبر Web Audio: مستوى الصوت يعمل على آيفون أيضًا (iOS يتجاهل خاصية volume لعناصر الصوت)
let actx = null, mGain = null, mSrc = null, mLoading = null, danceBoost = false;
function musicTarget() { if (state.prefs.mute || state.prefs.music <= 0) return 0; return Math.min(1, state.prefs.music * 0.6 * (curStep ? 0.5 : 1) * (ducked ? 0.2 : 1) * (danceBoost ? 3 : 1)); }
function applyMusic() {
  const t = musicTarget();
  if (mGain) mGain.gain.setTargetAtTime(t, actx.currentTime, 0.08);
  else if (musicEl && musicEl.tagName) musicEl.volume = t;
}
function startMusic() {
  musicStarted = true;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) { if (!musicEl) { musicEl = new Audio('audio/music.mp3'); musicEl.loop = true; } applyMusic(); musicEl.play().catch(() => {}); return; }
  if (!actx) { actx = new AC(); mGain = actx.createGain(); mGain.gain.value = 0; mGain.connect(actx.destination);
    musicEl = { get volume() { return Math.round(mGain.gain.value * 1000) / 1000; }, pause() { actx.suspend(); } }; }
  if (actx.state === 'suspended') actx.resume().catch(() => {});
  if (!mSrc && !mLoading) mLoading = fetch('audio/music.mp3').then(r => r.arrayBuffer()).then(b => new Promise((ok, no) => actx.decodeAudioData(b, ok, no)))
    .then(buf => { mSrc = actx.createBufferSource(); mSrc.buffer = buf; mSrc.loop = true; mSrc.connect(mGain); mSrc.start(); mGain.gain.value = musicTarget(); })
    .catch(() => { mLoading = null; });
  applyMusic();
}
function playOne(k) {
  return new Promise(res => {
    const a = new Audio(urlOf(k)); a.volume = vVol(); curAudio = a; a._res = res;
    a.onended = res; a.onerror = res;
    a.play().catch(res);
  });
}
function stopVoice() { voiceTok++; ducked = false; applyMusic(); if (curAudio) { try { curAudio.pause(); } catch (e) {} if (curAudio._res) curAudio._res(); curAudio = null; } }
async function say(keys) {
  stopVoice(); const tok = voiceTok; ducked = true; applyMusic();
  for (const k of keys) { if (tok !== voiceTok) return; await playOne(k); if (tok === voiceTok) await sleep(60); }
  if (tok === voiceTok) { ducked = false; applyMusic(); }
}
function sfx(n) { const a = new Audio(`audio/sfx_${n}.mp3`); a.volume = state.prefs.mute ? 0 : Math.min(1, state.prefs.voice * (n === 'tap' ? 0.22 : 0.38)); a.play().catch(() => {}); }
document.addEventListener('visibilitychange', () => { if (document.hidden) { musicEl && musicEl.pause(); stopVoice(); } else if (musicStarted) startMusic(); });

/* تسجيلات الأهل — IndexedDB محلي */
const IDB = {
  db: null,
  open() { return new Promise(r => { try { const q = indexedDB.open('jawad-rec', 1); q.onupgradeneeded = () => q.result.createObjectStore('rec'); q.onsuccess = () => { this.db = q.result; r(); }; q.onerror = () => r(); } catch (e) { r(); } }); },
  all() { return new Promise(r => { if (!this.db) return r([]); const out = []; const c = this.db.transaction('rec').objectStore('rec').openCursor(); c.onsuccess = () => { const x = c.result; if (x) { out.push([x.key, x.value]); x.continue(); } else r(out); }; c.onerror = () => r(out); }); },
  put(k, b) { return new Promise(r => { if (!this.db) return r(); const t = this.db.transaction('rec', 'readwrite'); t.objectStore('rec').put(b, k); t.oncomplete = r; t.onerror = r; }); },
  del(k) { return new Promise(r => { if (!this.db) return r(); const t = this.db.transaction('rec', 'readwrite'); t.objectStore('rec').delete(k); t.oncomplete = r; t.onerror = r; }); },
};
async function loadCustom() { await IDB.open(); for (const [k, b] of await IDB.all()) custom.set(k, URL.createObjectURL(b)); }

/* ====================== المراجعة المتباعدة ====================== */
const INTERVAL = [0, 1, 2, 4, 7, 14];
function srsGet(id) { return state.srs[id] || (state.srs[id] = { box: 0, last: 0, wrong: 0, seen: 0 }); }
function srsRecord(id, outcome) { // outcome: 'first' | 'retry' | 'fail'
  const s = srsGet(id); s.seen++; s.last = Date.now();
  if (outcome === 'first') s.box = Math.min(5, s.box + 1);
  else if (outcome === 'fail') { s.box = 0; s.wrong++; }
  else { s.wrong++; s.box = Math.max(0, s.box - 1); }
  save();
}
function reviewPick(kind, n, exclude = [], within) {
  const now = Date.now();
  const rows = Object.entries(state.srs).filter(([id, v]) => id[0] === kind && v.seen > 0 && !exclude.includes(id) && (!within || within.includes(id)))
    .map(([id, v]) => { const due = v.last + INTERVAL[v.box] * DAY; return { id, sc: (now >= due ? 2 : 0) + v.wrong * 1.5 + Math.max(0, (now - due) / DAY) * 0.3 + Math.random() * 0.6 - v.box * 0.2 }; })
    .sort((a, b) => b.sc - a.sc);
  // العناصر المتقنة (صندوق عالٍ بلا أخطاء ولم يحن موعدها) تُؤخَّر لصالح الضعيفة
  const weak = rows.filter(r => { const v = state.srs[r.id]; return !(v.box >= 4 && v.wrong === 0 && now < v.last + INTERVAL[v.box] * DAY); });
  return (weak.length >= n ? weak : rows).slice(0, n).map(r => r.id);
}

/* ====================== أيقونات ====================== */
const IC = {
  home: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z"/></svg>',
  spk: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.5A4 4 0 1 0 14 17V7h5V3z"/><path d="M3 3 21 21" stroke="#e0613f" stroke-width="2.600" stroke-linecap="round" fill="none"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.5A4 4 0 1 0 14 17V7h5V3z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.4 13a7.7 7.7 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.400 7.400 0 0 0-1.700 1l-2.500-1-2 3.500L6.500 11a7.700 7.700 0 0 0 0 2l-2.100 1.600 2 3.500 2.500-1a7.400 7.400 0 0 0 1.700 1l.4 2.600h4l.4-2.600a7.400 7.400 0 0 0 1.700-1l2.500 1 2-3.500zM12 15.500A3.500 3.500 0 1 1 12 8.500a3.500 3.500 0 0 1 0 7z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  redo: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 6.400A8 8 0 1 0 20 12h-2a6 6 0 1 1-1.800-4.300L13 11h8V3z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6zM19 4h-3.500l-1-1h-5l-1 1H5v2h14z"/></svg>',
  star: c => `<svg viewBox="0 0 24 24" fill="${c}"><path d="m12 2 3 6.500 7 .8-5.200 4.800 1.400 7L12 17.500 5.800 21l1.400-7L2 9.300l7-.8z"/></svg>`,
  lock: '<svg viewBox="0 0 24 24" width="28" height="28" fill="#999"><path d="M12 2a5 5 0 0 0-5 5v3H5v12h14V10h-2V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 0 1 6 0v3z"/></svg>',
};
const CAT = (mood = 'idle', cls = '') => `<svg class="cat ${mood} ${cls}" viewBox="0 -30 220 240">
<polygon points="34,78 44,18 92,52" fill="#f4a259"/><polygon points="166,78 156,18 108,52" fill="#f4a259"/>
<polygon points="48,66 52,34 76,52" fill="#f7c6a0"/><polygon points="152,66 148,34 124,52" fill="#f7c6a0"/>
<ellipse cx="100" cy="112" rx="76" ry="70" fill="#f4a259"/>
<ellipse cx="100" cy="132" rx="42" ry="30" fill="#fde6cf"/>
<g class="eyes"><circle cx="70" cy="92" r="9" fill="#33415c"/><circle cx="130" cy="92" r="9" fill="#33415c"/><circle cx="73" cy="89" r="3" fill="#fff"/><circle cx="133" cy="89" r="3" fill="#fff"/></g>
<g class="eyes-h" fill="none" stroke="#33415c" stroke-width="6" stroke-linecap="round"><path d="M58 96q12-18 24 0"/><path d="M118 96q12-18 24 0"/></g>
<ellipse cx="100" cy="116" rx="8" ry="6" fill="#e76f51"/>
<path class="mouth" d="M84 128q8 9 16 0q8 9 16 0" fill="none" stroke="#33415c" stroke-width="4" stroke-linecap="round"/>
<path class="mouth-h" d="M82 126q18 28 36 0z" fill="#c0392b" stroke="#33415c" stroke-width="4" stroke-linejoin="round"/>
<g stroke="#33415c" stroke-width="2.500" stroke-linecap="round"><path d="M30 112l30 4M30 128l30-4M170 112l-30 4M170 128l-30-4"/></g>${petGear()}</svg>`;

/* ====================== الواجهة العامة ====================== */
const app = $('#app');
let curCat = null, curStep = null, lockInput = false, screenTok = 0;
function setCat(m) { const c = $('.cat'); if (!c) return; c.setAttribute('class', c.getAttribute('class').replace(/\b(idle|happy|think)\b/g, '').trim() + ' ' + m); }
function bar(opts = {}) {
  return `<div class="bar">
    <button class="ibtn" id="b-home" aria-label="الرئيسية">${IC.home}</button>
    <div class="stars">${IC.star('#f4b400')}<span id="starN">${state.stars}</span></div>
    <div class="row" style="gap:2vmin">
      ${opts.speaker ? `<button class="ibtn big" id="b-spk" aria-label="أعد الصوت">${IC.spk}</button>` : ''}
      <button class="ibtn" id="b-mute" aria-label="الموسيقى">${(state.prefs.music > 0 ? IC.note : IC.mute)}</button>
    </div></div>`;
}
const MUS_LV = [[0, '🔇'], [0.06, '🔈'], [0.12, '🔉'], [0.3, '🔊']];
function musicPanel(btn) {
  const old = $('.mus-pop'); if (old) { old.remove(); return; }
  const pop = document.createElement('div'); pop.className = 'mus-pop';
  const cur = MUS_LV.reduce((b, l) => Math.abs(l[0] - state.prefs.music) < Math.abs(b[0] - state.prefs.music) ? l : b);
  pop.innerHTML = `<b>🎵</b>` + MUS_LV.map(([v, ic]) => `<button data-v="${v}" class="${v === cur[0] ? 'on' : ''}">${ic}</button>`).join('');
  pop.onclick = e => { const b = e.target.closest('button'); if (!b) return; state.prefs.music = +b.dataset.v; state.prefs.mute = false; save(); if (!musicStarted && state.prefs.music > 0) startMusic(); applyMusic();
    pop.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); btn.innerHTML = state.prefs.music > 0 ? IC.note : IC.mute; setTimeout(() => pop.remove(), 700); };
  document.body.appendChild(pop);
  setTimeout(() => document.addEventListener('pointerdown', function h(e) { if (!pop.contains(e.target) && e.target !== btn) { pop.remove(); document.removeEventListener('pointerdown', h); } }), 50);
}
function bindBar() {
  const h = $('#b-home'); if (h) h.onclick = () => { sfx('tap'); stopVoice(); screenHome(); };
  const m = $('#b-mute'); if (m) m.onclick = () => { sfx('tap'); musicPanel(m); };
  const s = $('#b-spk'); if (s) s.onclick = () => { if (curStep && curStep.replay) say(curStep.replay); };
}
function fitLong() { app.querySelectorAll('.card.w .g').forEach(g => { const n = g.textContent.replace(/[\u064B-\u065F\u0670\s]/g, '').length; if (n > 12 || /\s/.test(g.textContent.trim())) g.parentElement.classList.add(n > 22 ? 'xl' : 'long'); }); }
const UI_TR = [["المَرْحَلَة", "Seviye"], ["هَدَفُ اليَوْم", "Bugünkü hedef"], ["تَمَّت!", "tamam!"], ["كَلِمَاتِي", "Kelimelerim"], ["وَقْتُ الاسْتِرَاحَة", "Mola zamanı"], ["البَالُونَات", "Balonlar"], ["الرَّسْم", "Resim"], ["الرَّقْص", "Dans"], ["جاهز للتعلّم بدون إنترنت ✓", "İnternetsiz öğrenmeye hazır ✓"], ["أَحْسَنْتَ يَا جَوَاد!", "Aferin Cevad!"], ["أَسْمَاءُ الأَنْبِيَاء", "Peygamber isimleri"], ["هَدِيَّةٌ لِلْقِطَّة!", "Kediye hediye!"], ["مُرَاجَعَة ذَكِيَّة", "Akıllı tekrar"], ["تَنْزِيلُ الكِتَاب", "Kitabı indir"], ["هَدَايَا القِطَّة", "Kedinin hediyeleri"], ["جَوَاد يَتَعَلَّم", "Cevad öğreniyor"], ["لَفْظُ الجَلَالَة", "Lafzatullah"], ["مُلْصَقٌ جَدِيد!", "Yeni çıkartma!"], ["سُوَرٌ قَصِيرَة", "Kısa sureler"], ["هَيَّا نَلْعَب", "Hadi oynayalım"], ["مَدُّ الأَلِف", "Elif ile med"], ["اِسْتِرَاحَة", "Mola"], ["مُلْصَقَاتِي", "Çıkartmalarım"], ["مَدُّ الوَاو", "Vav ile med"], ["مَدُّ اليَاء", "Ye ile med"], ["جارٍ التحقق…", "Kontrol ediliyor…"], ["⏸ إيقاف مؤقت", "⏸ Duraklat"], ["التَّنْوِين", "Tenvin"], ["الرِّحْلَة", "Yolculuk"], ["مُرَاجَعَة", "Tekrar"], ["الحَرَكَات", "Harekeler"], ["التَّالِي", "Sonraki"], ["الفَتْحَة", "Üstün"], ["الكَسْرَة", "Esre"], ["الضَّمَّة", "Ötre"], ["السُّكُون", "Cezm"], ["الشَّدَّة", "Şedde"], ["كُنُوزِي", "Hazinelerim"], ["▶ متابعة", "▶ Devam"], ["اِلْعَب", "Oyna"], ["نَقْرَأ", "Okuyalım"], ["ميدالية", "Madalya"], ["الأَلِف", "Elif"], ["التَّاء", "Te"], ["الثَّاء", "Se"], ["الدَّال", "Dal"], ["الذَّال", "Zel"], ["الرَّاء", "Ra"], ["الزَّاي", "Ze"], ["السِّين", "Sin"], ["الشِّين", "Şın"], ["الصَّاد", "Sad"], ["الضَّاد", "Dad"], ["الطَّاء", "Tı"], ["الظَّاء", "Zı"], ["العَيْن", "Ayın"], ["الغَيْن", "Gayın"], ["اللَّام", "Lam"], ["النُّون", "Nun"], ["المَدّ", "Med"], ["فيونكة", "Fiyonk"], ["نظّارة", "Gözlük"], ["البَاء", "Be"], ["الجِيم", "Cim"], ["الحَاء", "Ha"], ["الخَاء", "Hı"], ["الفَاء", "Fe"], ["القَاف", "Kaf"], ["الكَاف", "Kef"], ["المِيم", "Mim"], ["الهَاء", "He"], ["الوَاو", "Vav"], ["اليَاء", "Ye"], ["قبّعة", "Şapka"], ["بالون", "Balon"], ["وشاح", "Atkı"], ["تاج", "Taç"]];
function trDom(root) {
  if (!isTR() || root.querySelector('.parent')) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  for (const n of nodes) {
    if (n.parentElement.closest('.card,.tile,.slot,.chest,.g,.slots')) continue;   // محتوى عربي للتعلّم: لا يُترجم
    let t = n.nodeValue; if (!/[؀-ۿ]/.test(t)) continue;
    for (const [a, b] of UI_TR) if (t.includes(a)) t = t.split(a).join('⁦' + b + '⁩');
    n.nodeValue = t;
  }
}
function show(html) { screenTok++; stopVoice(); app.innerHTML = html; fitLong(); trDom(app); danceBoost = false; applyMusic(); }

/* ====================== الشاشة الرئيسية ====================== */
function isUnlocked(id) { return id === 1 || !!state.done[id - 1]; }
function nextLessonId() { for (const L of LESSONS) if (!state.done[L.id]) return L.id; return LESSONS[LESSONS.length - 1].id; }
let offlineMsg = { txt: 'جارٍ التحقق…', ok: false };
function screenHome() {
  curStep = null;
  const nid = nextLessonId(), resume = state.session && state.session.lessonId;
  show(`<div class="bar"><button class="ibtn" id="gear" aria-label="للأهل">${IC.gear}</button>
      <div class="stars">${IC.star('#f4b400')}<span>${state.stars}</span></div>
      <button class="ibtn" id="b-mute" aria-label="الموسيقى">${(state.prefs.music > 0 ? IC.note : IC.mute)}</button></div>
    <div class="stage col home" style="flex-direction:column">
      <div class="home-top">${CAT('idle', 'big')}<div class="lvlchip">المَرْحَلَة <b>${Math.min(nid, LESSONS.length)}</b><small dir="ltr">/ ${LESSONS.length}</small></div>${levelBar(curUnit())}</div>
      <button class="big-btn" id="go">▶ &nbsp;اِلْعَب</button>
      ${dailyHTML()}
      <div class="row"><button class="big-btn sec" id="lessons">🗺️ &nbsp;الرِّحْلَة</button><button class="big-btn sec" id="trs">🎁 &nbsp;كُنُوزِي</button><button class="big-btn sec" id="brk">🎈 &nbsp;اِسْتِرَاحَة</button></div>
      <div class="chip ${offlineMsg.ok ? 'good' : ''}" id="offl">${offlineMsg.txt}</div>
    </div>`);
  bindBar();
  $('#go').onclick = () => { sfx('tap'); startMusic(); startLesson(resume || nid, true); };
  $('#lessons').onclick = () => { sfx('tap'); startMusic(); screenMap(); };
  $('#trs').onclick = () => { sfx('tap'); startMusic(); screenTreasures(); };
  $('#brk').onclick = () => { sfx('tap'); startMusic(); screenBreak(); };
  $('#offl').onclick = () => { sfx('tap'); screenDownload(); };
  let t = null; const g = $('#gear');
  const down = () => { t = setTimeout(() => { t = null; screenParent(); }, 2000); }; const up = () => { if (t) clearTimeout(t); t = null; };
  g.addEventListener('pointerdown', down); g.addEventListener('pointerup', up); g.addEventListener('pointerleave', up); g.addEventListener('pointercancel', up);
}
function updateOffline(txt, ok) { offlineMsg = { txt, ok }; const e = $('#offl'); if (e) { e.textContent = txt; trDom(e.parentElement || e); e.classList.toggle('good', !!ok); } }

function screenLessons() {
  let h = '';
  for (const u of UNIT_IDS) {
    h += `<h3 style="color:${UNIT_COLOR[u]}">الوِحْدَة ${UNIT_NAME[u]}</h3><div class="lgrid">`;
    for (const L of LESSONS.filter(x => x.unit === u)) {
      const un = isUnlocked(L.id), d = state.done[L.id];
      const gl = L.type === 'letter' ? LET[L.letters[0]].g : L.type === 'read' ? 'قرأ' : L.type === 'haraka' ? 'بَ' : '★';
      const st = d ? [1, 2, 3].map(i => IC.star(i <= d.stars ? '#f4b400' : '#d7e3df')).join('') : '';
      h += `<button class="lc ${un ? '' : 'lock'}" data-id="${L.id}" ${un ? '' : 'disabled'}>
        <span class="n">${L.id}</span><span class="gl" style="color:${UNIT_COLOR[u]}">${gl}</span><span class="t">${L.title}</span>
        <span class="s">${un ? st : IC.lock}</span></button>`;
    }
    h += '</div>';
  }
  show(`${bar()}<div class="map">${h}</div>`); bindBar();
  document.querySelectorAll('.lc').forEach(b => b.onclick = () => { sfx('tap'); startLesson(+b.dataset.id, false); });
}

/* ====================== الرحلة والمكافآت ====================== */
const PIC = {"alif": ["Arı", "🐝", "أَرْنَب", "🐰"], "ba": ["Balık", "🐟", "بَطَّة", "🦆"], "ta": ["Tavşan", "🐰", "تُفَّاحَة", "🍎"], "tha": ["Saat", "⏰", "ثَعْلَب", "🦊"], "jim": ["Civciv", "🐥", "جَمَل", "🐪"], "ha": ["Havuç", "🥕", "حِصَان", "🐴"], "kha": ["Hıyar", "🥒", "خَرُوف", "🐑"], "dal": ["Dondurma", "🍦", "دُبّ", "🐻"], "dhal": ["Zebra", "🦓", "ذُرَة", "🌽"], "ra": ["Roket", "🚀", "رِيشَة", "🪶"], "zay": ["Zürafa", "🦒", "زَرَافَة", "🦒"], "sin": ["Sincap", "🐿️", "سَمَكَة", "🐟"], "shin": ["Şemsiye", "☂️", "شَمْس", "☀️"], "sad": ["Sabun", "🧼", "صَارُوخ", "🚀"], "dad": ["Domates", "🍅", "ضِفْدَع", "🐸"], "tah": ["Top", "⚽", "طَائِرَة", "✈️"], "zah": ["Zil", "🔔", "ظَرْف", "✉️"], "ain": ["Ayı", "🐻", "عِنَب", "🍇"], "ghain": ["Gemi", "🚢", "غَيْمَة", "☁️"], "fa": ["Fil", "🐘", "فِيل", "🐘"], "qaf": ["Kuş", "🐦", "قِطَّة", "🐱"], "kaf": ["Kedi", "🐱", "كَلْب", "🐶"], "lam": ["Limon", "🍋", "لَيْمُون", "🍋"], "mim": ["Muz", "🍌", "مَوْز", "🍌"], "nun": ["Nane", "🌿", "نَحْلَة", "🐝"], "heh": ["Hediye", "🎁", "هِلَال", "🌙"], "waw": ["Vapur", "⛴️", "وَرْدَة", "🌹"], "ya": ["Yumurta", "🥚", "يَد", "✋"]};
const picHTML = l => { const [t, e, a, ae] = PIC[l]; return `<div class="pics"><button class="picb" data-k="tw_${l}"><span>${e}</span><b dir="ltr">${t}</b></button><button class="picb" data-k="aw_${l}"><span>${ae}</span><b>${a}</b></button></div>`; };

const UNIT_STICKER = { 1: '🐪', 2: '🌙', 3: '🦒', 4: '☀️', 5: '🐢', 6: '🐟', 7: '🌳', 8: '🦋', 9: '🚀', 10: '🌈', 11: '🎈', 12: '⭐', 13: '🕌', 14: '📖' };
const UNIT_TOPIC = { 8: 'المَدّ', 9: 'السُّكُون', 10: 'الشَّدَّة' };
function unitLabel(u) {
  if (UNIT_TOPIC[u]) return UNIT_TOPIC[u];
  const ls = UNIT_LETTERS[u] || [];
  return ls.length ? ls.map(l => LET[l].g).join(' ') : UNIT_NAME[u];
}
function unitLessons(u) { return LESSONS.filter(x => x.unit === +u); }
function unitDone(u) { return unitLessons(u).every(L => state.done[L.id]); }
function unitOpen(u) { const f = unitLessons(u)[0]; return f && isUnlocked(f.id); }
const GEAR = [
  { s: 15, id: 'bow', n: 'فيونكة' }, { s: 50, id: 'scarf', n: 'وشاح' }, { s: 110, id: 'hat', n: 'قبّعة' },
  { s: 200, id: 'glasses', n: 'نظّارة' }, { s: 320, id: 'balloon', n: 'بالون' }, { s: 480, id: 'crown', n: 'تاج' }, { s: 700, id: 'medal', n: 'ميدالية' }];
const GEAR_SVG = {
  bow: '<g transform="translate(100 176)"><path d="M0 0-26-14v28zM0 0 26-14v28z" fill="#e63946"/><circle r="7" fill="#b5172f"/></g>',
  scarf: '<path d="M38 158q62 30 124 0l4 14q-66 32-132 0z" fill="#2a9d8f"/><path d="M128 168l10 30 14-4-8-30z" fill="#21867a"/>',
  hat: '<g class="gear-hat"><path d="M100-22 72 44h56z" fill="#8338ec"/><circle cx="100" cy="-24" r="9" fill="#ffbe0b"/><circle cx="90" cy="20" r="4" fill="#fff"/><circle cx="108" cy="2" r="4" fill="#fff"/></g>',
  glasses: '<g fill="none" stroke="#1d3557" stroke-width="5"><circle cx="70" cy="92" r="17"/><circle cx="130" cy="92" r="17"/><path d="M87 90q13-8 26 0"/></g>',
  balloon: '<g><path d="M186 120q-6-40 4-70" stroke="#555" stroke-width="2" fill="none"/><ellipse cx="192" cy="30" rx="18" ry="22" fill="#ff006e"/></g>',
  crown: '<path d="M64 36 70-6l16 22 14-30 14 30 16-22 6 42z" fill="#ffbe0b" stroke="#e09f00" stroke-width="3"/>',
  medal: '<g transform="translate(150 178)"><path d="M-8-26 0 0 8-26" stroke="#e63946" stroke-width="6" fill="none"/><circle r="13" fill="#ffbe0b" stroke="#e09f00" stroke-width="3"/></g>',
};
function gearOn() { return GEAR.filter(g => state.stars >= g.s).map(g => g.id).filter(id => !(id === 'hat' && state.stars >= 480)); }
function petGear() { return gearOn().map(id => GEAR_SVG[id]).join(''); }
function confetti() {
  const c = document.createElement('div'); c.className = 'confetti';
  const cols = ['#e63946', '#ffbe0b', '#2a9d8f', '#8338ec', '#ff006e', '#3a86ff'];
  for (let i = 0; i < 40; i++) { const p = document.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = rnd(cols); p.style.animationDelay = Math.random() * .6 + 's'; p.style.animationDuration = 1.6 + Math.random() * 1.2 + 's'; c.appendChild(p); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 3500);
}
function pagesOf(p) { const [a, b] = String(p).split('–').map(Number); const out = []; for (let i = a; i <= (b || a); i++) out.push(i); return out; }
function bookView(p) {
  const ov = document.createElement('div'); ov.className = 'book-ov';
  ov.innerHTML = `<div class="book-in">${pagesOf(p).map(n => `<figure><img src="pages/p${n}.jpg" alt="صفحة ${n}"><figcaption>صفحة ${n}</figcaption></figure>`).join('')}</div><button class="ibtn book-x" aria-label="إغلاق">✕</button>`;
  ov.onclick = e => { if (e.target === ov || e.target.closest('.book-x')) { sfx('tap'); ov.remove(); } };
  document.body.appendChild(ov);
}
function bookBtn(p) { return `<button class="bookbtn" data-pages="${p}"><img src="pages/p${pagesOf(p)[0]}.jpg" alt=""><span>${isTR() ? `<span dir="ltr">S. ${p}</span>` : `ص <bdi dir="ltr">${p}</bdi>`}</span></button>`; }
function bindBook() { document.querySelectorAll('.bookbtn').forEach(b => b.onclick = e => { e.stopPropagation(); sfx('tap'); bookView(b.dataset.pages); }); }

/* ====================== شكل اللعبة: المراحل والهدف اليومي ====================== */
const DAILY_GOAL = 3;
function today() { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function daily() { if (!state.daily || state.daily.d !== today()) state.daily = { d: today(), n: 0, got: false }; return state.daily; }
function curUnit() { const L = LESSONS.find(x => x.id === nextLessonId()); return L ? L.unit : UNIT_IDS[UNIT_IDS.length - 1]; }
function levelBar(u) {
  const ls = unitLessons(u), n = ls.filter(L => state.done[L.id]).length;
  return `<div class="isl-card" style="--c:${UNIT_COLOR[u]}"><span class="stk-mini ${unitDone(u) ? '' : 'ghost'}">${UNIT_STICKER[u]}</span>
    <div class="isl-mid"><b>${unitLabel(u)}</b><div class="pbar"><i style="width:${Math.round(n / ls.length * 100)}%"></i></div></div><span class="isl-n" dir="ltr">${n}/${ls.length}</span></div>`;
}
function dailyHTML() {
  const d = daily();
  return `<div class="daily"><b>هَدَفُ اليَوْم</b>${Array.from({ length: DAILY_GOAL }, (_, i) => `<span class="dg ${i < d.n ? 'on' : ''}">${i < d.n ? '⭐' : ''}</span>`).join('')}<span class="dg-prize ${d.n >= DAILY_GOAL ? 'on' : ''}">🏆</span></div>`;
}
function screenMap() {
  curStep = null;
  const cur = nextLessonId(), due = smartItems().length;
  let h = due >= 3 ? `<button class="big-btn smart" id="smart">🔁 &nbsp;مُرَاجَعَة ذَكِيَّة</button>` : '';
  let gi = 0;
  for (const u of UNIT_IDS) {
    const ls = unitLessons(u), n = ls.filter(L => state.done[L.id]).length, ud = n === ls.length, open = unitOpen(u);
    const ROW = 21, H = (ls.length + 1) * ROW + 6;
    const pts = []; let nodes = '';
    ls.forEach((L, k) => {
      const x = 50 + 30 * Math.sin((gi + k) * 0.8), y = k * ROW + 12; pts.push([x, y]);
      const d = state.done[L.id], un = isUnlocked(L.id), isCur = L.id === cur;
      const st = d ? `<span class="lst">${[1, 2, 3].map(i => i <= d.stars ? '★' : '☆').join('')}</span>` : '';
      nodes += `<button class="lvl ${d ? 'done' : un ? 'open' : 'lock'} ${isCur ? 'cur' : ''}" data-id="${L.id}" style="left:${x}%;top:${y}vmin">
        ${un ? `<span class="ln">${L.id}</span>` : '🔒'}${st}${isCur ? `<span class="pet-on">${CAT('happy')}</span>` : ''}</button>`;
    });
    const cx = 50 + 30 * Math.sin((gi + ls.length) * 0.8), cy = ls.length * ROW + 12; pts.push([cx, cy]);
    nodes += `<div class="chest-n ${ud ? 'open' : ''}" style="left:${cx}%;top:${cy}vmin">${ud ? UNIT_STICKER[u] : '🎁'}</div>`;
    gi += ls.length + 1;
    const path = pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');
    h += `<section class="island ${open ? '' : 'locked'}" style="--c:${UNIT_COLOR[u]}">
      <div class="isl-head"><span class="stk-mini ${ud ? '' : 'ghost'}">${UNIT_STICKER[u]}</span><b>${unitLabel(u)}</b><span dir="ltr">${n}/${ls.length}</span></div>
      <div class="isl-body" style="height:${H}vmin"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none"><path d="${path}" fill="none" stroke="var(--c)" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity=".45"/></svg>${nodes}</div></section>`;
  }
  show(`${bar()}<div class="map lvlmap">${h}</div>`); bindBar();
  document.querySelectorAll('.lvl').forEach(b => b.onclick = () => {
    const id = +b.dataset.id;
    if (!isUnlocked(id)) { sfx('no'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return; }
    sfx('tap'); startLesson(id, false);
  });
  const sm = $('#smart'); if (sm) sm.onclick = () => { sfx('tap'); startSmart(); };
  const c = $('.lvl.cur'); if (c) setTimeout(() => c.scrollIntoView({ block: 'center' }), 60);
  say(['p_map']);
}
function screenUnit(u) { screenMap(); }

function screenTreasures() {
  const st = UNIT_IDS.map(u => { const ls = unitLessons(u), n = ls.filter(L => state.done[L.id]).length; return `<div class="stk ${unitDone(u) ? 'on' : ''}"><span class="${unitDone(u) ? '' : 'ghost'}">${UNIT_STICKER[u]}</span><small dir="ltr">${n}/${ls.length}</small></div>`; }).join('');
  const gr = GEAR.map(g => { const on = state.stars >= g.s; return `<div class="gift ${on ? 'on' : ''}"><svg viewBox="0 -30 200 240" class="${on ? '' : 'ghost'}">${GEAR_SVG[g.id]}</svg><span>${on ? g.n : `<span dir="ltr">⭐ ${state.stars}/${g.s}</span>`}</span>${on ? '' : `<div class="pbar"><i style="width:${Math.round(state.stars / g.s * 100)}%"></i></div>`}</div>`; }).join('');
  show(`${bar()}<div class="map treasures"><div class="pet-big">${CAT('happy', 'big')}</div>
    <button class="big-btn sec" id="wds">🐟 &nbsp;كَلِمَاتِي</button>
    <h3>مُلْصَقَاتِي</h3><div class="stks">${st}</div><h3>هَدَايَا القِطَّة</h3><div class="gifts">${gr}</div></div>`); bindBar();
  $('#wds').onclick = () => { sfx('tap'); screenWords(); };
  say(['p_treasures']);
}
function screenWords() {
  const ls = learnedLetters().filter(l => PIC[l]);
  show(`${bar()}<div class="map words"><button class="big-btn sec back" id="bk">↩</button><h3>كَلِمَاتِي</h3><div class="wgrid">${ls.map(l => `<div class="wcard"><span class="wl" style="color:${LET[l].c}">${LET[l].g}</span>${picHTML(l)}</div>`).join('')}</div></div>`);
  bindBar(); $('#bk').onclick = () => { sfx('tap'); screenTreasures(); };
  document.querySelectorAll('.picb').forEach(b => b.onclick = () => { sfx('tap'); say([b.dataset.k]); });
  say(['p_words']);
}

/* --- المراجعة الذكية: تجمع العناصر الضعيفة أو المستحقّة من كل الدروس --- */
function smartItems() {
  const now = Date.now();
  return Object.entries(state.srs).filter(([id, v]) => v.seen > 0 && (now >= v.last + INTERVAL[v.box] * DAY || v.wrong > v.box) && !(v.box >= 4 && v.wrong === 0))
    .map(([id, v]) => ({ id, sc: v.wrong * 2 - v.box + (now - v.last) / DAY * 0.2 })).sort((a, b) => b.sc - a.sc).map(r => r.id);
}
const SMART_L = { id: 0, unit: 0, type: 'smart', title: 'مُرَاجَعَة ذَكِيَّة', pages: '7' };
function startSmart() {
  const items = smartItems().slice(0, 8); const P = [];
  for (const id of shuffle(items)) {
    const t = id[0];
    if (t === 'L') P.push({ k: 'q', game: rnd(['touch', 'clue', 'treasure']), item: id });
    else if (t === 'S') { const [, l] = id.split(':'); const pool = ['a', 'i', 'u'].map(h => `S:${l}:${h}`); if (!pool.includes(id)) pool.push(id); P.push({ k: 'q', game: 'touch', item: id, pool }); }
    else { const ws = Object.keys(state.srs).filter(x => x[0] === 'W' && x !== id); const pool = [id, ...shuffle(ws).slice(0, 3)]; const n = ITEM(id).parts.length; P.push({ k: 'q', game: n >= 2 && n <= 5 && Math.random() < .4 ? 'build' : 'wordpick', item: id, pool }); }
  }
  state.session = { lessonId: 0, plan: P, idx: 0, stars: 0, said: {}, qn: 0 }; save(); runStep();
}

/* ====================== بناء خطة الدرس ====================== */
function lettersUpTo(L) {
  const out = []; for (const x of LESSONS) { if (x.id > L.id) break; if (x.type === 'letter') x.letters.forEach(l => !out.includes(l) && out.push(l)); }
  return out;
}
function sylPool(L) {
  const hs = [...(L.mix || []), ...L.h]; const out = [];
  for (const l of L.letters) for (const h of hs) out.push(`S:${l}:${h}`);
  return out;
}
function makePlan(L) {
  const P = []; const q = (game, item, extra = {}) => P.push({ k: 'q', game, item, ...extra });
  if (L.type === 'letter') {
    const T = 'L:' + L.letters[0], prior = lettersUpTo(L).filter(l => l !== L.letters[0]).map(l => 'L:' + l);
    const rv = reviewPick('L', 3, [T]).filter(id => prior.includes(id));
    P.push({ k: 'intro', kind: 'letter', item: T });
    q('touch', T);
    if (rv[0]) q('touch', rv[0]);
    if (prior.length) q('treasure', T);
    if (prior.length) q('pic', T);
    q('write', T);
    q('clue', T);
    q('touch', T);
    if (prior.length) { q('match', T); if (rv[1]) q('match', rv[1]); }
    q('write', T);
    if (rv[2] || rv[1]) q('clue', rv[2] || rv[1]);
  } else if (L.type === 'review') {
    const ls = shuffle(L.letters.map(l => 'L:' + l));
    ls.forEach(id => q('touch', id));
    shuffle(ls).slice(0, 3).forEach(id => q('clue', id));
    shuffle(ls).slice(0, 3).forEach(id => q('match', id));
    q('treasure', shuffle(ls)[0]);
    q('pic', shuffle(ls)[0]);
    const weak = ls.slice().sort((a, b) => srsGet(b).wrong - srsGet(a).wrong)[0]; q('write', weak);
  } else if (L.type === 'haraka') {
    P.push({ k: 'intro', kind: 'haraka', hs: L.h, letters: L.letters });
    const pool = sylPool(L); const targets = shuffle(L.h.flatMap(h => L.letters.map(l => `S:${l}:${h}`)));
    const n = Math.min(7, targets.length);
    targets.slice(0, n).forEach(id => q('touch', id, { pool }));
    q('treasure', targets[n % targets.length], { pool });
    const rv = reviewPick('S', 1, targets.slice(0, n)); if (rv[0]) q('touch', rv[0], { pool });
  } else if (L.type === 'read') {
    const ws = L.words.map(w => 'W:' + w); P.push({ k: 'intro', kind: 'read', words: ws });
    shuffle(ws).slice(0, 5).forEach(id => q('wordpick', id, { pool: ws }));
    shuffle(ws).slice(0, 3).forEach(id => q('wmatch', id, { pool: ws }));
    const bw = shuffle(ws.filter(id => { const n = ITEM(id).parts.length; return n >= 2 && n <= 5; })).slice(0, 2);
    bw.forEach(id => q('build', id));
    reviewPick('W', 2, ws).forEach(id => q('wordpick', id, { pool: [...new Set([id, ...shuffle(ws).slice(0, 3)])] }));
  }
  return P;
}
function poolFor(L, step) {
  if (step.pool) return step.pool;
  if (L.type === 'smart') { const ls = []; for (const x of LESSONS) if (state.done[x.id] && x.type === 'letter') ls.push(...x.letters); return [...new Set(ls.length ? ls : ['alif', 'ba', 'ta'])].map(l => 'L:' + l); }
  if (L.type === 'review') return L.letters.map(l => 'L:' + l);
  const lp = lettersUpTo(L); const pool = lp.map(l => 'L:' + l);
  const unit = UNIT_LETTERS[L.unit]; unit.forEach(l => !lp.includes(l) && pool.push('L:' + l));
  return pool;
}
function makeOptions(L, step) {
  const n = Math.max(2, Math.min(3, state.level));
  const pool = poolFor(L, step); const t = step.item; const others = pool.filter(x => x !== t);
  let d;
  if (t[0] === 'S') { // مقاطع: نفضّل الحركة نفسها أو الحرف نفسه
    const [, l, h] = t.split(':');
    d = shuffle(others).sort((a, b) => { const sc = z => (z.split(':')[2] === h ? 1 : 0) + (z.split(':')[1] === l ? 1 : 0); return sc(b) - sc(a) + (Math.random() - .5) * .8; });
  } else d = shuffle(others);
  return shuffle([t, ...d.slice(0, n - 1)]);
}

/* ====================== جلسة الدرس ====================== */
function startLesson(id, resume) {
  const L = LESSONS.find(x => x.id === id);
  let S = state.session;
  if (!(resume && S && S.lessonId === id && S.idx < S.plan.length)) {
    S = state.session = { lessonId: id, plan: makePlan(L), idx: 0, stars: 0, said: {}, qn: 0 };
    save();
  }
  runStep();
}
function curLesson() { return state.session.lessonId === 0 ? SMART_L : LESSONS.find(x => x.id === state.session.lessonId); }
function dotsHTML() {
  const S = state.session; const n = S.plan.length;
  return `${S.lessonId ? `<div class="lvlmini">المَرْحَلَة ${S.lessonId}</div>` : ''}<div class="dots">${S.plan.map((_, i) => `<i class="${i < S.idx ? 'on' : i === S.idx ? 'cur' : ''}"></i>`).join('')}</div>`;
}
async function nextStep() { const S = state.session; S.idx++; save(); await sleep(350); runStep(); }
function runStep() {
  const S = state.session;
  if (!S) return screenHome();
  if (S.idx >= S.plan.length) return finishLesson();
  const st = S.plan[S.idx]; curStep = st; lockInput = false;
  if (st.k === 'intro') return stepIntro(st);
  if (st.game === 'write') return stepWrite(st);
  if (st.game === 'build') return stepBuild(st);
  if (st.game === 'treasure') return stepTreasure(st);
  return stepChoice(st);
}

/* --- مقدّمة --- */
function stepIntro(st) {
  const L = curLesson(); let body = '', seq = [];
  if (st.kind === 'letter') {
    const it = ITEM(st.item), l = LET[it.letter];
    body = `<div class="intro-l" style="color:${l.c}" id="big">${l.g}</div>
      <div class="row il-row"><div class="forms">${l.forms.map((f, i) => `<button data-i="${i}" style="color:${l.c}">${f}</button>`).join('')}</div>${PIC[it.letter] ? picHTML(it.letter) : ''}</div>`;
    seq = [...(L.id && LESSONS.find(x => x.unit === L.unit).id === L.id ? ['u_u' + L.unit] : []), 'p_new', it.key, ...(PIC[it.letter] ? ['tw_' + it.letter, 'aw_' + it.letter] : []), 'st_' + it.letter];
  } else if (st.kind === 'haraka') {
    const syl = st.hs.flatMap(h => st.letters.map(l => `S:${l}:${h}`)).slice(0, 4);
    body = `<div class="row">${syl.map(id => { const it = ITEM(id); return `<button class="card" data-k="${it.key}"><span class="g" style="color:${it.color}">${it.glyph}</span></button>`; }).join('')}</div>`;
    seq = st.hs.length === 1 ? ['h_' + st.hs[0], ...syl.map(id => ITEM(id).key)] : ['p_listen', ...syl.map(id => ITEM(id).key)];
  } else {
    body = `<div class="row">${st.words.map(id => { const it = ITEM(id); return `<button class="card w" data-k="${it.key}"><span class="g">${it.glyph}</span></button>`; }).join('')}</div>`;
    seq = ['p_listen', ...st.words.slice(0, 3).map(id => ITEM(id).key)];
  }
  curStep.replay = seq;
  show(`${bar({ speaker: true })}${dotsHTML()}<div class="stage col" style="flex-direction:column">${L.id ? bookBtn(L.pages) : ''}${CAT('idle')}${body}<button class="big-btn" id="nx">هَيَّا نَلْعَب</button></div>`);
  bindBar(); bindBook();
  document.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { sfx('tap'); say([b.dataset.k]); });
  document.querySelectorAll('.forms button').forEach(b => b.onclick = () => { sfx('tap'); say([ITEM(st.item).key]); });
  const big = $('#big'); if (big) big.onclick = () => say([ITEM(st.item).key]);
  $('#nx').onclick = () => { sfx('tap'); nextStep(); };
  say(seq);
}

/* --- أسئلة الاختيار --- */
function clueSVG(letter) {
  const c = CLUE_DOTS[letter]; const col = LET[letter].c;
  const bar = c.bar === 'v' ? '<rect x="95" y="10" width="14" height="100" rx="7" fill="#cdd9d6"/>' : '<rect x="30" y="62" width="144" height="14" rx="7" fill="#cdd9d6"/>';
  const dots = c.dots.map(([x, y]) => `<circle cx="${c.bar === 'v' ? 102 : 102 + x * 44}" cy="${c.bar === 'v' ? 60 : 69 + y * 26}" r="9" fill="${col}"/>`).join('');
  return `<svg viewBox="0 0 204 130">${bar}${dots}</svg>`;
}
function stepChoice(st) {
  const L = curLesson(), S = state.session, it = ITEM(st.item);
  const opts = makeOptions(L, st).map(ITEM); st.wrong = st.wrong || 0;
  const first = !S.said[st.game];
  let top = '', say1 = [], cls = '';
  const wide = it.t === 'W';
  if (st.game === 'touch' || st.game === 'wordpick') {
    const p = it.t === 'L' ? 'p_touch' : it.t === 'S' ? 'p_touch_s' : 'p_word';
    say1 = first ? [p, it.key] : [it.key]; curStep.replay = [it.key];
  } else if (st.game === 'clue') {
    top = `<div class="clue">${clueSVG(it.letter)}</div>`;
    say1 = ['p_clue', 'c_' + it.letter]; curStep.replay = say1;
  } else if (st.game === 'match') {
    const f = LET[it.letter].forms[1];
    top = `<div class="target"><span class="g" style="color:${it.color}" id="tg">${f}</span></div>`;
    say1 = first ? ['p_match'] : []; curStep.replay = ['p_match'];
  } else if (st.game === 'pic') {
    top = `<div class="target"><span class="g" style="color:${it.color}">${it.glyph}</span></div>`;
    say1 = first ? ['p_pic', it.key] : [it.key]; curStep.replay = ['p_pic', it.key];
  } else if (st.game === 'wmatch') {
    top = `<div class="parts">${it.parts.map(p => `<span data-k="${p.key}">${p.glyph}</span>`).join('')}</div>`;
    say1 = ['p_wmatch', ...it.parts.map(p => p.key)]; curStep.replay = it.parts.map(p => p.key);
  }
  S.said[st.game] = 1;
  const cards = opts.map((o, i) => `<button class="card ${wide ? 'w' : ''} ${st.game === 'pic' ? 'pc' : ''}" data-i="${i}" ${o.id === it.id ? 'data-correct="1"' : ''}>${st.game === 'pic' ? `<span class="pe">${PIC[o.letter][1]}</span><b class="pw" dir="ltr">${PIC[o.letter][0]}</b>` : `<span class="g" style="color:${o.color}">${o.glyph}</span>`}</button>`).join('');
  show(`${bar({ speaker: true })}${dotsHTML()}<div class="stage col" style="flex-direction:column">${CAT('idle')}${top}<div class="opts">${cards}</div></div>`);
  bindBar();
  const tg = $('#tg'); if (tg) tg.onclick = () => { sfx('tap'); say([it.key]); };
  document.querySelectorAll('.parts [data-k]').forEach(b => b.onclick = () => { sfx('tap'); say([b.dataset.k]); });
  document.querySelectorAll('.card[data-i]').forEach(b => b.onclick = () => onPick(st, it, b));
  if (say1.length) say(say1);
}
async function onPick(st, it, btn) {
  if (lockInput) return; const S = state.session;
  const ok = btn.hasAttribute('data-correct');
  if (ok) {
    lockInput = true; btn.classList.add('ok'); sfx('ok'); setCat('happy');
    document.querySelectorAll('.card[data-i]').forEach(b => b !== btn && b.classList.add('dim'));
    const outcome = st.wrong === 0 ? 'first' : 'retry'; srsRecord(it.id, outcome);
    adapt(st.wrong === 0);
    S.stars++; state.stars++; save(); const sn = $('#starN'); if (sn) sn.textContent = state.stars;
    const praise = Math.random() < .75 ? ['pr_' + Math.floor(Math.random() * 11)] : [];
    await say([...(st.game === 'pic' ? ['tw_' + it.letter, 'aw_' + it.letter] : [it.key]), ...praise]); await sleep(300); nextStep();
  } else {
    st.wrong++; btn.classList.add('no'); sfx('no'); setCat('think'); adapt(false);
    setTimeout(() => btn.classList.remove('no'), 450);
    if (st.wrong === 1) { // تلميح وفرصة أخرى
      const c = $('.card[data-correct]'); c && c.classList.add('hint');
      say(['p_try', it.key]);
    } else { // نتعلّم معًا
      lockInput = true; srsRecord(it.id, 'fail');
      document.querySelectorAll('.card[data-i]').forEach(b => { if (!b.hasAttribute('data-correct')) b.classList.add('dim'); });
      const c = $('.card[data-correct]'); c && c.classList.add('ok');
      const P = S.plan; const at = Math.min(P.length, S.idx + 3 + Math.floor(Math.random() * 1));
      P.splice(at, 0, { k: 'q', game: st.game, item: st.item, pool: st.pool, again: true });
      await say(['p_look', it.key]); await sleep(300); nextStep();
    }
  }
}
function adapt(good) {
  if (good) { state.streak = Math.max(0, state.streak) + 1; if (state.streak >= 4 && state.level < 3) { state.level = 3; state.streak = 0; } }
  else { state.streak = Math.min(0, state.streak) - 1; if (state.streak <= -3 && state.level > 2) { state.level = 2; state.streak = 0; } }
}


/* --- أرتّب وأكوّن: ترتيب المقاطع لتكوين الكلمة --- */
async function gameWin(st, it, wrongTotal) {
  const S = state.session; lockInput = true; sfx('ok'); setCat('happy');
  srsRecord(it.id, wrongTotal === 0 ? 'first' : wrongTotal < 3 ? 'retry' : 'fail'); adapt(wrongTotal === 0);
  S.stars++; state.stars++; save(); const sn = $('#starN'); if (sn) sn.textContent = state.stars;
  const praise = ['pr_' + Math.floor(Math.random() * 11)];
  await say([it.key, ...praise]); await sleep(300); nextStep();
}
function stepBuild(st) {
  const S = state.session, it = ITEM(st.item), parts = it.parts;
  const order = shuffle(parts.map((_, i) => i)); if (order.every((v, i) => v === i) && parts.length > 1) order.reverse();
  let pos = 0, wrong = 0, miss = 0;
  const first = !S.said.build; S.said.build = 1;
  curStep.replay = [it.key];
  show(`${bar({ speaker: true })}${dotsHTML()}<div class="stage col" style="flex-direction:column;gap:3vmin">${CAT('idle')}
    <div class="slots">${parts.map((_, i) => `<span class="slot" data-s="${i}"></span>`).join('')}</div>
    <div class="tiles">${order.map(i => `<button class="tile" data-p="${i}">${parts[i].glyph}</button>`).join('')}</div></div>`);
  bindBar();
  const hint = () => { const t = $(`.tile[data-p="${pos}"]`); t && t.classList.add('hint'); };
  document.querySelectorAll('.tile').forEach(b => b.onclick = async () => {
    if (lockInput || b.classList.contains('used')) return;
    const i = +b.dataset.p;
    if (parts[i].glyph === parts[pos].glyph) {
      sfx('tap'); document.querySelectorAll('.tile.hint').forEach(x => x.classList.remove('hint'));
      const real = (i === pos) ? b : ($(`.tile[data-p="${pos}"]:not(.used)`) || b);
      real.classList.add('used'); const sl = $(`.slot[data-s="${pos}"]`); sl.textContent = parts[pos].glyph; sl.classList.add('ok');
      say([parts[pos].key]); pos++; miss = 0;
      if (pos === parts.length) { await sleep(500); $('.slots').classList.add('done'); gameWin(st, it, wrong); }
    } else {
      wrong++; miss++; b.classList.add('no'); sfx('no'); setCat('think'); setTimeout(() => b.classList.remove('no'), 450);
      if (miss >= 2) { hint(); say(['p_look', parts[pos].key]); } else say(['p_try', parts[pos].key]);
    }
  });
  say(first ? ['p_build', it.key] : [it.key]);
}

/* --- أبحث عن الكنز: العثور على كل نسخ الهدف بين الصناديق --- */
function stepTreasure(st) {
  const L = curLesson(), S = state.session, it = ITEM(st.item);
  const pool = poolFor(L, st).filter(x => x !== it.id && ITEM(x).glyph !== it.glyph);
  const nT = state.level >= 3 ? 3 : 2, nBox = state.level >= 3 ? 8 : 6;
  const others = shuffle(pool); const ds = []; for (let k = 0; ds.length < nBox - nT && others.length; k++) ds.push(others[k % Math.min(others.length, 3)]);
  const boxes = shuffle([...Array(nT).fill(it.id), ...ds]);
  let found = 0, wrong = 0;
  const first = !S.said.treasure; S.said.treasure = 1;
  curStep.replay = [it.key];
  show(`${bar({ speaker: true })}${dotsHTML()}<div class="stage col" style="flex-direction:column;gap:2.5vmin">${CAT('idle')}
    <div class="gems">${Array(nT).fill('<i></i>').join('')}</div>
    <div class="chests">${boxes.map((id, i) => { const o = ITEM(id); return `<button class="chest" data-i="${i}" ${id === it.id ? 'data-correct="1"' : ''}><span class="g" style="color:${o.color}">${o.glyph}</span></button>`; }).join('')}</div></div>`);
  bindBar();
  document.querySelectorAll('.chest').forEach(b => b.onclick = async () => {
    if (lockInput || b.classList.contains('open')) return;
    if (b.hasAttribute('data-correct')) {
      b.classList.add('open'); sfx('ok'); document.querySelectorAll('.gems i')[found].classList.add('on'); found++;
      document.querySelectorAll('.chest.hint').forEach(x => x.classList.remove('hint'));
      if (found === nT) { await sleep(400); gameWin(st, it, wrong); } else say([it.key]);
    } else {
      wrong++; b.classList.add('no'); sfx('no'); setCat('think'); setTimeout(() => b.classList.remove('no'), 450);
      if (wrong >= 2) { const c = $('.chest[data-correct]:not(.open)'); c && c.classList.add('hint'); say(['p_look', it.key]); }
      else say(['p_try', it.key]);
    }
  });
  say(first ? ['p_treasure', it.key] : [it.key]);
}

/* --- الكتابة بالإصبع --- */
function chaikin(p, it = 3) { for (let k = 0; k < it; k++) { const q = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; q.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } q.push(p[p.length - 1]); p = q; } return p; }
function dense(p, step = 2.5) { const o = [p[0]]; for (let i = 1; i < p.length; i++) { const a = o[o.length - 1], b = p[i]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.floor(d / step); for (let k = 1; k <= n; k++) o.push([a[0] + (b[0] - a[0]) * k / (n + 1), a[1] + (b[1] - a[1]) * k / (n + 1)]); o.push(b); } return o; }
const guideCache = {};
function guideOf(letter) {
  if (guideCache[letter]) return guideCache[letter];
  const P = PATHS[letter]; const strokes = P.s.map(s => dense(chaikin(s)));
  return guideCache[letter] = { strokes, dots: P.d };
}
function stepWrite(st) {
  const it = ITEM(st.item), G = guideOf(it.letter), col = it.color;
  curStep.replay = ['p_write'];
  show(`${bar({ speaker: true })}${dotsHTML()}<div class="stage col" style="flex-direction:column;gap:2vmin">
    <div class="wrap" id="wrap"><canvas id="cg"></canvas><canvas id="ca"></canvas><canvas id="cd"></canvas></div>
    <div class="tools"><button class="ibtn" id="demo" aria-label="أعد الحركة">${IC.play}</button><button class="ibtn" id="clr" aria-label="من جديد">${IC.trash}</button></div></div>`);
  bindBar();
  const wrap = $('#wrap'), cg = $('#cg'), ca = $('#ca'), cd = $('#cd');
  const vm = Math.min(innerWidth, innerHeight) / 100, stg = $('.stage');
  const avail = stg.clientHeight - 16 * vm;
  const sz = Math.floor(Math.max(220, Math.min(innerWidth * .92, avail)));
  wrap.style.width = sz + 'px'; wrap.style.height = sz + 'px';
  const dpr = Math.min(2, devicePixelRatio || 1);
  [cg, ca, cd].forEach(c => { c.width = sz * dpr; c.height = sz * dpr; });
  const u = sz * dpr / 100; const X = c => c.getContext('2d');
  const gx = X(cg), ax = X(ca), dx = X(cd);
  const path = (ctx, pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x * u, y * u) : ctx.moveTo(x * u, y * u)); ctx.stroke(); };
  function drawGuide(pulse = 0) {
    gx.clearRect(0, 0, cg.width, cg.height); gx.lineCap = gx.lineJoin = 'round';
    gx.strokeStyle = '#dbe7e3'; gx.lineWidth = 11 * u; G.strokes.forEach(s => path(gx, s));
    gx.fillStyle = '#dbe7e3'; G.dots.forEach(([x, y]) => { gx.beginPath(); gx.arc(x * u, y * u, 6.5 * u, 0, 7); gx.fill(); });
    const s0 = G.strokes[0][0]; gx.fillStyle = '#5cb85c'; gx.beginPath(); gx.arc(s0[0] * u, s0[1] * u, (5.5 + pulse) * u, 0, 7); gx.fill();
    gx.fillStyle = '#fff'; gx.beginPath(); gx.arc(s0[0] * u, s0[1] * u, 2 * u, 0, 7); gx.fill();
  }
  drawGuide();
  // رسم الطفل
  let strokes = [], pts = [], drawing = false, misses = 0, done = false, animTok = 0;
  const all = () => strokes.flat();
  function addPt(x, y) { const last = pts[pts.length - 1]; if (last) { const d = Math.hypot(x - last[0], y - last[1]); const n = Math.floor(d / 3); for (let k = 1; k <= n; k++) pts.push([last[0] + (x - last[0]) * k / (n + 1), last[1] + (y - last[1]) * k / (n + 1)]); } pts.push([x, y]); }
  function pos(e) { const r = cd.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; }
  function seg(a, b) { dx.strokeStyle = col; dx.lineCap = dx.lineJoin = 'round'; dx.lineWidth = 8 * u; dx.beginPath(); dx.moveTo(a[0] * u, a[1] * u); dx.lineTo(b[0] * u, b[1] * u); dx.stroke(); }
  cd.addEventListener('pointerdown', e => { if (done) return; e.preventDefault(); stopAnim(); cd.setPointerCapture(e.pointerId); drawing = true; pts = []; const p = pos(e); addPt(...p); dx.fillStyle = col; dx.beginPath(); dx.arc(p[0] * u, p[1] * u, 4 * u, 0, 7); dx.fill(); });
  cd.addEventListener('pointermove', e => { if (!drawing || done) return; e.preventDefault(); const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; for (const q of (ev.length ? ev : [e])) { const p = pos(q); const l = pts[pts.length - 1]; addPt(...p); seg(l, p); } });
  const end = e => { if (!drawing) return; drawing = false; strokes.push(pts); pts = []; evaluate(); };
  cd.addEventListener('pointerup', end); cd.addEventListener('pointercancel', end);
  cd.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  function score() {
    const P = all(); if (!P.length) return { cov: 0, dots: false, prec: 0, len: 0 };
    const near = (q, r) => P.some(p => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 < r * r);
    const gs = G.strokes.flat(); const cov = gs.filter(q => near(q, 14)).length / gs.length;
    const dotsOk = G.dots.every(d => near(d, 14));
    const gAll = [...gs, ...G.dots]; let good = 0; for (const p of P) if (gAll.some(q => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 < 20 * 20)) good++;
    return { cov, dots: dotsOk, prec: good / P.length, len: P.length };
  }
  async function evaluate() {
    const r = score(); if (done) return;
    if (r.cov >= 0.8 && r.dots && r.prec >= 0.55) {
      done = true; lockInput = true; setCat('happy'); sfx('ok');
      const S = state.session; S.stars++; state.stars++; save(); const sn = $('#starN'); if (sn) sn.textContent = state.stars;
      await say(['pr_' + Math.floor(Math.random() * 11)]); await sleep(250); nextStep();
    } else if (r.len > 260 || strokes.length >= 6 || (r.cov >= 0.8 && r.dots && r.prec < .55)) {
      misses++; strokes = []; dx.clearRect(0, 0, cd.width, cd.height); setCat('think'); sfx('no');
      if (misses >= 2) { done = true; await say(['p_look']); await playDemo(); await sleep(400); nextStep(); }
      else { say(['p_try', 'p_start']); playDemo(); }
    }
  }
  // العرض التوضيحي البطيء
  function stopAnim() { animTok++; ax.clearRect(0, 0, ca.width, ca.height); drawGuide(); }
  async function playDemo() {
    const tok = ++animTok; ax.clearRect(0, 0, ca.width, ca.height); drawGuide();
    const speed = 42; // وحدة/ثانية
    for (const s of G.strokes) {
      let acc = 0;
      for (let i = 1; i < s.length; i++) {
        const a = s[i - 1], b = s[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]); const steps = Math.max(1, Math.round(d / speed * 60));
        for (let k = 1; k <= steps; k++) {
          if (tok !== animTok) return;
          const x = a[0] + (b[0] - a[0]) * k / steps, y = a[1] + (b[1] - a[1]) * k / steps;
          ax.strokeStyle = col + '66'; ax.lineCap = 'round'; ax.lineWidth = 8 * u; ax.beginPath(); ax.moveTo(a[0] * u, a[1] * u); ax.lineTo(x * u, y * u); ax.stroke();
          hand(x, y); await new Promise(r => requestAnimationFrame(r));
        }
        if (tok !== animTok) return;
      }
    }
    for (const d of G.dots) { if (tok !== animTok) return; ax.fillStyle = col + '88'; ax.beginPath(); ax.arc(d[0] * u, d[1] * u, 6.5 * u, 0, 7); ax.fill(); hand(d[0], d[1]); await sleep(420); }
    await sleep(350); if (tok === animTok) { ax.clearRect(0, 0, ca.width, ca.height); drawGuide(); }
  }
  const handCache = { x: 0, y: 0 };
  function hand(x, y) { // نقطة تتحرك (الإصبع)
    // نمسح الطبقة ونعيد الأثر لتجنّب البقايا
    ax.save(); ax.fillStyle = '#ffffff'; ax.globalAlpha = .0; ax.restore();
    ax.fillStyle = '#f4a259'; ax.beginPath(); ax.arc(x * u, y * u, 3.2 * u, 0, 7); ax.fill();
  }
  $('#demo').onclick = () => { sfx('tap'); strokes = []; dx.clearRect(0, 0, cd.width, cd.height); playDemo(); };
  $('#clr').onclick = () => { sfx('tap'); strokes = []; dx.clearRect(0, 0, cd.width, cd.height); stopAnim(); };
  window.__write = { score, G, get strokes() { return strokes; } };
  say(['p_write', 'p_start']).then(() => { if (!done) playDemo(); });
  playDemo();
}

/* --- نهاية الدرس --- */
async function finishLesson() {
  curStep = null;
  const S = state.session, L = curLesson();
  const qn = S.plan.filter(s => s.k === 'q' && !s.again).length; const ratio = qn ? Math.min(1, S.stars / qn) : 1;
  const n = ratio >= .85 ? 3 : ratio >= .55 ? 2 : 1;
  const gearBefore = gearOn().length, unitBefore = L.id ? unitDone(L.unit) : true;
  if (L.id) { const prev = state.done[L.id]; state.done[L.id] = { stars: Math.max(n, prev ? prev.stars : 0), times: (prev ? prev.times : 0) + 1 }; }
  state.session = null; save();
  const newSticker = L.id && !unitBefore && unitDone(L.unit) ? UNIT_STICKER[L.unit] : '';
  const newGear = gearOn().length > gearBefore ? GEAR.filter(g => state.stars >= g.s).pop() : null;
  const nid = L.id ? LESSONS.find(x => x.id === L.id + 1) : null;
  const dd = daily(); let dailyNow = false;
  if (L.id) { dd.n++; if (dd.n >= DAILY_GOAL && !dd.got) { dd.got = true; dailyNow = true; state.stars += 5; } save(); }
  const extra = (newSticker ? `<div class="reward"><span class="big-stk">${newSticker}</span><b>مُلْصَقٌ جَدِيد!</b></div>` : '')
    + (newGear ? `<div class="reward"><svg viewBox="0 -30 200 240" class="gift-svg">${GEAR_SVG[newGear.id]}</svg><b>هَدِيَّةٌ لِلْقِطَّة!</b></div>` : '');
  show(`${bar()}<div class="stage col celebrate" style="flex-direction:column">${CAT('happy', 'big')}
    <div class="stars-row">${[1, 2, 3].map(i => IC.star(i <= n ? '#f4b400' : '#d7e3df').replace('<svg', `<svg class="${i <= n ? 'pop' : ''}" style="animation-delay:${i * .25}s"`)).join('')}</div>
    <h2 class="title">${L.id ? (isTR() ? `<span dir="ltr">Seviye ${L.id} tamam!</span>` : `المَرْحَلَة ${L.id} تَمَّت!`) : 'أَحْسَنْتَ يَا جَوَاد!'}</h2>${dailyHTML()}${dailyNow ? `<div class="reward"><span class="big-stk">🏆</span><b>هَدَفُ اليَوْم! +5 ⭐</b></div>` : ''}${extra ? `<div class="row">${extra}</div>` : ''}
    <div class="row">${nid ? `<button class="big-btn" id="nxt">${isTR() ? `<span dir="ltr">Seviye ${nid.id} ▶</span>` : `▶ &nbsp;المَرْحَلَة ${nid.id}`}</button>` : ''}<button class="big-btn sec" id="mp">🗺️</button><button class="big-btn sec" id="hm">اِسْتِرَاحَة</button></div></div>`);
  bindBar(); sfx('star'); confetti();
  $('#hm').onclick = () => { sfx('tap'); screenBreak(); };
  $('#mp').onclick = () => { sfx('tap'); screenMap(); };
  const nx = $('#nxt'); if (nx) nx.onclick = () => { sfx('tap'); startLesson(nid.id, false); };
  say(['p_done', ...(dailyNow ? ['p_daily'] : []), ...(newSticker ? ['p_sticker'] : []), ...(newGear ? ['p_gift'] : [])]);
}

/* ====================== الاستراحة ====================== */
function learnedLetters() { const ls = []; for (const x of LESSONS) if (state.done[x.id] && x.letters) ls.push(...x.letters); const u = [...new Set(ls)]; return u.length ? u : ['alif', 'ba', 'ta', 'tha']; }
function screenBreak() {
  curStep = null;
  show(`${bar()}<div class="stage col" style="flex-direction:column;gap:3vmin">${CAT('happy')}
    <h2 class="title">وَقْتُ الاسْتِرَاحَة</h2>
    <div class="row brk">
      <button class="brk-b" id="bk-bal" style="--c:#ff006e"><span>🎈</span><b>البَالُونَات</b></button>
      <button class="brk-b" id="bk-draw" style="--c:#3a86ff"><span>🎨</span><b>الرَّسْم</b></button>
      <button class="brk-b" id="bk-dance" style="--c:#8338ec"><span>🕺</span><b>الرَّقْص</b></button></div></div>`);
  bindBar();
  $('#bk-bal').onclick = () => { sfx('tap'); breakBalloons(); };
  $('#bk-draw').onclick = () => { sfx('tap'); breakDraw(); };
  $('#bk-dance').onclick = () => { sfx('tap'); breakDance(); };
  say(['p_break']);
}
function breakBack() { return `<button class="ibtn brk-back" id="bk-back" aria-label="رجوع">↩</button>`; }
function bindBack(cleanup) { $('#bk-back').onclick = () => { sfx('tap'); cleanup && cleanup(); screenBreak(); }; }

/* فرقعة البالونات */
function breakBalloons() {
  show(`${bar()}<div class="sky" id="sky">${breakBack()}<div class="popn" id="popn">0</div></div>`); bindBar();
  const sky = $('#sky'), ls = learnedLetters(), cols = ['#ff006e', '#3a86ff', '#ffbe0b', '#2a9d8f', '#8338ec', '#fb5607', '#7cb518'];
  let n = 0, alive = true; const tok = screenTok;
  const spawn = () => {
    if (!alive || tok !== screenTok) return;
    const b = document.createElement('button'); b.className = 'balloon';
    const hasL = Math.random() < .55, l = rnd(ls);
    b.style.left = (5 + Math.random() * 80) + '%'; b.style.setProperty('--c', rnd(cols)); b.style.animationDuration = (6 + Math.random() * 4) + 's';
    b.innerHTML = hasL ? `<span>${LET[l].g}</span>` : '';
    b.onpointerdown = () => { if (b.classList.contains('pop')) return; b.classList.add('pop'); sfx('pop'); n++; $('#popn').textContent = n; if (hasL) say(['l_' + l]); if (n % 10 === 0) { confetti(); say(['pr_' + Math.floor(Math.random() * 11)]); } setTimeout(() => b.remove(), 350); };
    b.addEventListener('animationend', () => b.remove());
    sky.appendChild(b); setTimeout(spawn, 700 + Math.random() * 600);
  };
  bindBack(() => { alive = false; });
  say(['p_balloons']); spawn();
}

/* لوح الرسم الحرّ */
function breakDraw() {
  const cols = ['#e63946', '#fb5607', '#ffbe0b', '#7cb518', '#2a9d8f', '#3a86ff', '#8338ec', '#ff006e', '#6d4c41', '#1d3557'];
  const stamps = ['⭐', '🐱', '🌙', '🌸', '❤️', '🐟', '☀️', '🎈'];
  show(`${bar()}<div class="drawwrap">${breakBack()}<canvas id="pad"></canvas>
    <div class="tools"><div class="pal">${cols.map((c, i) => `<button class="sw ${i === 0 ? 'on' : ''}" data-c="${c}" style="background:${c}"></button>`).join('')}
      <button class="sw er" data-c="erase">🧽</button></div>
      <div class="pal">${stamps.map(s => `<button class="st" data-s="${s}">${s}</button>`).join('')}<button class="st clr" id="clr">🗑️</button></div></div></div>`); bindBar();
  const cv = $('#pad'), ctx = cv.getContext('2d'), r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.scale(dpr, dpr); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, r.width, r.height);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  let color = cols[0], stamp = null, last = null;
  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); const p = pos(e);
    if (stamp) { ctx.font = `${Math.min(r.width, r.height) * .12}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(stamp, p[0], p[1]); sfx('pop'); return; }
    last = p; ctx.beginPath(); ctx.arc(p[0], p[1], (color === 'erase' ? 22 : 7), 0, 7); ctx.fillStyle = color === 'erase' ? '#fff' : color; ctx.fill(); };
  cv.onpointermove = e => { if (!last) return; const p = pos(e); ctx.strokeStyle = color === 'erase' ? '#fff' : color; ctx.lineWidth = color === 'erase' ? 44 : 14; ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(...p); ctx.stroke(); last = p; };
  cv.onpointerup = cv.onpointercancel = () => { last = null; };
  document.querySelectorAll('.sw').forEach(b => b.onclick = () => { sfx('tap'); color = b.dataset.c; stamp = null; document.querySelectorAll('.sw,.st').forEach(x => x.classList.remove('on')); b.classList.add('on'); });
  document.querySelectorAll('.st[data-s]').forEach(b => b.onclick = () => { sfx('tap'); stamp = b.dataset.s; document.querySelectorAll('.sw,.st').forEach(x => x.classList.remove('on')); b.classList.add('on'); });
  $('#clr').onclick = () => { sfx('no'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, r.width, r.height); };
  bindBack(); say(['p_draw']);
}

/* رقصة القطة والحركة */
function breakDance() {
  const MV = ['🐸', '🙌', '👃', '🌀', '👏', '🦶', '✈️', '🗿'];
  show(`${bar()}<div class="stage col dance" style="flex-direction:column;gap:2vmin">${breakBack()}<div class="dcat">${CAT('happy', 'big')}</div>
    <div class="mvem" id="mvem">🎵</div><div class="dots" id="dprog">${MV.map(() => '<i></i>').join('')}</div></div>`); bindBar();
  const tok = screenTok, oldLv = state.prefs.music;
  danceBoost = true; startMusic(); applyMusic();   // الموسيقى أعلى قليلًا أثناء الرقص فقط
  let i = 0; const order = shuffle(MV.map((_, k) => k));
  const next = async () => {
    if (tok !== screenTok) return;
    if (i >= order.length) { confetti(); sfx('star'); await say(['p_done']); danceBoost = false; if (tok === screenTok) screenBreak(); return; }
    const k = order[i]; $('#mvem').textContent = MV[k]; $('#mvem').classList.remove('bump'); void $('#mvem').offsetWidth; $('#mvem').classList.add('bump');
    document.querySelectorAll('#dprog i')[i].classList.add('on'); i++;
    await say(['mv_' + k]);
    setTimeout(next, 4500);
  };
  bindBack(() => { danceBoost = false; applyMusic(); });
  say(['p_dance']).then(() => setTimeout(next, 600));
}

/* ====================== للأهل ====================== */
async function screenParent() {
  const keys = Object.keys(AUD);
  let h = `<h3>الصوت</h3>
    <label>الموسيقى <input type="range" id="r-m" min="0" max="1" step="0.05" value="${state.prefs.music}"></label>
    <label>الكلام <input type="range" id="r-v" min="0" max="1" step="0.05" value="${state.prefs.voice}"></label>
    <label><input type="checkbox" id="c-mute" ${state.prefs.mute ? 'checked' : ''}> كتم الصوت كله</label>
    <h3>لغة الشرح لجواد / Açıklama dili</h3><p class="note">الحروف والمقاطع والكلمات والسور تبقى بالعربية دائمًا. التعليمات والتشجيع وأسماء الحروف (Elif، Be…) والحركات (üstün، esre، ötre) تتبع اللغة المختارة.</p>
    <label><input type="radio" name="lang" value="tr" ${state.prefs.lang === 'tr' ? 'checked' : ''}> Türkçe</label> &nbsp; <label><input type="radio" name="lang" value="ar" ${state.prefs.lang !== 'tr' ? 'checked' : ''}> العربية</label>
    <h3>التقدّم</h3><p class="note">النجوم: ${state.stars} — الدروس المكتملة: ${Object.keys(state.done).length} من ${LESSONS.length}<br>حالة التحميل: ${offlineMsg.txt}</p>
    <button class="btn" id="dlgo">تنزيل الكتاب كاملًا / حالة التنزيل</button> <button class="btn red" id="reset">مسح التقدّم</button>
    <details><summary>الدروس وصفحات الكتاب (${LESSONS.length})</summary><p class="note">${LESSONS.map(L => `${L.id}. ${L.title} — ص ${L.pages}`).join('<br>')}</p></details>
    <h3>تسجيل صوتكم بدل الصوت الآلي (اختياري)</h3><p class="note">اضغطوا «سجّل» ثم «إيقاف». التسجيل يُحفظ على الجهاز فقط ويُستعمل بدل الصوت الآلي.</p><div id="recs">`;
  const PRAISE = k => /^pr_/.test(k) || ['p_done', 'p_hello', 'p_pause', 'p_sticker', 'p_gift', 'p_treasures'].includes(k);
  const groups = { '⭐ أصوات التشجيع — سجّلوها بصوتكم': PRAISE, 'حروف': k => k.startsWith('l_'), 'مقاطع': k => k.startsWith('s_'), 'مقاطع السكون والشدّة والتنوين': k => /^(z_|d_|t_|dt_)/.test(k), 'كلمات وآيات': k => k.startsWith('w_'), 'تعليمات أخرى': k => !PRAISE(k) && /^(p_|h_|c_|st_|u_)/.test(k) };
  for (const [gn, f] of Object.entries(groups)) {
    const ks = keys.filter(f); h += `<details ${gn.startsWith('⭐') ? 'open' : ''}><summary>${gn} (${ks.length}) — المسجَّل: ${ks.filter(k => custom.has(k)).length}</summary>`;
    for (const k of ks) h += `<div class="rec ${custom.has(k) ? 'has' : ''}" data-k="${k}"><b>${AUD[k].label} — ${AUD[k].text}${TRA[k] ? ' / <span dir="ltr">' + TRA[k].text + '</span>' : ''}</b><button class="btn" data-a="play">استمع</button><button class="btn" data-a="rec">سجّل</button><button class="btn" data-a="del">حذف</button></div>`;
    h += '</details>';
  }
  h += '</div>';
  show(`<div class="bar"><button class="ibtn" id="b-home">${IC.home}</button><h2 class="title" style="font-size:6vmin">إعدادات الأهل</h2><span style="width:10vmin"></span></div><div class="parent">${h}</div>`);
  $('#b-home').onclick = screenHome;
  $('#r-m').oninput = e => { state.prefs.music = +e.target.value; save(); applyMusic(); };
  $('#r-v').oninput = e => { state.prefs.voice = +e.target.value; save(); };
  $('#c-mute').onchange = e => { state.prefs.mute = e.target.checked; save(); applyMusic(); };
  $('#dlgo').onclick = () => screenDownload();
  document.querySelectorAll('input[name=lang]').forEach(r => r.onchange = () => { state.prefs.lang = r.value; save(); sfx('ok'); say(['pr_0']); });
  let rc = 0; $('#reset').onclick = e => { if (++rc < 2) { e.target.textContent = 'اضغط مرة أخرى للتأكيد'; return; } state.stars = 0; state.done = {}; state.srs = {}; state.session = null; state.level = 2; save(); screenHome(); };
  let mr = null, mk = null, chunks = [];
  $('#recs').onclick = async e => {
    const b = e.target.closest('button'); if (!b) return; const row = b.closest('.rec'), k = row.dataset.k, a = b.dataset.a;
    if (a === 'play') say([k]);
    else if (a === 'del') { await IDB.del(k); custom.delete(k); row.classList.remove('has'); }
    else if (a === 'rec') {
      if (mr && mr.state === 'recording') { mr.stop(); return; }
      try {
        const stm = await navigator.mediaDevices.getUserMedia({ audio: true }); chunks = []; mr = new MediaRecorder(stm); mk = k;
        mr.ondataavailable = ev => chunks.push(ev.data);
        mr.onstop = async () => { stm.getTracks().forEach(t => t.stop()); const blob = new Blob(chunks, { type: mr.mimeType }); await IDB.put(mk, blob); custom.set(mk, URL.createObjectURL(blob)); b.textContent = 'سجّل'; row.classList.add('has'); };
        mr.start(); b.textContent = 'إيقاف';
      } catch (err) { alert('تعذّر الوصول إلى الميكروفون'); }
    }
  };
}

/* ====================== العمل دون إنترنت ====================== */
const DL = { running: false, paused: false, done: 0, total: 0, bytes: 0, totalBytes: 0, ready: false, err: '' };
function dlRender() {
  const pct = DL.totalBytes ? Math.round(DL.bytes / DL.totalBytes * 100) : 0;
  const X = (a, t) => isTR() ? t : a;
  if (DL.ready) updateOffline(X('جاهز للتعلّم بدون إنترنت ✓', 'İnternetsiz öğrenmeye hazır ✓'), true);
  else if (DL.paused) updateOffline(X(`التنزيل متوقّف ${pct}٪ — المس للمتابعة`, `İndirme duraklatıldı %${pct} — devam için dokun`), false);
  else if (DL.err) updateOffline(X(DL.err, 'İnternet yok — bağlanınca devam edecek'), false);
  else if (DL.running) updateOffline(X(`جارٍ تنزيل الكتاب… ${pct}٪`, `Kitap indiriliyor… %${pct}`), false);
  const b = $('#dlbar'); if (b) { b.style.width = pct + '%'; $('#dlpct').textContent = isTR() ? '%' + pct : pct + '٪'; $('#dlinfo').textContent = isTR() ? `${DL.done} / ${DL.total} dosya — ${(DL.bytes / 1048576).toFixed(1)} / ${(DL.totalBytes / 1048576).toFixed(1)} MB` : `${DL.done} من ${DL.total} ملفًا — ${(DL.bytes / 1048576).toFixed(1)} من ${(DL.totalBytes / 1048576).toFixed(1)} ميغابايت`; $('#dlmsg').textContent = offlineMsg.txt; const pb = $('#dlpause'); if (pb) { pb.textContent = DL.paused ? '▶ متابعة' : '⏸ إيقاف مؤقت'; pb.style.display = DL.ready ? 'none' : ''; } }
}
async function sha(buf) { const d = await crypto.subtle.digest('SHA-1', buf); return [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 10); }
async function syncMedia() {
  if (DL.running || !window.caches) return; DL.running = true; DL.err = ''; DL.ready = false;
  try {
    let man; try { man = await (await fetch('precache.json', { cache: 'no-store' })).json(); } catch (e) { const c = await caches.match('precache.json'); man = c && await c.json(); }
    if (!man || !man.media) throw new Error('no manifest');
    const media = await caches.open('jawad-media'); const legacy = (await caches.has('jawad-legacy')) ? await caches.open('jawad-legacy') : null;
    const base = new URL('.', location.href).pathname, have = {};
    for (const r of await media.keys()) { const u = new URL(r.url); const rel = u.pathname.startsWith(base) ? u.pathname.slice(base.length) : u.pathname; have[decodeURIComponent(rel)] = u.searchParams.get('h'); }
    const ents = Object.entries(man.media); DL.total = ents.length; DL.totalBytes = ents.reduce((a, [, v]) => a + v[1], 0); DL.done = 0; DL.bytes = 0;
    const todo = [];
    for (const [p, [h, sz]] of ents) { if (have[p] === h) { DL.done++; DL.bytes += sz; } else todo.push([p, h, sz]); }
    dlRender();
    const put = async (p, h, resp) => { for (const k of await media.keys(p, { ignoreSearch: true })) await media.delete(k); await media.put(`${p}?h=${h}`, resp); };
    let i = 0;
    const worker = async () => {
      while (i < todo.length) {
        if (DL.paused) return; if (!navigator.onLine && !legacy) { DL.err = 'لا يوجد إنترنت — سيُستأنف التنزيل تلقائيًا'; return; }
        const [p, h, sz] = todo[i++]; let ok = false;
        if (legacy) { const old = await legacy.match(p, { ignoreSearch: true }); if (old) { const buf = await old.clone().arrayBuffer(); if (await sha(buf) === h) { await put(p, h, new Response(buf, { headers: { 'Content-Type': old.headers.get('Content-Type') || '' } })); ok = true; } } }
        for (let t = 0; !ok && t < 3; t++) { try { const r = await fetch(`${p}?h=${h}`, { cache: 'no-store' }); if (r.ok) { await put(p, h, r); ok = true; } } catch (e) { await sleep(800 * (t + 1)); } }
        if (ok) { DL.done++; DL.bytes += sz; dlRender(); }
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    if (DL.done === DL.total) {
      const keep = new Set(ents.map(([p, [h]]) => `${p}?h=${h}`));
      for (const r of await media.keys()) { const u = new URL(r.url); if (![...keep].some(k => u.href.endsWith(k))) await media.delete(r); }
      if (legacy) await caches.delete('jawad-legacy');
      DL.ready = true; window.__offlineReady = true;
    } else if (!DL.paused && !DL.err) DL.err = `ينقص ${DL.total - DL.done} ملفًا — سيُعاد المحاولة`;
  } catch (e) { DL.err = 'تعذّر تجهيز العمل دون إنترنت'; }
  DL.running = false; dlRender();
  if (!DL.ready && !DL.paused) setTimeout(() => { if (navigator.onLine) syncMedia(); }, 15000);
}
window.addEventListener('online', () => { if (!DL.ready && !DL.paused) syncMedia(); });
function screenDownload() {
  show(`${bar()}<div class="stage col dl" style="flex-direction:column;gap:3vmin">${CAT(DL.ready ? 'happy' : 'idle', 'big')}
    <h2 class="title">تَنْزِيلُ الكِتَاب</h2>
    <div class="dlwrap"><div id="dlbar"></div><span id="dlpct"></span></div><p class="note" id="dlinfo"></p><p class="chip" id="dlmsg"></p>
    <button class="big-btn sec" id="dlpause"></button></div>`); bindBar();
  $('#dlpause').onclick = () => { sfx('tap'); DL.paused = !DL.paused; if (!DL.paused) syncMedia(); dlRender(); };
  dlRender();
}
async function offlineSetup() {
  if (!('serviceWorker' in navigator) || !window.caches) { updateOffline('هذا المتصفح لا يدعم العمل دون إنترنت', false); return; }
  try {
    const reg = await navigator.serviceWorker.register('sw.js');
    if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => { if (!window.__swReloaded) { window.__swReloaded = 1; location.reload(); } });
    reg.update().catch(() => {});
    await navigator.serviceWorker.ready;
  } catch (e) {}
  syncMedia();
}

/* ====================== البدء ====================== */
document.addEventListener('contextmenu', e => e.preventDefault());
(async () => {
  try { AUD = await (await fetch('audio/audio.json')).json(); } catch (e) {}
  try { TRA = await (await fetch('audio/tr/audio.json')).json(); } catch (e) {}
  await loadCustom();
  screenHome();
  offlineSetup();
  window.__jawad = { DL, state: () => state, LESSONS, ITEM, say, music: () => musicEl, custom: () => [...custom.keys()] };
})();
})();
