import { r, R as e, d as y, l as R } from "./main-BTG3DLL5.js";
import { L as w } from "./LandingProducts-BxTu-0yz.js";
const t = R === "fa";
function A() {
  const m = r.useRef(null), n = r.useRef(null), [s, a] = r.useState("loading"), [l, u] = r.useState(!1), [b, E] = r.useState(0);
  r.useEffect(() => {
    let d = !1, o, f = 0;
    const i = matchMedia("(prefers-reduced-motion: reduce)");
    async function h() {
      const L = ++f;
      if (o?.(), o = void 0, n.current = null, i.matches) {
        a("still");
        return;
      }
      a("loading");
      try {
        const { createScene: p } = await import("./scene-Bl3E9siV.js");
        if (d || i.matches || L !== f) return;
        const N = p(m.current, { onStage: E, onComplete: () => a("complete") });
        n.current = N, o = N.dispose, u(!1), E(0), a("ready");
      } catch (p) {
        d || (console.warn("CHARSU hero uses its static fallback.", p), a("fallback"));
      }
    }
    const v = () => {
      n.current = null, a("fallback");
    }, g = m.current;
    return g.addEventListener("hero-context-lost", v), h(), i.addEventListener("change", h), () => {
      d = !0, g.removeEventListener("hero-context-lost", v), i.removeEventListener("change", h), o?.();
    };
  }, []);
  const S = t ? ["کشف تازه‌ها", "در سبد شما", "آمادهٔ ارسال", "در مسیر شما"] : ["A world of finds", "Good things, gathered", "Packed with care", "On the way to you"], c = s === "ready" || s === "complete";
  return /* @__PURE__ */ e.createElement("section", { className: "ch-hero", "aria-label": t ? "داستان خرید چارسو" : "The CHARSU shopping story" }, /* @__PURE__ */ e.createElement("div", { className: "ch-copy" }, /* @__PURE__ */ e.createElement("span", { className: "ch-eyebrow" }, t ? "کشف تازه‌ها، لذت انتخاب." : "A LITTLE DISCOVERY. A LOT TO LOVE."), /* @__PURE__ */ e.createElement("h1", { dir: "ltr" }, "Discover more.", /* @__PURE__ */ e.createElement("br", null), /* @__PURE__ */ e.createElement("span", null, "Shop smarter."), /* @__PURE__ */ e.createElement("br", null), "Get it delivered."), /* @__PURE__ */ e.createElement("p", null, t ? "انتخاب‌های تازه، از اینجا تا در خانهٔ شما." : "Your next favorite find. A little closer."), /* @__PURE__ */ e.createElement("a", { className: "ch-cta", href: y.shopUrl }, t ? "ورود به فروشگاه" : "Explore the store", " ", /* @__PURE__ */ e.createElement("span", { "aria-hidden": "true" }, "↗")), /* @__PURE__ */ e.createElement("span", { className: "ch-note" }, t ? "داستانی از انتخاب تا دریافت" : "From a spark of discovery to your doorstep.")), /* @__PURE__ */ e.createElement("div", { className: "ch-visual" }, /* @__PURE__ */ e.createElement("div", { className: "ch-scene", ref: m, "aria-hidden": "true" }), !c && /* @__PURE__ */ e.createElement("div", { className: "ch-poster", "aria-hidden": "true" }, /* @__PURE__ */ e.createElement("span", { className: "ch-orbit ch-orbit-one" }, "♫"), /* @__PURE__ */ e.createElement("span", { className: "ch-orbit ch-orbit-two" }, "✦"), /* @__PURE__ */ e.createElement("div", { className: "ch-poster-bag" }, /* @__PURE__ */ e.createElement("i", null), "CHARSU", /* @__PURE__ */ e.createElement("small", null, "GOOD THINGS INSIDE")), /* @__PURE__ */ e.createElement("span", { className: "ch-orbit ch-orbit-three" }, "✳")), /* @__PURE__ */ e.createElement("div", { className: `ch-signature ${s === "complete" || !c ? "is-visible" : ""}` }, /* @__PURE__ */ e.createElement("img", { src: y.logoUrl, alt: "CHARSU" }), /* @__PURE__ */ e.createElement("p", null, "Discover more. Shop smarter. Get it delivered.")), /* @__PURE__ */ e.createElement("div", { className: "ch-bottom" }, /* @__PURE__ */ e.createElement("span", { role: "status" }, c ? S[b] : t ? "انتخاب‌های خوب در راه‌اند" : "Good things are on their way"), c && /* @__PURE__ */ e.createElement("div", { className: "ch-controls" }, /* @__PURE__ */ e.createElement("button", { onClick: () => {
    n.current?.play(), u(!1), a("ready");
  } }, s === "complete" ? t ? "دوباره" : "Replay" : t ? "شروع" : "Play story"), /* @__PURE__ */ e.createElement("button", { disabled: s === "complete", "aria-pressed": l, onClick: () => {
    n.current?.pause(!l), u(!l);
  } }, l ? t ? "ادامه" : "Resume" : t ? "مکث" : "Pause"))), c && /* @__PURE__ */ e.createElement("p", { className: "ch-hint" }, /* @__PURE__ */ e.createElement("span", { className: "ch-pointer-hint" }, t ? "نشانگر را حرکت دهید تا داستان آغاز شود" : "Move your cursor. Let the good things roll."), /* @__PURE__ */ e.createElement("span", { className: "ch-touch-hint" }, t ? "شروع را بزنید یا داستان را تماشا کنید" : "Press Play, or watch the story unfold."))));
}
function O() {
  return /* @__PURE__ */ e.createElement("main", { id: "main", className: "ch-landing" }, /* @__PURE__ */ e.createElement(A, null), /* @__PURE__ */ e.createElement("div", { className: "shell" }, /* @__PURE__ */ e.createElement(w, null)));
}
export {
  O as default
};
