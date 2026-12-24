const $ = s => document.querySelector(s), ALL = PLACES.flatMap(p => p.terms), BY = Object.fromEntries(ALL.map(t => [t.id, t]));
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('gw-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('gw-' + k, JSON.stringify(v)); } catch { } } };

/* ---- cards ---- */
const COST = { l: ['Light on a phone', '25%'], m: ['Medium on a phone', '55%'], h: ['Heavy on a phone', '100%'] };
const cost = c => { if (!c) return ''; const [k, t] = c.split(':'); return `<div class="cost"><s style="--v:${COST[k][1]}"></s>${t || COST[k][0]}</div>`; };
const pic = t => t.room ? `<div class="pic split"><canvas class="a" width="640" height="400"></canvas><canvas class="b" width="640" height="400"></canvas><input type="range" min="0" max="100" value="50" aria-label="Compare ${esc(t.name)}: ${t.room[3]} and ${t.room[4]}"><i></i><em>${t.room[3]}</em><em>${t.room[4]}</em></div>`
  : t.hear ? `<div class="pic"><canvas width="640" height="400"></canvas><div class="hear"><button data-hear="${t.hear}" data-on="0">Hear without</button><button data-hear="${t.hear}" data-on="1">Hear with</button></div></div>`
  : `<div class="pic ${t.single ? '' : 'pair'}"><canvas width="640" height="400" role="img" aria-label="Moving drawing: ${esc(t.name)}"></canvas>${t.single ? '' : `<em>${t.l}</em><em>${t.r}</em>`}</div>`;
$('main').innerHTML = PLACES.map(p => `<section class="band place ${p.tone}" id="${p.id}"><h2>${p.name}</h2><p>${p.lead}</p><div class="cards">${p.terms.map(t =>
  `<article id="w-${t.id}">${pic(t)}<h3>${t.name}</h3><p class="what">${esc(t.what)}</p><p class="say">Say: <q>${esc(t.say)}</q></p>${cost(t.cost)}<div class="act"><button class="add" data-add="${t.id}" aria-pressed="false">Add to my request</button></div></article>`).join('')}</div></section>`).join('');
$('nav').innerHTML = PLACES.map(p => `<a href="#${p.id}">${p.name}</a>`).join('');
$('#sets').insertAdjacentHTML('beforeend', SETS.map((s, i) => `<div><b>${s.name}</b><span>${s.ids.map(i => BY[i].name).join(', ')}</span><button data-set="${i}">Add these ${s.ids.length}</button></div>`).join(''));

/* ---- request ---- */
let picks = store.get('picks', []).filter(i => BY[i]);
$('#note').value = store.get('note', ''); $('#game').value = store.get('game', 'the runner'); if (!$('#game').value) $('#game').selectedIndex = 0;
const text = () => `For ${$('#game').value}, please do this:\n\n` + picks.map((i, n) => `${n + 1}. ${BY[i].name}: ${BY[i].say}`).join('\n') + ($('#note').value.trim() ? `\n\nAlso: ${$('#note').value.trim()}` : '');
const show = () => {
  store.set('picks', picks); const n = picks.length;
  $('#n').textContent = n ? `${n} ${n > 1 ? 'words' : 'word'} in your request` : ''; $('#bar').hidden = !n;
  document.querySelectorAll('[data-add]').forEach(b => { const on = picks.includes(b.dataset.add); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Added, tap to remove' : 'Add to my request'; });
  document.querySelectorAll('[data-set]').forEach(b => { const s = SETS[b.dataset.set]; b.disabled = s.ids.every(i => picks.includes(i)); b.textContent = b.disabled ? 'Added' : `Add these ${s.ids.length}`; });
  $('#list').innerHTML = picks.map(i => `<li><span><b>${BY[i].name}</b>${esc(BY[i].say)}</span><button data-drop="${i}" aria-label="Remove ${esc(BY[i].name)}">Remove</button></li>`).join('') || '<li>Nothing here yet.</li>';
  $('#raw').value = text();
};
const copy = async b => { const was = b.textContent; $('#raw').value = text(); try { await navigator.clipboard.writeText(text()); b.textContent = 'Copied'; } catch { if (!$('#req').open) $('#req').showModal(); $('#raw').hidden = $('#rawl').hidden = false; $('#raw').focus(); $('#raw').select(); return; } setTimeout(() => b.textContent = was, 1600); };
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.add) { picks = picks.includes(d.add) ? picks.filter(i => i !== d.add) : [...picks, d.add]; show(); }
  if (d.set) { picks = [...new Set([...picks, ...SETS[d.set].ids])]; show(); }
  if (d.drop) { picks = picks.filter(i => i !== d.drop); show(); }
  if (d.hear) { SOUND.play(d.hear, d.on === '1'); hearing = { name: d.hear, on: d.on === '1', at: performance.now() }; }
});
$('#open').onclick = () => $('#req').showModal(); $('#close').onclick = () => $('#req').close(); $('#req').onclick = e => { if (e.target === $('#req')) $('#req').close(); };
$('#copy').onclick = e => copy(e.target); $('#copy2').onclick = e => copy(e.target); $('#clear').onclick = () => { picks = []; show(); };
$('#note').oninput = e => { store.set('note', e.target.value); $('#raw').value = text(); }; $('#game').onchange = e => { store.set('game', e.target.value); $('#raw').value = text(); };
let hearing = null; show();

