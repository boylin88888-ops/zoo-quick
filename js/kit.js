// 造型工具：把很多圓潤的小零件合成一個網格（一次繪製），顏色存在頂點裡
import * as THREE from 'three';
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color();
export function rbox(w, h, d, r) { // 圓角方塊
  r = Math.min(r, w / 2, h / 2, d / 2); const g = new THREE.BoxGeometry(w, h, d, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal, a = new THREE.Vector3(), b = new THREE.Vector3();
  const snap = (v, half) => { const k = Math.round((v / half + 1) * 1.5); return [-half, -half + r, half - r, half][k]; };
  for (let i = 0; i < p.count; i++) {
    a.set(snap(p.getX(i), w / 2), snap(p.getY(i), h / 2), snap(p.getZ(i), d / 2));
    b.set(THREE.MathUtils.clamp(a.x, -w / 2 + r, w / 2 - r), THREE.MathUtils.clamp(a.y, -h / 2 + r, h / 2 - r), THREE.MathUtils.clamp(a.z, -d / 2 + r, d / 2 - r));
    a.sub(b); if (a.lengthSq() < 1e-9) a.fromBufferAttribute(n, i); a.normalize(); n.setXYZ(i, a.x, a.y, a.z); a.multiplyScalar(r).add(b); p.setXYZ(i, a.x, a.y, a.z);
  }
  return g;
}
export class Kit {
  constructor() { this.parts = []; }
  add(g, c, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    g.applyMatrix4(M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.set(sx, sy, sz))); this.parts.push([g, c]); return this;
  }
  ball(c, x, y, z, rx, ry = rx, rz = rx, ax = 0, ay = 0, az = 0) { const big = Math.max(rx, ry, rz); return this.add(new THREE.SphereGeometry(1, big > .5 ? 20 : big > .15 ? 12 : 7, big > .5 ? 13 : big > .15 ? 8 : 5), c, x, y, z, ax, ay, az, rx, ry, rz); }
  box(c, x, y, z, w, h, d, r = .06, ax = 0, ay = 0, az = 0) { return this.add(rbox(w, h, d, r), c, x, y, z, ax, ay, az); }
  cyl(c, x, y, z, rt, rb, h, ax = 0, ay = 0, az = 0, seg = 14) { return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), c, x, y, z, ax, ay, az); }
  cap(c, x, y, z, r, h, ax = 0, ay = 0, az = 0) { return this.add(new THREE.CapsuleGeometry(r, h, 5, 12), c, x, y, z, ax, ay, az); }
  tor(c, x, y, z, R, r, ax = 0, ay = 0, az = 0, arc = Math.PI * 2) { return this.add(new THREE.TorusGeometry(R, r, 8, 22, arc), c, x, y, z, ax, ay, az); }
  eyes(x, y, z, r = .07, dark = '#17130f') { for (const s of [-1, 1]) this.ball(dark, x * s, y, z, r, r * 1.15, r * .7).ball('#fff', x * s + r * .3, y + r * .45, z + r * .55, r * .34); return this; }
  geo() {
    let nv = 0, ni = 0; for (const [g] of this.parts) { nv += g.attributes.position.count; ni += g.index.count; }
    const p = new Float32Array(nv * 3), n = new Float32Array(nv * 3), c = new Float32Array(nv * 3), ix = new Uint32Array(ni); let v = 0, i = 0;
    for (const [g, col] of this.parts) {
      const k = g.attributes.position.count; p.set(g.attributes.position.array, v * 3); n.set(g.attributes.normal.array, v * 3); C.set(col);
      for (let j = 0; j < k; j++) { c[(v + j) * 3] = C.r; c[(v + j) * 3 + 1] = C.g; c[(v + j) * 3 + 2] = C.b; }
      const a = g.index.array; for (let j = 0; j < a.length; j++) ix[i++] = a[j] + v; v += k; g.dispose();
    }
    const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(p, 3)); o.setAttribute('normal', new THREE.BufferAttribute(n, 3)); o.setAttribute('color', new THREE.BufferAttribute(c, 3)); o.setIndex(new THREE.BufferAttribute(ix, 1)); return o;
  }
  mesh(mat = vivid, shadow = true) { const m = new THREE.Mesh(this.geo(), mat); m.castShadow = shadow; m.receiveShadow = true; return m; }
}
export const vivid = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .78 });
// 會「褪色」的材質：u.value 1＝灰撲撲，0＝全彩。園區愈環保，顏色愈鮮豔
export function faded(opts, u) {
  const m = new THREE.MeshStandardMaterial({ roughness: .9, ...opts });
  m.onBeforeCompile = s => { s.uniforms.uG = u; s.fragmentShader = 'uniform float uG;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat gl=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(gl)*vec3(.98,.9,.76),uG);'); };
  return m;
}
export const FONT = '"Huninn","PingFang TC","Microsoft JhengHei",sans-serif';
export function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const re = (...a) => { x.clearRect(0, 0, w, h); draw(x, ...a); t.needsUpdate = true; }; re(); return { t, re }; }
