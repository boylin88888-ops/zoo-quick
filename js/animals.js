// 動物：每隻都是 { root, head, body }，面向 +z（鏡頭）
import * as THREE from 'three'; import { Kit } from './kit.js?v=2';
function make(body, head, hx, hy, hz, scale = 1) { const root = new THREE.Group(), b = body.mesh(), h = head.mesh(); h.position.set(hx, hy, hz); root.add(b, h); root.scale.setScalar(scale); return { root, body: b, head: h, hy }; }
const blush = (k, x, y, z, c = '#f08a7c') => k.ball(c, x, y, z, .1, .055, .03).ball(c, -x, y, z, .1, .055, .03);
export const BUILD = {
  bear() {
    const f = '#2f2a2a', b = new Kit(), h = new Kit();
    b.ball(f, 0, .85, 0, .82, .9, .7); for (const s of [-1, 1]) b.ball(f, s * .55, .3, .55, .32, .3, .42).ball('#6b5548', s * .55, .32, .95, .2, .2, .06).ball(f, s * .78, 1, .28, .24, .5, .26, -.5, 0, s * .35);
    for (const s of [-1, 1]) b.cap('#fff6dc', s * .2, 1.2, .62, .085, .36, -.32, 0, s * -.85);
    h.ball(f, 0, .3, 0, .66, .58, .58); for (const s of [-1, 1]) h.ball(f, s * .5, .75, -.05, .22, .22, .13).ball('#6b5548', s * .5, .75, .05, .12, .12, .06);
    h.ball('#b08d6c', 0, .15, .5, .27, .2, .2).ball('#17130f', 0, .24, .69, .1, .07, .05).eyes(.27, .38, .5, .085); for (const s of [-1, 1]) h.ball('#b08d6c', s * .28, .54, .47, .07, .035, .03); return make(b, h, 0, 1.6, .1);
  },
  cat() {
    const f = '#c9995a', d = '#4a3222', b = new Kit(), h = new Kit();
    b.ball(f, 0, .55, -.15, .46, .5, .62).ball('#fff3e0', 0, .55, .3, .28, .36, .2); for (const s of [-1, 1]) b.cap(f, s * .2, .28, .38, .12, .3).ball('#fff3e0', s * .2, .09, .45, .14, .1, .18).ball(f, s * .4, .25, -.35, .2, .27, .34);
    b.cap(f, .5, .35, -.75, .11, .5, .9, .7, .4).ball(d, .66, .5, -.98, .13);
    for (const [x, y, z] of [[.4, .75, -.05], [.44, .55, -.3], [.36, .85, -.4], [.42, .35, 0], [.2, 1, -.3], [0, 1.04, -.15], [.15, 1.03, 0], [.38, .55, .15]]) for (const s of [-1, 1]) b.ball(d, x * s, y, z, .075, .06, .09);
    h.ball(f, 0, .28, 0, .5, .43, .42).ball('#fff3e0', 0, .13, .32, .24, .16, .14); for (const s of [-1, 1]) { h.add(new THREE.ConeGeometry(.17, .32, 12), f, s * .32, .7, 0, 0, 0, -s * .25).ball('#fff3e0', s * .32, .66, .1, .07, .1, .04).cap('#fff', s * .09, .5, .37, .035, .2, -.5, 0, 0).cap(d, s * .18, .55, .33, .03, .18, -.5, 0, 0).cap(d, s * .43, .2, .2, .025, .16, 0, 0, s * 1.2); }
    h.ball('#c56a5c', 0, .2, .47, .06, .04, .04).eyes(.2, .3, .37, .085, '#2a1c10'); return make(b, h, 0, 1, .22, 1.15);
  },
  koala() {
    const f = '#9aa0a8', b = new Kit(), h = new Kit(); b.ball(f, 0, .6, 0, .5, .6, .45).ball('#eceae6', 0, .55, .28, .32, .42, .22); for (const s of [-1, 1]) b.ball(f, s * .46, .72, .25, .15, .32, .17, -.9, 0, s * .2).ball(f, s * .38, .18, .3, .22, .19, .28).ball('#4d5058', s * .38, .15, .54, .12, .11, .06);
    h.ball(f, 0, .3, 0, .5, .44, .42); for (const s of [-1, 1]) h.ball(f, s * .54, .5, -.02, .3, .29, .15).ball('#f3dede', s * .56, .48, .08, .19, .18, .09).ball('#eceae6', s * .6, .32, .08, .12, .12, .07); h.ball('#2f3036', 0, .27, .42, .12, .19, .1).eyes(.23, .37, .37, .065); blush(h, .3, .2, .36); return make(b, h, 0, 1.05, .08, 1.1);
  },
  panda() {
    const w = '#fbf8f0', k = '#26262a', b = new Kit(), h = new Kit(); b.ball(w, 0, .8, 0, .78, .84, .68).ball(k, 0, 1.3, -.02, .66, .3, .56); for (const s of [-1, 1]) b.ball(k, s * .56, .28, .55, .3, .28, .42).ball('#5a5560', s * .56, .3, .95, .16, .16, .05).ball(k, s * .72, 1, .35, .22, .46, .24, -.8, 0, s * .3);
    b.cyl('#7cb342', .4, 1.15, .82, .06, .06, 1.1, .2, 0, -.5).ball('#8bc34a', .68, 1.65, .92, .07, .2, .03, 0, 0, -.9).ball('#8bc34a', .55, 1.7, .9, .06, .2, .03, 0, 0, .3);
    h.ball(w, 0, .3, 0, .66, .57, .56); for (const s of [-1, 1]) h.ball(k, s * .5, .76, -.05, .21, .21, .13).ball(k, s * .27, .34, .46, .16, .2, .1, 0, 0, s * .5).ball('#fff', s * .25, .38, .56, .055).ball('#111', s * .25, .37, .59, .04); h.ball(k, 0, .19, .56, .1, .07, .06); blush(h, .42, .13, .43); return make(b, h, 0, 1.5, .1);
  },
  elephant() {
    const f = '#8f97a3', l = '#7d8591', b = new Kit(), h = new Kit(); b.ball(f, 0, 1.75, -.3, 1.15, 1.08, 1.4); for (const x of [-1, 1]) for (const z of [-1.05, .5]) { b.cyl(l, x * .62, .6, z, .36, .4, 1.25, 0, 0, 0, 18); for (const t of [-1, 0, 1]) b.ball('#e8e2d4', x * .62 + t * .19, .1, z + .35, .09, .09, .06); } b.cyl(l, 0, 1.5, -1.72, .05, .04, 1, .2);
    h.ball(f, 0, 0, 0, .82, .8, .74); for (const s of [-1, 1]) h.ball(l, s * 1.02, .1, -.18, .62, .76, .12, 0, s * -.35, 0).ball('#c79b98', s * 1.02, .06, -.08, .45, .57, .1, 0, s * -.35, 0).cap('#fff7e4', s * .36, -.5, .72, .08, .42, 1.1, 0, 0);
    for (let i = 0; i < 9; i++) { const t = i / 8; h.ball(f, 0, -.15 - t * 1.15 + (t > .75 ? (t - .75) * .9 : 0), .68 + Math.sin(t * 2.4) * .28 + (t > .7 ? (t - .7) * 1.1 : 0), .27 - t * .12); } h.eyes(.42, .16, .62, .09); return make(b, h, 0, 2.35, 1.15, .92);
  },
  giraffe() {
    const f = '#f0c060', d = '#a8622c', b = new Kit(), h = new Kit(); b.ball(f, 0, 1.95, -.25, .62, .6, .95); for (const x of [-1, 1]) for (const z of [-.8, .3]) b.cyl(f, x * .33, .85, z, .13, .11, 1.7).cyl('#5d3a20', x * .33, .1, z, .14, .16, .2);
    for (const [x, y, z] of [[.55, 2.1, 0], [.56, 1.9, -.45], [.45, 2.3, -.3], [.4, 2.25, -.7], [.5, 1.7, -.05], [.45, 1.75, -.8]]) for (const s of [-1, 1]) b.ball(d, x * s, y, z, .11, .17, .19); b.ball(d, 0, 2.52, -.3, .2, .05, .2).cyl(f, 0, 1.7, -1.2, .04, .03, .7, .25).ball('#5d3a20', 0, 1.35, -1.3, .1, .16, .1);
    h.cyl(f, 0, .95, .12, .2, .34, 2, .13); for (let i = 0; i < 5; i++) { h.ball('#8a4f24', 0, .3 + i * .38, -.24 + i * .05, .07, .22, .1); for (const s of [-1, 1]) h.ball(d, s * (.24 - i * .018), .35 + i * .35, .16 + i * .045, .06, .13, .12); }
    h.ball(f, 0, 2.05, .32, .34, .33, .38).ball('#fbe3b0', 0, 1.93, .68, .25, .2, .26); for (const s of [-1, 1]) h.ball('#7a4a26', s * .09, 1.98, .92, .03).ball(f, s * .42, 2.15, .2, .22, .1, .06, 0, 0, s * .35).cyl(f, s * .14, 2.45, .22, .045, .05, .3).ball('#5d3a20', s * .14, 2.62, .22, .085); h.eyes(.25, 2.12, .58, .085); return make(b, h, 0, 2.2, .45, .95);
  },
  king(baby = 0) {
    const k = '#2c3440', b = new Kit(), h = new Kit(); b.ball(k, 0, .75, 0, .43, .72, .4).ball('#fffdf5', 0, .68, .13, .36, .62, .33).ball('#ffc93c', 0, 1.16, .2, .26, .15, .2); for (const s of [-1, 1]) b.ball(k, s * .45, .8, 0, .08, .44, .19, 0, 0, s * .22).ball('#3a3a3a', s * .17, .06, .2, .14, .06, .2);
    h.ball(k, 0, .12, 0, .3, .29, .3); for (const s of [-1, 1]) h.ball('#ff9f1c', s * .23, .08, .06, .09, .15, .1, 0, 0, s * -.3); h.add(new THREE.ConeGeometry(.07, .4, 10), '#22262d', 0, .1, .42, Math.PI / 2).ball('#ff9f1c', 0, .07, .38, .05, .03, .13).eyes(.14, .19, .235, .05); return make(b, h, 0, 1.36, .02, 1.05);
  },
  jackass() {
    const k = '#23262b', b = new Kit(), h = new Kit(); b.ball(k, 0, .58, 0, .37, .56, .34).ball('#fffdf5', 0, .54, .1, .31, .49, .29).tor(k, 0, .62, .1, .29, .035, .15, 0, 0).ball('#fffdf5', 0, .5, .16, .25, .38, .255); for (const s of [-1, 1]) b.ball(k, s * .38, .62, 0, .07, .33, .15, 0, 0, s * .3).ball(k, s * .15, .05, .17, .12, .05, .17);
    h.ball(k, 0, .1, 0, .27, .25, .26); for (const s of [-1, 1]) h.ball('#fffdf5', s * .18, .1, .08, .11, .17, .15).ball('#f7a6a0', s * .13, .24, .2, .05, .04, .04); h.ball('#1b1c20', 0, .08, .28, .07, .06, .16).eyes(.125, .15, .215, .045); return make(b, h, 0, 1.04, .02, 1.05);
  },
  bird() {
    const w = '#fdfdfb', b = new Kit(), h = new Kit(); b.ball(w, 0, .95, -.1, .27, .27, .45, -.25).ball('#e6ebee', 0, .92, -.4, .16, .12, .32, .3); for (const s of [-1, 1]) b.cyl('#2d2d2d', s * .1, .4, -.05, .025, .025, .8).ball('#e6ebee', s * .24, .97, -.12, .07, .19, .36, -.2);
    h.cap(w, 0, .2, .02, .08, .42, .15).ball(w, 0, .52, .1, .14, .13, .17).add(new THREE.ConeGeometry(.045, .42, 8), '#e8a21c', 0, .5, .42, Math.PI / 2).eyes(.1, .56, .19, .03); return make(b, h, 0, 1.1, .22);
  },
};
export function person(shirt, hair, pants = '#3f5068', keeper = false) {
  const root = new THREE.Group(), b = new Kit(), skin = '#ffd9b5'; b.ball(shirt, 0, .78, 0, .3, .36, .24).ball(pants, 0, .53, 0, .27, .17, .22);
  b.ball(skin, 0, 1.42, 0, .4, .38, .37); if (keeper) { b.ball('#5b4232', 0, 1.5, -.07, .42, .36, .37).ball('#f0c34a', 0, 1.62, -.02, .43, .25, .41).cyl('#f0c34a', 0, 1.62, .08, .53, .55, .05, .12, 0, 0, 24).tor('#2f7d4f', 0, 1.67, -.01, .42, .04, Math.PI / 2).box('#2f7d4f', 0, .85, -.34, .46, .5, .24, .09).cap('#ffd23f', .17, .92, .2, .035, .2, -.15).cap('#ffd23f', -.17, .92, .2, .035, .2, -.15); }
  else b.ball(hair, 0, 1.54, -.08, .43, .36, .38); b.eyes(.14, 1.38, .335, .05); blush(b, .24, 1.28, .31);
  const body = b.mesh(); root.add(body); const limb = (c, x, y, l, end) => { const g = new Kit().cap(c, 0, -l / 2, 0, .095, l * .6).ball(end, 0, -l, .03, .11, .09, keeper || y < .6 ? .14 : .1).mesh(); g.position.set(x, y, 0); root.add(g); return g; };
  return { root, body, legs: [limb(pants, -.14, .5, .42, '#5a3b28'), limb(pants, .14, .5, .42, '#5a3b28')], arms: [limb(shirt, -.33, .98, .42, skin), limb(shirt, .33, .98, .42, skin)] };
}