/* ---- search: every typed word that means something is looked for in the name, the everyday words and the meaning ---- */
const STOP = new Set('a an the to of in on is are it i my me we want make more and or for with so be this that like not very should can add give have has do does when how what some'.split(' '));
const words = s => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean), IDX = ALL.map(t => ({ t, a: words(t.name), k: words(t.kw), w: words(t.what).filter(x => !STOP.has(x)) }));
const near = (a, b) => a === b ? 3 : (a.length > 2 && b.startsWith(a)) ? 2 : (b.length > 3 && a.startsWith(b)) || (a.length > 4 && b.length > 4 && a.slice(0, 5) === b.slice(0, 5)) ? 1.4 : 0;
const best = (q, l) => l.reduce((m, x) => Math.max(m, near(q, x)), 0);
const find = () => {
  const raw = words($('#q').value), q = raw.filter(x => !STOP.has(x) && x.length > 1); let hit = null;
  if (q.length) { const sc = IDX.map(o => [o.t.id, q.reduce((s, x) => s + Math.max(best(x, o.a) * 2, best(x, o.k) * 1.3, best(x, o.w) * .7), 0)]), top = Math.max(...sc.map(s => s[1])); hit = new Set(sc.filter(s => s[1] > 1.2 && s[1] >= top * .66).map(s => s[0])); }
  ALL.forEach(t => $('#w-' + t.id).hidden = !!hit && !hit.has(t.id));
  PLACES.forEach(p => $('#' + p.id).hidden = !!hit && !p.terms.some(t => hit.has(t.id)));
  $('#sets').hidden = $('nav').hidden = !!hit; $('#none').hidden = !hit || hit.size > 0; $('#count').textContent = hit ? `${hit.size} found` : `${ALL.length} words`;
};
$('#q').oninput = () => { const at = $('#find').offsetTop; find(); if (scrollY > at) scrollTo({ top: $('#find').offsetTop, behavior: 'instant' }); };
$('form').onsubmit = e => { e.preventDefault(); $('#q').blur(); }; find();

/* ---- moving drawings: only the ones on screen are drawn ---- */
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, vis = new Set();
const pens = new Map();
const wave = (g, t, name) => { const on = hearing?.name === name, u = on ? (performance.now() - hearing.at) / 1000 : 9, live = u < 3.6, w = on && hearing.on; for (let i = 0; i < 64; i++) { const x = 14 + i * 4.6, q = i / 64 * 3.4, base = Math.exp(-((q * 2) % 1) * (w && name === 'reverb' ? 1.6 : 7)); const h = live ? 4 + 52 * base * (q < u ? 1 : .12) : 4; g.f(x, 74 - h / 2, 2.4, h, live && q < u ? g.red : g.ink); } g.man(name === 'spatial' && w && live ? 20 + u / 3.4 * 280 : 160, 134, { s: .8, run: live ? t * 10 : 0 }); };
const paint = (cv, t) => {
  let p = pens.get(cv); if (!p) { const s = getComputedStyle(cv.closest('.place')), v = k => s.getPropertyValue(k).trim(); p = new Pen(cv.getContext('2d'), v('--ink'), v('--cell'), v('--red')); p.term = BY[cv.closest('article').id.slice(2)]; pens.set(cv, p); }
  const c = p.c, m = p.term; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, 320, 200);
  if (m.hear) return wave(p, t, m.hear);
  if (m.single) return MOVES[m.move](p, t);
  for (const on of [0, 1]) { c.save(); c.beginPath(); c.rect(on * 160, 0, 160, 200); c.clip(); c.translate(on * 160, 0); MOVES[m.move](p, t, on); c.restore(); }
};
let last = 0; const tick = n => { requestAnimationFrame(tick); if (n - last < 15 || document.hidden) return; last = n; vis.forEach(c => paint(c, n / 1000)); };
const eye = new IntersectionObserver(es => es.forEach(e => { if (still) { if (e.isIntersecting) paint(e.target, 2.6); } else e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); }), { rootMargin: '60px' });
ALL.forEach(t => { if (!t.room) eye.observe($(`#w-${t.id} canvas`)); }); if (!still) requestAnimationFrame(tick);

