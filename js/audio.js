// 音效即時合成；配樂是 audio/ 裡的三個檔案
let ctx, master, bus, muted = false; try { muted = localStorage.getItem('mzsd-mute') === '1'; } catch {}
export const isMuted = () => muted;
export function unlock() { if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A(); master = ctx.createGain(); master.gain.value = muted ? 0 : .8; master.connect(ctx.destination); bus = ctx.createGain(); bus.gain.value = .5; bus.connect(master); startMusic(); } if (ctx.state === 'suspended') ctx.resume().catch(() => {}); }
export function mute(v) { muted = v; try { localStorage.setItem('mzsd-mute', v ? '1' : '0'); } catch {} if (ctx) master.gain.value = v ? 0 : .8; }
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume().catch(() => {}); });
const hz = n => 440 * 2 ** ((n - 69) / 12);
function note(f, t, d, v, type, out) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .02); return o; }
// 配樂：tools/music/make.py 作曲合成的三個檔。theme 循環、peak 是疊上去的尖峰節奏、win 是破關版
const PAD = .5, BT = 60 / 108, LEN = { theme: 160 * BT, peak: 16 * BT }, buf = {}, gain = {}; let t0 = 0, now = '', winSrc = null;
const load = n => fetch(`./audio/${n}.mp3?v=2`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(a => new Promise((y, e) => ctx.decodeAudioData(a, y, e))).then(b => { buf[n] = b; });
const to = (n, v, s) => { const g = gain[n].gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + s); };
function loop(n, at, off) { const b = ctx.createBufferSource(); b.buffer = buf[n]; b.loop = true; b.loopStart = PAD; b.loopEnd = PAD + LEN[n]; b.connect(gain[n]); b.start(at, PAD + off); }
async function startMusic() { for (const n of ['theme', 'peak', 'win']) { gain[n] = ctx.createGain(); gain[n].gain.value = 0; gain[n].connect(bus); }
  try { await load('theme'); t0 = ctx.currentTime + .1; loop('theme', t0, 0); mix(1.2); await load('peak'); const at = ctx.currentTime + .1; loop('peak', at, (at - t0) % LEN.peak); mix(.4); await load('win'); } catch { /* 載不到音樂就只有音效 */ } }
function mix(s) { to('theme', now === 'win' && winSrc ? 0 : 1, s); to('peak', now === 'peak' ? 1 : 0, s); to('win', now === 'win' ? 1 : 0, s); }
// 每一格都可以呼叫，狀態有變才動作：'play'、'peak'（尖峰挑戰）、'win'（過關動畫）
export function scene(k) { if (!ctx || !gain.theme || k === now) return; now = k; if (winSrc) { const w = winSrc; winSrc = null; w.onended = null; w.stop(ctx.currentTime + .8); }
  if (k === 'win') { if (buf.win) { const w = winSrc = ctx.createBufferSource(); w.buffer = buf.win; w.connect(gain.win); w.onended = () => { if (winSrc === w) { winSrc = null; mix(2); } }; w.start(ctx.currentTime + .05); mix(.05); return; } sfx('win'); } mix(.8); }
export const musicState = () => ({ now, win: !!winSrc, ready: Object.keys(buf), vol: Object.fromEntries(Object.entries(gain).map(([k, g]) => [k, +g.gain.value.toFixed(2)])), state: ctx?.state });
const P = [72, 74, 76, 79, 81, 84, 86, 88];
export function sfx(k, n = 0) { if (!ctx || ctx.state !== 'running') return; const t = ctx.currentTime, q = (m, d = 0, v = .22, l = .22, ty = 'triangle') => note(hz(m), t + d, l, v, ty, master);
  if (k === 'pick') q(P[n % 8], 0, .16, .14); else if (k === 'coin') q(84 + n % 5, 0, .1, .1, 'sine'); else if (k === 'fix') { q(P[Math.min(n, 5)] - 12, 0, .2, .1, 'square'); q(P[Math.min(n, 5)], .08); q(P[Math.min(n, 5) + 2], .16); }
  else if (k === 'pay') q(60 + n % 24, 0, .07, .06, 'sine'); else if (k === 'build') [60, 64, 67, 72, 76].forEach((m, i) => q(m, i * .07, .22, .4)); else if (k === 'done') [67, 72, 76, 79, 84, 79, 84].forEach((m, i) => q(m, i * .12, .24, .5));
  else if (k === 'win') { [60, 64, 67, 72, 67, 72, 76, 79, 76, 79, 84].forEach((m, i) => { q(m, i * .15, .2, .45); q(m - 12, i * .15, .12, .4, 'sine'); }); [72, 76, 79, 84].forEach(m => q(m, 1.8, .14, 1.6)); }
  else if (k === 'boom') { const l = .5, b = ctx.createBuffer(1, ctx.sampleRate * l, ctx.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length) ** 3; const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = .3; s.connect(f).connect(g).connect(master); s.start(); q(88 + Math.random() * 8, .06, .05, .3, 'sine'); }
  else if (k === 'warn') [70, 66, 70, 66].forEach((m, i) => q(m, i * .16, .14, .14, 'square')); else if (k === 'no') q(48, 0, .2, .2, 'square'); else if (k === 'ui') q(79, 0, .12, .08); }
