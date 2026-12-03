import { B as de, V as B, G as z, C as V, a as fe, S as ie, M as J, P as ce, b as pe, T as me, c as he, d as we, e as ye, W as ve, f as xe, A as be, g as ge, h as Me, H as ze, D as se, i as ke, j as I, k as re } from "./index-DLEIc7i2.js";
const W = new B();
function M(n, e, s, t, d, a) {
  const i = 2 * Math.PI * d / 4, l = Math.max(a - 2 * d, 0), h = Math.PI / 4;
  W.copy(e), W[t] = 0, W.normalize();
  const c = 0.5 * i / (i + l), x = 1 - W.angleTo(n) / h;
  return Math.sign(W[s]) === 1 ? x * c : l / (i + l) + c + c * (1 - x);
}
class X extends de {
  /**
   * Constructs a new rounded box geometry.
   *
   * @param {number} [width=1] - The width. That is, the length of the edges parallel to the X axis.
   * @param {number} [height=1] - The height. That is, the length of the edges parallel to the Y axis.
   * @param {number} [depth=1] - The depth. That is, the length of the edges parallel to the Z axis.
   * @param {number} [segments=2] - Number of segments that form the rounded corners.
   * @param {number} [radius=0.1] - The radius of the rounded corners.
   */
  constructor(e = 1, s = 1, t = 1, d = 2, a = 0.1) {
    const i = d * 2 + 1;
    if (a = Math.min(e / 2, s / 2, t / 2, a), super(1, 1, 1, i, i, i), this.type = "RoundedBoxGeometry", this.parameters = {
      width: e,
      height: s,
      depth: t,
      segments: d,
      radius: a
    }, i === 1) return;
    const l = this.toNonIndexed();
    this.index = null, this.attributes.position = l.attributes.position, this.attributes.normal = l.attributes.normal, this.attributes.uv = l.attributes.uv;
    const h = new B(), c = new B(), x = new B(e, s, t).divideScalar(2).subScalar(a), w = this.attributes.position.array, L = this.attributes.normal.array, m = this.attributes.uv.array, D = w.length / 6, p = new B(), S = 0.5 / i;
    for (let b = 0, y = 0; b < w.length; b += 3, y += 2)
      switch (h.fromArray(w, b), c.copy(h), c.x -= Math.sign(c.x) * S, c.y -= Math.sign(c.y) * S, c.z -= Math.sign(c.z) * S, c.normalize(), w[b + 0] = x.x * Math.sign(h.x) + c.x * a, w[b + 1] = x.y * Math.sign(h.y) + c.y * a, w[b + 2] = x.z * Math.sign(h.z) + c.z * a, L[b + 0] = c.x, L[b + 1] = c.y, L[b + 2] = c.z, Math.floor(b / D)) {
        case 0:
          p.set(1, 0, 0), m[y + 0] = M(p, c, "z", "y", a, t), m[y + 1] = 1 - M(p, c, "y", "z", a, s);
          break;
        case 1:
          p.set(-1, 0, 0), m[y + 0] = 1 - M(p, c, "z", "y", a, t), m[y + 1] = 1 - M(p, c, "y", "z", a, s);
          break;
        case 2:
          p.set(0, 1, 0), m[y + 0] = 1 - M(p, c, "x", "z", a, e), m[y + 1] = M(p, c, "z", "x", a, t);
          break;
        case 3:
          p.set(0, -1, 0), m[y + 0] = 1 - M(p, c, "x", "z", a, e), m[y + 1] = 1 - M(p, c, "z", "x", a, t);
          break;
        case 4:
          p.set(0, 0, 1), m[y + 0] = 1 - M(p, c, "x", "y", a, e), m[y + 1] = 1 - M(p, c, "y", "x", a, s);
          break;
        case 5:
          p.set(0, 0, -1), m[y + 0] = M(p, c, "x", "y", a, e), m[y + 1] = 1 - M(p, c, "y", "x", a, s);
          break;
      }
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @returns {RoundedBoxGeometry} A new instance.
   */
  static fromJSON(e) {
    return new X(
      e.width,
      e.height,
      e.depth,
      e.segments,
      e.radius
    );
  }
}
const r = { coral: "#ff625a", orange: "#ff9b32", pink: "#ed68b4", green: "#61c9a4", yellow: "#ffe071", blue: "#7977ed", ink: "#252743", cream: "#fff8ef" }, N = /* @__PURE__ */ new Map();
function Se(n, e = 0) {
  const s = `${n}:${e}`;
  return N.has(s) || N.set(s, new ye({ color: n, roughness: e ? 0.27 : 0.34, metalness: e })), N.get(s);
}
function T(n, e, s, t = [0, 0, 0], d = 0) {
  const a = new J(e, Se(s, d));
  return a.position.set(...t), a.castShadow = !0, a.receiveShadow = !0, n.add(a), a;
}
function u(n, e, s, t, d = 0.08) {
  return T(n, new X(...e, 2, d), s, t);
}
function le(n, e, s, t) {
  return T(n, new me(new he(e.map((d) => new B(...d))), 24, s, 8, !1), t);
}
function Ee(n, e, s, t, d) {
  return T(n, new we(e, s, 8, 40), t, d);
}
function Y(n, e, s, t, d = r.cream) {
  const a = document.createElement("canvas");
  a.width = 512, a.height = 128;
  const i = a.getContext("2d");
  i.fillStyle = d, i.font = "700 76px sans-serif", i.textAlign = "center", i.textBaseline = "middle", i.fillText(e, 256, 64);
  const l = new fe(a);
  l.colorSpace = ie;
  const h = new J(new ce(t, t / 4), new pe({ map: l, transparent: !0, depthWrite: !1 }));
  h.position.set(...s), n.add(h);
}
function Pe() {
  const n = new z();
  u(n, [1.55, 0.22, 0.64], r.cream, [0, -0.26, 0]), u(n, [1.4, 0.4, 0.59], r.pink, [0, -0.02, 0]), u(n, [0.6, 0.48, 0.53], r.coral, [-0.36, 0.18, 0]);
  for (let l = 0; l < 4; l++) {
    const h = u(n, [0.09, 0.035, 0.5], r.cream, [-0.12 + l * 0.17, 0.22 - l * 0.025, 0], 0.015);
    h.rotation.z = -0.12;
  }
  u(n, [0.6, 0.12, 0.025], r.yellow, [0.21, 0.01, 0.305], 0.03);
  const e = new z();
  u(e, [0.72, 0.95, 0.48], r.green, [0, 0, 0], 0.13), u(e, [0.4, 0.16, 0.32], r.yellow, [0, 0.55, 0]), u(e, [0.48, 0.28, 0.38], r.ink, [0, 0.75, 0]), u(e, [0.5, 0.4, 0.018], r.cream, [0, 0.02, 0.25], 0.02), Y(e, "N° 01", [0, 0.02, 0.265], 0.42, r.ink);
  const s = new z();
  le(s, [[-0.58, -0.2, 0], [-0.6, 0.45, 0], [0, 0.85, 0], [0.6, 0.45, 0], [0.58, -0.2, 0]], 0.12, r.blue);
  for (const l of [-0.59, 0.59])
    u(s, [0.29, 0.67, 0.42], r.blue, [l, -0.18, 0], 0.13), u(s, [0.12, 0.53, 0.35], r.ink, [l * 0.75, -0.18, 0]);
  const t = new z();
  u(t, [0.47, 1.72, 0.13], r.orange, [0, 0, 0]);
  const d = T(t, new V(0.43, 0.43, 0.19, 40), r.yellow, [0, 0, 0.05], 0.6);
  d.rotation.x = Math.PI / 2;
  const a = T(t, new V(0.35, 0.35, 0.02, 40), r.ink, [0, 0, 0.16]);
  a.rotation.x = Math.PI / 2, u(t, [0.035, 0.24, 0.025], r.cream, [0, 0.08, 0.18], 0.01), u(t, [0.22, 0.035, 0.025], r.cream, [0.09, 0, 0.18], 0.01);
  const i = new z();
  u(i, [0.85, 0.8, 0.7], r.yellow, [0, 0, 0]), u(i, [0.92, 0.16, 0.77], r.orange, [0, 0.4, 0]), u(i, [0.12, 0.85, 0.72], r.coral, [0, 0.01, 0], 0.02);
  for (const l of [-0.17, 0.17]) {
    const h = Ee(i, 0.18, 0.045, r.coral, [l, 0.59, 0]);
    h.rotation.y = l * 2;
  }
  return [n, e, s, t, i];
}
function Ce() {
  const n = new z();
  u(n, [1.6, 1.7, 0.09], r.coral, [0, 0, 0.51]), u(n, [1.6, 1.7, 0.09], r.coral, [0, 0, -0.51]);
  for (const s of [-0.76, 0.76]) u(n, [0.09, 1.7, 1.02], r.coral, [s, 0, 0]);
  u(n, [1.55, 0.1, 1.05], r.coral, [0, -0.81, 0]);
  const e = new z();
  n.add(e);
  for (const s of [-0.39, 0.58]) le(e, [[-0.44, 0.73, s], [-0.4, 1.36, s], [0, 1.55, s], [0.4, 1.36, s], [0.44, 0.73, s]], 0.045, r.ink);
  return Y(n, "CHARSU", [0, 0.02, 0.565], 1.22), { bag: n, handles: e };
}
function Ie() {
  const n = new z(), e = new z(), s = [];
  n.add(e), u(e, [2.25, 1.5, 1.3], r.orange, [-0.45, 0.4, 0], 0.16), u(e, [1.03, 1.12, 1.28], r.coral, [1.06, 0.18, 0], 0.2), u(e, [0.72, 0.51, 0.025], r.ink, [1.04, 0.62, 0.652], 0.09), u(e, [0.08, 0.48, 1], r.ink, [1.57, 0.6, 0], 0.025), u(e, [3.45, 0.2, 1.39], r.ink, [0, -0.34, 0]);
  for (const d of [-0.69, 0.69]) for (const a of [-1.04, 1.08]) {
    const i = new z();
    i.position.set(a, -0.43, d), n.add(i);
    const l = T(i, new V(0.36, 0.36, 0.2, 28), r.ink);
    l.rotation.x = Math.PI / 2;
    const h = T(i, new V(0.21, 0.21, 0.22, 24), r.cream);
    h.rotation.x = Math.PI / 2, u(i, [0.055, 0.34, 0.24], r.orange, [0, 0, 0], 0.015), s.push(i);
  }
  const t = new z();
  return t.position.set(-1.6, 0.4, -0.65), e.add(t), u(t, [0.08, 1.35, 1.25], r.coral, [0, 0, 0.625]), Y(e, "CHARSU", [-0.43, 0.52, 0.661], 1.65), u(e, [0.06, 0.2, 0.28], r.yellow, [1.6, -0.08, 0.4], 0.025), { van: n, body: e, wheels: s, door: t };
}
function Te() {
  N.clear();
}
function Re(n, { onStage: e, onComplete: s }) {
  const t = new ve({ antialias: !0, alpha: !0, powerPreference: "low-power" });
  t.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.25 : 1.75)), t.shadowMap.enabled = !0, t.shadowMap.type = xe, t.outputColorSpace = ie, t.toneMapping = be, t.toneMappingExposure = 1.3, n.appendChild(t.domElement);
  const d = new ge(), a = new Me(35, 1, 0.1, 60);
  a.position.set(0, 3.7, 11.8), a.lookAt(0, 0.65, 0);
  const i = new z();
  d.add(i), d.add(new ze("#e7edff", "#c89db1", 3));
  const l = new se("#fff4df", 4);
  l.position.set(-3, 7, 5), l.castShadow = !0, l.shadow.mapSize.set(1024, 1024), Object.assign(l.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 }), l.shadow.bias = -1e-3, l.shadow.normalBias = 0.03, d.add(l);
  const h = new se("#b9caff", 2);
  h.position.set(4, 3, -4), d.add(h);
  const c = new J(new ce(200, 200), new ke({ opacity: 0.15 }));
  c.rotation.x = -Math.PI / 2, c.position.y = -1.05, c.receiveShadow = !0, d.add(c);
  const x = Pe(), { bag: w, handles: L } = Ce(), { van: m, body: D, wheels: p, door: S } = Ie();
  i.add(w, m, ...x), w.position.set(0, -0.12, 0), w.rotation.y = -0.17;
  const b = [[-2, 1.6, 0.3], [1.95, 1.7, -0.2], [-1.9, -0.02, 1], [1.85, -0.05, 0.65], [0.05, 2.65, -0.45]];
  x.forEach((o, f) => {
    o.position.set(...b[f]), o.scale.setScalar(0.68), o.rotation.set(0.1, f % 2 ? -0.3 : 0.3, f % 2 ? -0.22 : 0.15);
  });
  const y = x.map((o) => ({ position: o.position.clone(), rotation: o.rotation.clone() })), E = { x: 0, y: 0 }, P = { float: 1, drive: 0 };
  let R = !1, C = !1, G = !1, F = !0, O = 0, $ = 0, H;
  m.position.set(-9, -0.25, -0.1), m.scale.setScalar(0.78), m.rotation.y = -0.2;
  const q = n.parentElement.querySelector(".ch-signature"), g = I.timeline({ paused: !0, onComplete() {
    I.ticker.remove(U), s();
  } });
  g.set(q, { opacity: 0, y: 15 }, 0), g.call(() => e(1), [], 0), x.forEach((o, f) => {
    const k = 0.25 + f * 0.52;
    g.to(o.position, { x: 0, z: 0, y: 1.9, duration: 0.65, ease: "power2.inOut" }, k).to(o.rotation, { x: 0.4, y: Math.PI * (f % 2 ? 1 : -1), z: 0, duration: 0.9, ease: "power2.inOut" }, k).to(o.scale, { x: 0.32, y: 0.32, z: 0.32, duration: 0.7 }, k + 0.2).to(o.position, { y: -0.2, duration: 0.45, ease: "power2.in" }, k + 0.65).set(o, { visible: !1 }, k + 1.1);
  }), g.to(P, { float: 0, duration: 0.3 }, 0).call(() => e(2), [], 3.55).to(w.scale, { z: 0.24, y: 0.9, duration: 0.55, ease: "power2.inOut" }, 3.55).to(L.scale, { y: 0.75, duration: 0.5 }, 3.55).to(m.position, { x: 1.7, duration: 1.5, ease: "power3.out" }, 4.15).to(p.map((o) => o.rotation), { z: -Math.PI * 4, duration: 1.5, ease: "power3.out" }, 4.15).to(S.rotation, { y: -Math.PI * 0.65, duration: 0.5 }, 4.7).to(w.position, { x: -0.1, y: 0.9, z: 0.2, duration: 0.65, ease: "power2.out" }, 5.5).to(w.scale, { x: 0.35, y: 0.35, z: 0.2, duration: 0.7 }, 5.5).to(w.position, { x: 0.9, y: 0.1, z: -0.15, duration: 0.65, ease: "power2.inOut" }, 6.15).set(w, { visible: !1 }, 6.8).to(S.rotation, { y: 0, duration: 0.45 }, 6.8).call(() => e(3), [], 7.25).to(P, { drive: 1, duration: 0.6 }, 7.25).to(m.position, { x: 8, duration: 2.15, ease: "power2.in" }, 7.25).to(p.map((o) => o.rotation), { z: -Math.PI * 10, duration: 2.15, ease: "power2.in" }, 7.25).to(P, { drive: 0, duration: 0.1 }, 9.4).to(q, { opacity: 1, y: 0, duration: 0.85, ease: "power2.out" }, 9.4);
  function j() {
    G || C || R || (R = !0, clearTimeout(H), g.play(), A());
  }
  function ue() {
    clearTimeout(H), g.pause(0), x.forEach((o, f) => {
      o.visible = !0, o.position.copy(y[f].position), o.rotation.copy(y[f].rotation), o.scale.setScalar(0.68);
    }), w.visible = !0, w.position.set(0, -0.12, 0), w.scale.set(1, 1, 1), L.scale.set(1, 1, 1), m.position.set(-9, -0.25, -0.1), S.rotation.y = 0, P.float = 1, P.drive = 0, p.forEach((o) => o.rotation.z = 0), e(0), C = !1, R = !1, j();
  }
  function K(o) {
    if (o.pointerType === "touch") return;
    const f = n.getBoundingClientRect();
    E.x = (o.clientX - f.left) / f.width * 2 - 1, E.y = (o.clientY - f.top) / f.height * 2 - 1, j();
  }
  function Q() {
    E.x = E.y = 0;
  }
  function Z() {
    const { width: o, height: f } = n.getBoundingClientRect();
    !o || !f || (t.setSize(o, f, !1), a.aspect = o / f, a.position.z = a.aspect < 1 ? 14.8 : 11.8, a.updateProjectionMatrix(), t.render(d, a));
  }
  const _ = new ResizeObserver(Z);
  _.observe(n), Z();
  const ee = new IntersectionObserver((o) => {
    F = o[0].isIntersecting, A();
  });
  ee.observe(n);
  function A() {
    if (G) return;
    const o = F && !document.hidden && !C;
    o && g.progress() < 1 ? I.ticker.add(U) : I.ticker.remove(U), R && (o ? g.resume() : g.pause());
  }
  function U(o) {
    if (G || !F || document.hidden || C) {
      $ = o;
      return;
    }
    const f = Math.min(o - $, 0.05) || 0;
    $ = o, O += f, g.progress() !== 1 && (i.rotation.y = re.damp(i.rotation.y, E.x * 0.1, 4, f), i.rotation.x = re.damp(i.rotation.x, E.y * 0.04, 4, f), R || x.forEach((k, v) => {
      k.position.y = b[v][1] + Math.sin(O * 1.4 + v) * 0.1, k.rotation.z = y[v].rotation.z + Math.sin(O + v) * 0.04;
    }), D.position.y = Math.sin(O * 17) * 0.025 * P.drive, D.rotation.z = Math.sin(O * 13) * 0.012 * P.drive, t.render(d, a));
  }
  I.ticker.add(U), n.addEventListener("pointermove", K), n.addEventListener("pointerleave", Q), document.addEventListener("visibilitychange", A);
  const te = (o) => {
    o.preventDefault(), oe(), n.dispatchEvent(new CustomEvent("hero-context-lost", { bubbles: !0 }));
  };
  t.domElement.addEventListener("webglcontextlost", te), H = setTimeout(j, 2600);
  function oe() {
    if (G) return;
    G = !0, clearTimeout(H), g.kill(), I.set(q, { clearProps: "opacity,transform" }), I.ticker.remove(U), _.disconnect(), ee.disconnect(), n.removeEventListener("pointermove", K), n.removeEventListener("pointerleave", Q), document.removeEventListener("visibilitychange", A), t.domElement.removeEventListener("webglcontextlost", te);
    const o = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set();
    d.traverse((v) => {
      if (v.geometry && o.add(v.geometry), v.material) for (const ne of [v.material].flat()) {
        f.add(ne);
        for (const ae of Object.values(ne)) ae?.isTexture && k.add(ae);
      }
    }), o.forEach((v) => v.dispose()), k.forEach((v) => v.dispose()), f.forEach((v) => v.dispose()), Te(), t.dispose(), t.domElement.remove();
  }
  return { play() {
    g.progress() === 1 ? ue() : (C = !1, j(), A());
  }, pause(o) {
    C = o, A(), !C && !R && j();
  }, dispose: oe };
}
export {
  Re as createScene
};