/* ---- the room ---- */
document.querySelectorAll('.split input').forEach(i => i.oninput = () => i.parentElement.style.setProperty('--x', i.value + '%'));
const on = Object.fromEntries([...HERO.map(h => [h[2], 1]), ...EXTRA.map(h => [h[2], 0])]); let now = false, lamp = null, roomOK = false, asked = false;
$('#sw').innerHTML = '<button id="now">Show the look you have now</button>' + [...HERO, ...EXTRA].map(h => `<button data-sw="${h[2]}" aria-pressed="${!!on[h[2]]}">${h[0]}</button>`).join('');
const stage = $('#stage'), size = () => { const r = stage.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2, 1600 / r.width); stage.width = Math.round(r.width * k); stage.height = Math.round(r.height * k); };
const drawStage = () => { asked = false; if (!roomOK) return; let s = {}; if (now) s = { real: 0, bloom: .8, grade: 0, vig: .5 }; else { HERO.forEach(h => { if (!on[h[2]]) Object.assign(s, h[1]); }); EXTRA.forEach(h => { if (on[h[2]]) Object.assign(s, h[1]); }); if (lamp) Object.assign(s, { lamp: 1.1, lx: lamp[0], ly: lamp[1] }); }
  const c = ROOM.draw(s, stage.width, stage.height, [stage.width < stage.height * 1.2 ? .43 : .5, .36, 1]); if (c) stage.getContext('2d').drawImage(c, 0, 0); stage.rect = c?.rect; };
const ask = () => { if (!asked) { asked = true; requestAnimationFrame(drawStage); } };
$('#sw').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const h = [...HERO, ...EXTRA].find(h => h[2] === b.dataset.sw);
  if (b.id === 'now') now = !now; else if (now) now = false; else on[h[2]] = on[h[2]] ? 0 : 1;
  $('#now').textContent = now ? 'Show the realistic room' : 'Show the look you have now';
  $('#sw').querySelectorAll('[data-sw]').forEach(x => x.setAttribute('aria-pressed', !now && !!on[x.dataset.sw]));
  $('#said').textContent = now ? 'Lines and dots on black, close to how both games look today.' : h ? `${h[0]} is ${on[h[2]] ? 'on' : 'off'}. ${BY[h[2]].what}` : 'Every word that is lit is working in this picture.'; ask(); });
const carry = e => { const r = stage.getBoundingClientRect(), v = stage.rect; if (!v) return; const x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height; lamp = [v[0] + (x - .5) * v[2], v[1] + (y - .5) * v[3]]; ask(); };
stage.addEventListener('pointermove', carry); stage.addEventListener('pointerdown', carry);
stage.addEventListener('pointerleave', () => { lamp = null; ask(); });
addEventListener('resize', () => { const w = stage.clientWidth; if (w !== stage.was) { stage.was = w; size(); ask(); } });
size(); stage.was = stage.clientWidth;
function roomFailed() { $('#said').textContent = 'The live room could not start in this browser. The moving drawings and all the words still work.'; document.querySelectorAll('.split').forEach(p => { if (!p.done) p.hidden = true; }); $('#sw').hidden = true; stage.style.display = 'none'; }
function roomReady() {
  ROOM.start().then(() => { roomOK = true; drawStage();
    const todo = []; let busy = false; const work = () => { const p = todo.shift(); if (!p) { busy = false; return; } const t = BY[p.closest('article').id.slice(2)], [a, b, v] = t.room; [a, b].forEach((s, i) => { const c = ROOM.draw(s, 640, 400, v); if (c) p.querySelectorAll('canvas')[i].getContext('2d').drawImage(c, 0, 0); }); p.done = true; requestAnimationFrame(work); };
    const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); todo.push(e.target); } }); if (!busy && todo.length) { busy = true; requestAnimationFrame(work); } }, { rootMargin: '500px' });
    document.querySelectorAll('.split').forEach(p => io.observe(p));
  }).catch(e => { console.error(e); roomFailed(); });
}
