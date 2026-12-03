import { r, R as e, d as g, l as w } from "./main-BTG3DLL5.js";
import { L as D } from "./LandingProducts-BxTu-0yz.js";
const t = w === "fa", P = [
  { key: "Beach", label: t ? "صورتی" : "Rose", color: "#d6a4ae" },
  { key: "Midnight", label: t ? "آبی" : "Ocean", color: "#158db5" },
  { key: "Street", label: t ? "گرافیتی" : "Graphite", color: "#49484b" }
];
function A() {
  const f = r.useRef(null), s = r.useRef(null), [c, l] = r.useState("loading"), [d, u] = r.useState(!1), [b, y] = r.useState("Beach"), [k, N] = r.useState(0), i = document.getElementById("landing-root").dataset;
  r.useEffect(() => {
    let a = !1, o, n = 0;
    const h = matchMedia("(prefers-reduced-motion: reduce)");
    async function p() {
      const m = ++n;
      if (o?.dispose(), o = void 0, s.current = null, u(!1), y("Beach"), h.matches) {
        l("still");
        return;
      }
      l("loading");
      try {
        const { createCinematicScene: E } = await import("./cinematic-scene-CvhKODZN.js");
        if (a || m !== n) return;
        o = E(f.current, {
          url: matchMedia("(max-width: 700px)").matches ? i.cinematicMobile : i.cinematicDesktop,
          onReady: () => {
            !a && m === n && l("ready");
          },
          onComplete: () => {
            !a && m === n && l("complete");
          },
          onError: () => {
            !a && m === n && (s.current = null, l("fallback"));
          }
        }), s.current = o;
      } catch (E) {
        !a && m === n && l("fallback"), console.warn("CHARSU cinematic preview could not initialize.", E);
      }
    }
    return p(), h.addEventListener("change", p), () => {
      a = !0, n++, h.removeEventListener("change", p), o?.dispose();
    };
  }, [k, i.cinematicDesktop, i.cinematicMobile]);
  const v = c === "ready" || c === "complete", S = c === "still" || c === "fallback", R = c === "loading" ? t ? "در حال آماده‌سازی صحنه…" : "Preparing the studio…" : c === "fallback" ? t ? "نمای ثابت محصول" : "Product still" : c === "still" ? t ? "نمای بدون حرکت" : "Still view" : c === "complete" ? t ? "جزئیات، از نزدیک" : "Details worth a closer look" : t ? "نور، بافت و حرکت" : "Light. Texture. Motion.";
  function C(a) {
    s.current?.setVariant(a), y(a);
  }
  return /* @__PURE__ */ e.createElement("main", { id: "main", className: "ch-landing ch-cinematic-preview" }, /* @__PURE__ */ e.createElement("div", { className: "ch-review-note" }, /* @__PURE__ */ e.createElement("span", null, t ? "پیش‌نمایش جهت هنری · مطالعهٔ محصول ۰۱" : "ART DIRECTION PREVIEW · PRODUCT STUDY 01"), /* @__PURE__ */ e.createElement("a", { href: g.homeUrl }, t ? "صفحهٔ اصلی" : "Back to homepage", " ↗")), /* @__PURE__ */ e.createElement("section", { className: "ch-hero ch-cinema", "aria-label": t ? "پیش‌نمایش سینمایی چارسو" : "CHARSU cinematic product preview" }, /* @__PURE__ */ e.createElement("div", { className: "ch-copy" }, /* @__PURE__ */ e.createElement("span", { className: "ch-eyebrow" }, "CHARSU / STUDIO"), /* @__PURE__ */ e.createElement("h1", { dir: "ltr" }, "Discover more.", /* @__PURE__ */ e.createElement("br", null), /* @__PURE__ */ e.createElement("span", null, "Look closer.")), /* @__PURE__ */ e.createElement("p", null, t ? "جزئیاتی که انتخاب را متفاوت می‌کنند." : "Every texture. Every detail. A new perspective on your next find."), /* @__PURE__ */ e.createElement("a", { className: "ch-cta", href: g.shopUrl }, t ? "مشاهدهٔ فروشگاه" : "Explore the store", " ", /* @__PURE__ */ e.createElement("span", { "aria-hidden": "true" }, "↗")), /* @__PURE__ */ e.createElement("p", { className: "ch-cinema-slogan", dir: "ltr" }, "Discover more. Shop smarter.", /* @__PURE__ */ e.createElement("br", null), "Get it delivered.")), /* @__PURE__ */ e.createElement("div", { className: "ch-visual ch-cinema-visual", "data-status": c }, /* @__PURE__ */ e.createElement("div", { ref: f, className: "ch-scene ch-cinema-scene", "data-finish": b, "aria-hidden": "true" }), S && /* @__PURE__ */ e.createElement("img", { className: "ch-cinema-poster", src: i.cinematicPoster, alt: t ? "کفش با نورپردازی استودیویی" : "Detailed sneaker under studio lighting" }), c === "loading" && /* @__PURE__ */ e.createElement("div", { className: "ch-cinema-loading", "aria-hidden": "true" }, /* @__PURE__ */ e.createElement("span", null), "CHARSU STUDIO"), /* @__PURE__ */ e.createElement("span", { className: "ch-cinema-edition" }, "CHARSU / 01"), /* @__PURE__ */ e.createElement("div", { className: "ch-bottom" }, /* @__PURE__ */ e.createElement("span", { role: "status" }, R), v && /* @__PURE__ */ e.createElement("div", { className: "ch-controls" }, /* @__PURE__ */ e.createElement("button", { "data-cinematic-play": !0, onClick: () => {
    s.current?.play(), u(!1), l("ready");
  } }, c === "complete" ? t ? "دوباره" : "Replay" : t ? "شروع" : "Play"), /* @__PURE__ */ e.createElement("button", { "data-cinematic-pause": !0, "aria-pressed": d, disabled: c === "complete", onClick: () => {
    s.current?.pause(!d), u(!d);
  } }, d ? t ? "ادامه" : "Resume" : t ? "مکث" : "Pause")), c === "fallback" && /* @__PURE__ */ e.createElement("div", { className: "ch-controls" }, /* @__PURE__ */ e.createElement("button", { onClick: () => N((a) => a + 1) }, t ? "تلاش دوباره" : "Retry 3D")))), /* @__PURE__ */ e.createElement("div", { className: "ch-cinema-finishes", role: "group", "aria-label": t ? "رنگ محصول" : "Product finish" }, P.map((a) => /* @__PURE__ */ e.createElement("button", { key: a.key, disabled: !v, "aria-pressed": b === a.key, onClick: () => C(a.key) }, /* @__PURE__ */ e.createElement("i", { style: { background: a.color } }), a.label)))), /* @__PURE__ */ e.createElement("p", { className: "ch-cinema-credit" }, t ? "مدل نمایشی: " : "Sample model: ", "Shopify · ", /* @__PURE__ */ e.createElement("a", { href: "https://creativecommons.org/licenses/by/4.0/", target: "_blank", rel: "noreferrer" }, "CC BY 4.0"), " · ", /* @__PURE__ */ e.createElement("a", { href: i.cinematicCredit }, t ? "منبع و تغییرات" : "Source & modifications")), /* @__PURE__ */ e.createElement("p", { className: "ch-cinema-scope" }, t ? "این پیش‌نمایش برای ارزیابی کیفیت مدل، متریال و نور است. داستان کامل کیف و ون هنوز جایگزین نشده است." : "A study of model, material and light. The complete bag and delivery sequence has not been replaced."), /* @__PURE__ */ e.createElement("div", { className: "shell" }, /* @__PURE__ */ e.createElement(D, null)));
}
export {
  A as default
};
