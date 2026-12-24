/* Sounds are made by code when a button is pressed. Each one plays for about three seconds. */
const SOUND = (() => {
  let ac, out, noise, live = [];
  const init = () => { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = .8; out.connect(ac.destination); noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; };
  const bus = () => { const g = ac.createGain(); g.connect(out); live.push(g); return g; };
  const step = (to, at, f = 700, len = .12, v = .9) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 1.2; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v * 2.4, at + .004); g.gain.exponentialRampToValueAtTime(.001, at + len); s.connect(b).connect(g).connect(to); s.start(at, Math.random() * .5, len + .05); };
  const note = (to, at, f, len, v = .2, type = 'sine') => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .05); g.gain.setValueAtTime(v, at + Math.max(.06, len - .2)); g.gain.linearRampToValueAtTime(0, at + len); o.connect(g).connect(to); o.start(at); o.stop(at + len + .05); return o; };
  const hall = () => { const n = ac.sampleRate * 2.6 | 0, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); } const v = ac.createConvolver(); v.buffer = b; return v; };
  const S = {
    reverb(on) { const b = bus(), t = ac.currentTime + .05; if (on) { const v = hall(), w = ac.createGain(); w.gain.value = .9; v.connect(w).connect(out); live.push(w); b.connect(v); } for (let i = 0; i < 5; i++) step(b, t + i * .5, i % 2 ? 620 : 760); },
    spatial(on) { const b = ac.createGain(), p = ac.createStereoPanner(), t = ac.currentTime + .05; b.connect(p).connect(out); live.push(p); if (on) { p.pan.setValueAtTime(-1, t); p.pan.linearRampToValueAtTime(1, t + 3); } for (let i = 0; i < 10; i++) step(b, t + i * .3, 1500 + (i % 3) * 300, .07); note(b, t, 92, 3, .16, 'sawtooth'); },
    adaptive(on) { const b = bus(), t = ac.currentTime + .05; note(b, t, 110, 3.4, .22); note(b, t, 165, 3.4, .1); if (on) for (let i = 0; i < 9; i++) { step(b, t + .8 + i * .3, i % 2 ? 2600 : 180, i % 2 ? .05 : .2, i % 2 ? .4 : 1); if (i % 2 == 0) note(b, t + .8 + i * .3, [220, 262, 208, 196, 220][i / 2], .28, .1, 'triangle'); } },
    foley(on) { const b = bus(), t = ac.currentTime + .05; for (let i = 0; i < 6; i++) { const a = t + i * .5; if (!on) note(b, a, 440, .1, .12, 'square'); else { step(b, a, i < 3 ? 420 : 2100, i < 3 ? .1 : .3, .9); step(b, a + .07, i < 3 ? 900 : 3400, .06, .35); step(b, a + .2, 5200, .22, .07); } } },
  };
  return { play(name, on) { if (!ac) init(); ac.resume(); live.forEach(n => { try { n.disconnect(); } catch { } }); live = []; S[name](on); }, S };
})();
