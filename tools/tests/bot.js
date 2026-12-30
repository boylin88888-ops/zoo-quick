// 自動試玩（localhost 主控台）：await import('/tools/tests/bot.js')
// trial(id, n, times, lag)：把某一關跑很多次，回報成功率與用掉的時間比例；lag 是手指反應落後秒數
// full(lag)：從頭玩到過關或電池用完。idle(id)：完全不動，應該要失敗
const g = __g, q = i => document.getElementById(i);
export function run1(lag = 0, idle = false) { let down = false, p = { x: 0, y: 0 }, hist = [], i = 0; while (g.mode === 'play' && i++ < 3000) { if (!idle) { hist.push(g.cur.bot(g.t) || { x: 0, y: -9, d: false }); const h = hist[Math.max(0, hist.length - 1 - Math.round(lag * 60))]; p = { x: h.x, y: h.y }; if (h.d && !down) { down = true; g.cur.down?.(p); } else if (h.d) g.cur.move?.(p); else if (down) { down = false; g.cur.up?.(p); } } if (g.mode === 'play') g.step(1 / 60); } return { ok: q('res').className !== 'no', used: g.t / g.T }; }
const to = m => { let i = 0; while (g.mode !== m && i++ < 600) g.step(1 / 60); };
export function trial(id, n = 1, times = 10, lag = 0, idle = false) { let ok = 0, used = 0; for (let i = 0; i < times; i++) { g.start(); to('wipe'); g.setN(n); const d = g.forceId(id); to('play'); const r = run1(lag, idle); ok += r.ok; used += r.used; } return `${ok}/${times} ${(used / times).toFixed(2)}`; }
export function all(lag = 0) { const o = {}; for (const id of ['lights', 'plug', 'tap', 'curtain', 'fridge', 'dial', 'solar', 'heat', 'led', 'pick', 'charge', 'boss']) o[id] = [1, 12, 23].map(n => trial(id, n, 8, lag)).join(' | ') + ' | 不動 ' + trial(id, 1, 4, 0, true); return o; }
export function full(lag = 0) { g.start(); let i = 0, log = []; while (g.mode !== 'end' && i++ < 60) { to('play'); const r = run1(lag); log.push(g.n + g.id + (r.ok ? '' : '✗')); let j = 0; while (g.mode === 'result' && j++ < 200) g.step(1 / 60); } return { log: log.join(' '), score: g.score, lives: g.lives, end: q('eh').textContent }; }
Object.assign(window, { trial, all, full, run1 });
