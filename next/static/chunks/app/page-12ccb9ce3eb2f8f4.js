(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [931],
  {
    5727: function (e, t, i) {
      Promise.resolve().then(i.bind(i, 997));
    },
    997: function (e, t, i) {
      "use strict";
      i.d(t, {
        default: function () {
          return eU;
        },
      });
      var s = i(7437),
        n = i(2265),
        l = i(8595),
        a = i(8614);
      let r = [
          { key: "01-portada", num: 1, title: "Portada", bg: "#101010" },
          { key: "02-grilla", num: 2, title: "Grilla", bg: "#e9e9e9" },
          { key: "04-stories", num: 3, title: "Stories", bg: "#e9e9e9" },
          { key: "05-home", num: 4, title: "Banner Home", bg: "#e9e9e9" },
          { key: "06-interior", num: 5, title: "Banner interior", bg: "#e9e9e9" },
          { key: "07-pantallas", num: 6, title: "TV y tablet", bg: "#e9e9e9" },
          { key: "08-mail", num: 7, title: "Mail", bg: "#e9e9e9" },
          { key: "09-cierre", num: 8, title: "Cierre", bg: "#ffffff" },
        ],
        o = (e) => String(e).padStart(2, "0");
      var d = i(2345);
      let c =
          '"Helvetica Neue LT Pro", "Helvetica Neue", Helvetica, Arial, sans-serif',
        h = (e) => Math.max(0, Math.min(1, e)),
        p = (e, t, i) => e + (t - e) * i;
      function x(e, t, i, s) {
        let n = 3 * e,
          l = 3 * (i - e) - n,
          a = 1 - n - l,
          r = 3 * t,
          o = 3 * (s - t) - r,
          d = 1 - r - o,
          c = (e) => ((a * e + l) * e + n) * e,
          h = (e) => ((d * e + o) * e + r) * e;
        return (e) => {
          if (e <= 0) return 0;
          if (e >= 1) return 1;
          let t = 0,
            i = 1,
            s = e;
          for (let n = 0; n < 20; n++) {
            let n = c(s);
            if (1e-4 > Math.abs(n - e)) break;
            (n < e ? (t = s) : (i = s), (s = (t + i) / 2));
          }
          return h(s);
        };
      }
      let u = x(0.25, 0.8, 0.3, 1),
        g = x(0.5, 0, 0.75, 0.2),
        f = x(0.3, 0.05, 0.25, 1),
        m = x(0.45, 0, 0.35, 1),
        y = x(0.3, 0.05, 0.4, 0.95),
        b = (e, t, i) => h((e - t) / (i - t));
      function j(e) {
        let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          i = (0, d.J)(),
          [s, l] = (0, n.useState)(i ? 0.3 * e : 0);
        return (
          (0, n.useEffect)(() => {
            if (i) return;
            let s = 0,
              n = performance.now() + 1e3 * t,
              a = (t) => {
                let i = (t - n) / 1e3;
                (l(i < 0 ? 0 : i % e), (s = requestAnimationFrame(a)));
              };
            return (
              (s = requestAnimationFrame(a)),
              () => cancelAnimationFrame(s)
            );
          }, [e, t, i]),
          s
        );
      }
      function v(e) {
        let { text: t, t: i, inn: n, out: l } = e,
          a = Array.from(t),
          r = a.filter((e) => e.trim()).length,
          o = 0;
        return (0, s.jsx)(s.Fragment, {
          children: a.map((e, t) => {
            if (!e.trim()) return (0, s.jsx)("span", { children: e }, t);
            let a = o++,
              d = (e, t) => (r > 1 ? ((1 - t) * e) / (r - 1) : 0),
              c = 0.72 * n.dur,
              p = u(h((i - n.at - a * d(n.dur, 0.72)) / c)),
              x = p,
              f = (1 - p) * n.dist,
              m = (1 - p) * n.blur;
            if (l) {
              let e = 0.75 * l.dur,
                t = g(h((i - l.at - a * d(l.dur, 0.75)) / e));
              ((x *= 1 - t), (f -= t * l.dist), (m += t * l.blur));
            }
            return (0, s.jsx)(
              "span",
              {
                style: {
                  display: "inline-block",
                  whiteSpace: "pre",
                  opacity: x,
                  transform: "translateY(".concat(f.toFixed(2), "px)"),
                  filter:
                    m > 0.05 ? "blur(".concat(m.toFixed(2), "px)") : void 0,
                },
                children: e,
              },
              t,
            );
          }),
        });
      }
      function w(e) {
        let { w: t, h: i, children: l, bg: a } = e,
          r = (0, n.useRef)(null),
          [o, d] = (0, n.useState)(0);
        return (
          (0, n.useEffect)(() => {
            let e = r.current;
            if (!e) return;
            let i = () => d(e.clientWidth / t);
            i();
            let s = new ResizeObserver(i);
            return (s.observe(e), () => s.disconnect());
          }, [t]),
          (0, s.jsx)("div", {
            ref: r,
            style: {
              position: "relative",
              width: "100%",
              aspectRatio: "".concat(t, " / ").concat(i),
              overflow: "hidden",
              background: a,
            },
            children:
              o > 0 &&
              (0, s.jsx)("div", {
                style: {
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: t,
                  height: i,
                  transform: "scale(".concat(o, ")"),
                  transformOrigin: "0 0",
                },
                children: l,
              }),
          })
        );
      }
      let k = function (e, t) {
          let i =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          return {
            position: "absolute",
            left: e,
            top: t,
            maxWidth: "none",
            ...i,
          };
        },
        N = function (e, t, i) {
          let s =
            arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          return {
            fontFamily: c,
            fontWeight: i ? 700 : 400,
            fontSize: e,
            lineHeight: "".concat(t, "px"),
            paddingTop: 0.155 * e,
            letterSpacing: "-0.03em",
            color: "#fff",
            whiteSpace: "pre",
            ...s,
          };
        },
        S = (e) => {
          let { x: t, y: i, w: n, style: l } = e;
          return (0, s.jsx)("img", {
            src: "./svg/bd-sunglasses.svg",
            alt: "B+D Sunglasses",
            style: {
              ...k(t, i + 0.0027 * n),
              width: 0.788 * n,
              height: "auto",
              ...l,
            },
          });
        },
        E = [
          { n: "KORSOR", x: 128, y: 449.8 },
          { n: "ODENSE", x: 1228, y: 742, right: !0 },
          { n: "KOLDING", x: 128, y: 1253.8 },
          { n: "BILLUND", x: 1228, y: 1501, right: !0 },
          { n: "BLOKHUS", x: 128, y: 1949.8 },
        ],
        M = [
          [342, 479.8, 374.8, 1],
          [1529, 769, 129.4, -1],
          [352, 1283.8, 256.8, 1],
          [1529, 1525, 129.4, -1],
          [365, 1979.8, 171.8, 1],
        ];
      function I(e) {
        let { delay: t = 0, progress: i = !1 } = e,
          n = j(10.3, t),
          l = p(1193, -720, y(b(n, 0, 5))),
          a = 1 - m(b(n, 4.68, 5)),
          r = n < 4.6 ? 0.523 : p(0.523, 0.531, b(n, 4.6, 9)),
          o = m(b(n, 5.02, 5.4)),
          d = u(b(n, 0.2, 0.9)) * (1 - m(b(n, 4, 4.6))),
          c = 1 - m(b(n, 8.05, 8.65)),
          h = u(b(n, 0.1, 0.7)),
          x = {
            position: "absolute",
            maxWidth: "none",
            left: -1259,
            top: -1522,
            width: 4241,
            height: 5265,
            transformOrigin: "50% 50%",
          };
        return (0, s.jsxs)("div", {
          style: { position: "relative" },
          children: [
            (0, s.jsxs)(w, {
              w: 1856,
              h: 2304,
              bg: "#35363B",
              children: [
                (0, s.jsx)("div", {
                  style: {
                    ...k(0, 1080),
                    width: 1856,
                    textAlign: "center",
                    ...N(101.93, 75, !0, { letterSpacing: 0 }),
                  },
                  children: (0, s.jsx)(v, {
                    text: "bplusd.com.ar",
                    t: n,
                    inn: { at: 8.5, dur: 0.6, dist: 10, blur: 3 },
                  }),
                }),
                (0, s.jsxs)("div", {
                  style: { position: "absolute", inset: 0, opacity: c },
                  children: [
                    (0, s.jsx)("div", {
                      style: {
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg,#2F3034 0%,#38393E 12%,#505156 30%,#74757A 50%,#9EA0A6 70%,#B6B7BC 88%,#BABABF 100%)",
                      },
                    }),
                    (0, s.jsx)("img", {
                      src: "./bd/film-photo.jpg",
                      alt: "",
                      style: {
                        ...x,
                        opacity: a,
                        transform: "translateY(".concat(l, "px)"),
                      },
                    }),
                    (0, s.jsx)("img", {
                      src: "./bd/film-photo.jpg",
                      alt: "",
                      style: {
                        ...x,
                        opacity: o,
                        transform: "translate(20.8px, 223.6px) scale(".concat(
                          r,
                          ")",
                        ),
                      },
                    }),
                    (0, s.jsx)("div", {
                      style: {
                        ...k(-400, 637),
                        width: 2100,
                        height: 1150,
                        opacity: d,
                        background:
                          "radial-gradient(closest-side, rgba(30,31,35,.34) 0%, rgba(30,31,35,.26) 35%, rgba(30,31,35,.09) 70%, rgba(30,31,35,0) 100%)",
                      },
                    }),
                    (0, s.jsx)("div", {
                      style: { ...k(117, 1042), ...N(330.74, 233.6, !0) },
                      children: (0, s.jsx)(v, {
                        text: "NEW IN",
                        t: n,
                        inn: { at: 0.4, dur: 0.7, dist: 26, blur: 4 },
                        out: { at: 4.12, dur: 0.4, dist: 14, blur: 3 },
                      }),
                    }),
                    (0, s.jsx)("div", {
                      style: { ...k(135.6, 1309.5), ...N(47.46, 72, !1) },
                      children: (0, s.jsx)(v, {
                        text: "KORSOR \xb7 ODENSE \xb7 KOLDING \xb7 BILLUND \xb7 BLOKHUS",
                        t: n,
                        inn: { at: 0.75, dur: 0.75, dist: 8, blur: 2 },
                        out: { at: 4, dur: 0.35, dist: 6, blur: 2 },
                      }),
                    }),
                    E.map((e, t) => {
                      let i = 5.25 + 0.1 * t,
                        l = 7.55 + 0.06 * t,
                        [a, r, o, d] = M[t],
                        c = u(b(n, i, i + 0.5)),
                        h = g(b(n, l, l + 0.35)),
                        p =
                          u(b(n, i, i + 0.22)) *
                          (1 - g(b(n, l + 0.08, l + 0.35))),
                        x = h * o,
                        f = c * o;
                      return (0, s.jsxs)(
                        "div",
                        {
                          children: [
                            (0, s.jsx)("div", {
                              style: {
                                ...k(1 === d ? a + x : a - f, r - 1),
                                width: Math.max(0, f - x),
                                height: 2,
                                background: "rgba(255,255,255,.65)",
                                opacity: p,
                              },
                            }),
                            (0, s.jsx)("div", {
                              style: {
                                ...k(e.x, e.y),
                                width: 500,
                                textAlign: e.right ? "right" : "left",
                                ...N(44, 66, !0),
                              },
                              children: (0, s.jsx)(v, {
                                text: e.n,
                                t: n,
                                inn: {
                                  at: i + 0.05,
                                  dur: 0.45,
                                  dist: 10,
                                  blur: 3,
                                },
                                out: {
                                  at: l + 0.04,
                                  dur: 0.3,
                                  dist: 6,
                                  blur: 2,
                                },
                              }),
                            }),
                          ],
                        },
                        e.n,
                      );
                    }),
                  ],
                }),
                (0, s.jsx)(S, {
                  x: 116,
                  y: 120,
                  w: 716.4,
                  style: {
                    opacity: h * c,
                    transform: "translateY(".concat((1 - h) * 6, "px)"),
                  },
                }),
              ],
            }),
            i &&
              (0, s.jsx)("div", {
                style: {
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: -18,
                  height: 3,
                  background: "rgba(71,71,71,.15)",
                },
                children: (0, s.jsx)("div", {
                  style: {
                    height: "100%",
                    width: "".concat((n / 10.3) * 100, "%"),
                    background: "#474747",
                  },
                }),
              }),
          ],
        });
      }
      function L(e) {
        return (0, s.jsx)(SCN, { k: "homeDesk" });
      }
      function C(e) {
        return (0, s.jsx)(SCN, { k: "homeMob" });
      }
      function O(e) {
        let { delay: t = 0 } = e,
          i = j(7, t),
          n = f(b(i, 3, 3.6)) - f(b(i, 6.4, 7)),
          l = (e) => {
            let { y: t } = e;
            return (0, s.jsxs)(s.Fragment, {
              children: [
                (0, s.jsx)("span", {
                  style: {
                    ...k(700, t + 64 - 1),
                    width: 28,
                    height: 2,
                    background: "rgba(255,255,255,.7)",
                  },
                }),
                (0, s.jsx)("span", {
                  style: {
                    ...k(713, t + 50),
                    width: 2,
                    height: 28,
                    background: "rgba(255,255,255,.7)",
                  },
                }),
              ],
            });
          };
        return (0, s.jsxs)(w, {
          w: 1080,
          h: 1350,
          bg: "#777",
          children: [
            (0, s.jsxs)("div", {
              style: {
                ...k(0, 0),
                width: 2160,
                height: 1350,
                transform: "translateX(".concat(-1080 * n, "px)"),
              },
              children: [
                (0, s.jsx)("img", {
                  src: "./bd/post-home-pano-v2.jpg",
                  alt: "",
                  style: { ...k(0, 0), width: 2160, height: 1350 },
                }),
                (0, s.jsxs)("div", {
                  style: {
                    position: "absolute",
                    left: 1080,
                    top: 0,
                    width: 1080,
                    height: 1350,
                  },
                  children: [

                  ],
                }),
                (0, s.jsx)("div", {
                  style: {
                    ...k(0, 830),
                    width: 2160,
                    height: 520,
                    background: "linear-gradient(to top, rgba(20,20,22,.6), rgba(20,20,22,0))",
                  },
                }),
                (0, s.jsx)(S, { x: 74, y: 78, w: 538 }),
                (0, s.jsx)("div", {
                  style: { ...k(58, 1022), ...N(191.27, 191.27, !0, { paddingTop: 0 }) },
                  children: "NEW IN",
                }),
                (0, s.jsx)("div", {
                  style: { ...k(67, 1184), ...N(57.57, 57.57, !0, { paddingTop: 0 }) },
                  children: "METALLIC COLLECTION",
                }),
                (0, s.jsx)("div", {
                  style: { ...k(69, 1235.5), ...N(34.21, 51.31, !1, { paddingTop: 0 }) },
                  children:
                    "ODENSE \xb7 KOLDING \xb7 BILLUND \xb7 BLOKHUS",
                }),
              ],
            }),
            (0, s.jsx)("div", {
              style: {
                ...k(0, 1304),
                width: 1080,
                display: "flex",
                justifyContent: "center",
                gap: 14,
              },
              children: [0, 1].map((e) =>
                (0, s.jsx)(
                  "span",
                  {
                    style: {
                      width: 16,
                      height: 16,
                      borderRadius: 8,
                      background: "#fff",
                      opacity: 0.5 > Math.abs(n - e) ? 1 : 0.45,
                    },
                  },
                  e,
                ),
              ),
            }),
          ],
        });
      }
      let R = "#FF221C",
        B = "#F8F8F8";
      function W(e) {
        let { w: t, children: i } = e,
          l = (0, n.useRef)(null),
          [a, r] = (0, n.useState)(0);
        return (
          (0, n.useEffect)(() => {
            let e = l.current;
            if (!e) return;
            let i = () => r(e.clientWidth / t);
            i();
            let s = new ResizeObserver(i);
            return (s.observe(e), () => s.disconnect());
          }, [t]),
          (0, s.jsx)("div", {
            ref: l,
            style: { position: "absolute", inset: 0, overflow: "hidden" },
            children:
              a > 0 &&
              (0, s.jsx)("div", {
                style: {
                  width: t,
                  transform: "scale(".concat(a, ")"),
                  transformOrigin: "0 0",
                  fontFamily: c,
                  color: "#111",
                  letterSpacing: "-0.03em",
                },
                children: i,
              }),
          })
        );
      }
      let F = (e) => {
          let { h: t = 24 } = e;
          return (0, s.jsx)("img", {
            src: "./svg/bd-logo.svg",
            alt: "B+D",
            style: { display: "block", height: t, width: (87 / 24) * t, maxWidth: "none" },
          });
        },
        A = {
          fill: "none",
          stroke: "#000",
          strokeWidth: 1.6,
          strokeLinecap: "round",
          strokeLinejoin: "round",
        },
        D = (e) => {
          let { s: t = 24 } = e;
          return (0, s.jsxs)("svg", {
            width: t,
            height: t,
            viewBox: "0 0 24 24",
            ...A,
            children: [
              (0, s.jsx)("circle", { cx: "10", cy: "10", r: "6.5" }),
              (0, s.jsx)("path", { d: "M15 15l5.5 5.5" }),
            ],
          });
        },
        H = (e) => {
          let { s: t = 20 } = e;
          return (0, s.jsxs)("svg", {
            width: t,
            height: t,
            viewBox: "0 0 24 24",
            ...A,
            children: [
              (0, s.jsx)("circle", { cx: "12", cy: "8", r: "4.5" }),
              (0, s.jsx)("path", {
                d: "M3.5 21c1.2-4.4 4.4-6.5 8.5-6.5s7.3 2.1 8.5 6.5",
              }),
            ],
          });
        },
        z = (e) => {
          let { s: t = 24 } = e;
          return (0, s.jsxs)("span", {
            style: { position: "relative", display: "inline-flex" },
            children: [
              (0, s.jsxs)("svg", {
                width: t,
                height: t,
                viewBox: "0 0 24 24",
                ...A,
                children: [
                  (0, s.jsx)("path", { d: "M2.5 4h3l2.4 10.5h10.6L21 7H7" }),
                  (0, s.jsx)("circle", { cx: "9.5", cy: "19", r: "1.4" }),
                  (0, s.jsx)("circle", { cx: "17", cy: "19", r: "1.4" }),
                  (0, s.jsx)("path", { d: "M9 10.5h9" }),
                ],
              }),
              (0, s.jsx)("span", {
                style: {
                  position: "absolute",
                  right: -6,
                  top: -9,
                  fontSize: 10,
                },
                children: "0",
              }),
            ],
          });
        },
        P = () =>
          (0, s.jsx)("span", {
            style: { display: "flex", flexDirection: "column", gap: 6 },
            children: [0, 1, 2].map((e) =>
              (0, s.jsx)(
                "span",
                { style: { width: 22, height: 1.6, background: "#000" } },
                e,
              ),
            ),
          }),
        T = (e) => {
          let { active: t } = e;
          return (0, s.jsxs)(s.Fragment, {
            children: [
              (0, s.jsxs)("div", {
                style: {
                  height: 28,
                  background: R,
                  color: "#fff",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                },
                children: [
                  "20% OFF en seleccionados",
                  (0, s.jsxs)("span", {
                    style: {
                      position: "absolute",
                      right: 40,
                      top: 0,
                      bottom: 0,
                      alignItems: "center",
                      display: "flex",
                      gap: 20,
                      fontSize: 11,
                      fontWeight: 400,
                      textTransform: "none",
                    },
                    children: [
                      (0, s.jsx)("span", { children: "Consultas" }),
                      (0, s.jsx)("span", { children: "Locales" }),
                      (0, s.jsx)("span", { children: "Qui\xe9nes somos" }),
                      (0, s.jsx)("span", { children: "Sitio Global" }),
                    ],
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                style: {
                  height: 72,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 40px",
                  position: "relative",
                  background: "#fff",
                },
                children: [
                  (0, s.jsx)(F, { h: 24 }),
                  (0, s.jsxs)("div", {
                    style: {
                      position: "absolute",
                      left: "50%",
                      transform: "translateX(-50%)",
                      display: "flex",
                      alignItems: "center",
                      gap: 29,
                      fontSize: 14,
                      fontWeight: 500,
                      letterSpacing: "-0.03em",
                      color: "#555",
                    },
                    children: [
                      (0, s.jsx)("span", {
                        style: {
                          display: "flex",
                          background: B,
                          borderRadius: 999,
                          height: 32,
                          alignItems: "center",
                          padding: "0",
                        },
                        children: [
                          "Lectura",
                          "Pantallas",
                          "Sol",
                          "Ni\xf1os",
                        ].map((e) =>
                          (0, s.jsx)(
                            "span",
                            {
                              style: {
                                padding: "0 16px",
                                color: e === t ? "#000" : "#555",
                                fontWeight: e === t ? 700 : 500,
                              },
                              children: e,
                            },
                            e,
                          ),
                        ),
                      }),
                      (0, s.jsx)("span", { children: "Accesorios" }),
                    ],
                  }),
                  (0, s.jsxs)("span", {
                    style: {
                      marginLeft: "auto",
                      display: "flex",
                      alignItems: "center",
                      gap: 22,
                    },
                    children: [
                      (0, s.jsx)(D, {}),
                      (0, s.jsx)(H, {}),
                      (0, s.jsx)(z, {}),
                    ],
                  }),
                ],
              }),
            ],
          });
        },
        K = () =>
          (0, s.jsxs)(s.Fragment, {
            children: [
              (0, s.jsx)("div", {
                style: {
                  height: 28,
                  background: R,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 10.5,
                  letterSpacing: "-0.03em",
                },
                children: "20% OFF en seleccionados",
              }),
              (0, s.jsxs)("div", {
                style: {
                  height: 54,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 20px",
                  background: "#fff",
                },
                children: [
                  (0, s.jsx)(F, { h: 23 }),
                  (0, s.jsxs)("span", {
                    style: {
                      marginLeft: "auto",
                      display: "flex",
                      alignItems: "center",
                      gap: 22,
                    },
                    children: [
                      (0, s.jsx)(D, { s: 22 }),
                      (0, s.jsx)(z, { s: 22 }),
                      (0, s.jsx)("span", {
                        style: {
                          width: 1,
                          height: 40,
                          background: "#e3e3e3",
                          marginLeft: 6,
                        },
                      }),
                      (0, s.jsx)(P, {}),
                    ],
                  }),
                ],
              }),
            ],
          }),
        G = (e) => {
          let {
            children: t,
            size: i = 36,
            pad: n = "34px 0 22px",
            more: m = !1,
          } = e;
          return (0, s.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: n,
            },
            children: [
              (0, s.jsx)("span", {
                style: {
                  fontSize: i,
                  fontWeight: 700,
                  color: R,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.2,
                },
                children: t,
              }),
              m &&
                (0, s.jsx)("span", {
                  style: {
                    fontSize: 14,
                    color: "#000",
                    textDecoration: "underline",
                    letterSpacing: "-0.03em",
                  },
                  children: "+ ver todos",
                }),
            ],
          });
        },
        U = [
          { n: "Korsor", img: "./bd/p-57_side.jpg", label: "New In" },
          { n: "Korsor", img: "./bd/p-99F_side.jpg", label: "New In" },
          { n: "Korsor", img: "./bd/p-88_side.jpg", label: "New In" },
          { n: "Korsor", img: "./bd/p-88_front.jpg", label: "New In" },
        ],
        NI = U,
        V = (e) => {
          let { p: t, h: i, name: n = 18, small: l = !1 } = e;
          return (0, s.jsxs)("div", {
            style: {
              background: B,
              height: i,
              position: "relative",
              overflow: "hidden",
            },
            children: [
              t.img &&
                (0, s.jsx)("img", {
                  src: t.img,
                  alt: "",
                  style: {
                    position: "absolute",
                    left: "12.1%",
                    top: "".concat((44 / 260) * 100, "%"),
                    width: "76.1%",
                    height: "".concat((158 / 260) * 100, "%"),
                    objectFit: "contain",
                    maxWidth: "none",
                    mixBlendMode: "multiply",
                  },
                }),
              t.label &&
                (0, s.jsx)("span", {
                  style: {
                    position: "absolute",
                    left: l ? 10 : 20,
                    top: l ? 10 : 20,
                    height: l ? 20 : 28,
                    padding: l ? "0 8px" : "0 11px",
                    display: "flex",
                    alignItems: "center",
                    border: "1px solid ".concat(R),
                    borderRadius: 100,
                    background: "#fff",
                    color: R,
                    fontSize: l ? 9 : 10,
                    fontWeight: 500,
                    letterSpacing: "-0.03em",
                  },
                  children: t.label,
                }),
              (0, s.jsxs)("div", {
                style: {
                  position: "absolute",
                  left: l ? 10 : 20,
                  right: l ? 10 : 20,
                  bottom: l ? 10 : 20,
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                },
                children: [
                  (0, s.jsxs)("span", {
                    style: {
                      fontSize: n,
                      fontWeight: 700,
                      letterSpacing: "-0.03em",
                    },
                    children: [
                      t.n,
                      (0, s.jsx)("span", {
                        style: {
                          display: "inline-block",
                          width: 0.22 * n,
                          height: 0.22 * n,
                          borderRadius: "50%",
                          background: R,
                          marginLeft: 2,
                          verticalAlign: "super",
                        },
                      }),
                    ],
                  }),
                  t.price &&
                    (0, s.jsxs)("span", {
                      style: {
                        display: "flex",
                        gap: 8,
                        alignItems: "baseline",
                      },
                      children: [
                        t.was &&
                          (0, s.jsx)("s", {
                            style: { fontSize: 0.6 * n, color: "#b2b2b2" },
                            children: t.was,
                          }),
                        (0, s.jsx)("span", {
                          style: {
                            fontSize: n,
                            fontWeight: 700,
                            color: t.was ? R : "#000",
                          },
                          children: t.price,
                        }),
                      ],
                    }),
                ],
              }),
            ],
          });
        },
        _ = (e) => {
          let { items: t, cols: i, gap: n, h: l, name: a, small: r } = e;
          return (0, s.jsx)("div", {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(".concat(i, ", 1fr)"),
              gap: n,
            },
            children: t.map((e, t) =>
              (0, s.jsx)(V, { p: e, h: l, name: a, small: r }, t),
            ),
          });
        },
        q = (e) => {
          let { pad: t, size: i = 16 } = e,
            n = (e) =>
              (0, s.jsx)("span", {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  alignItems: "flex-start",
                },
                children: e.map((e, t) =>
                  (0, s.jsx)(
                    "span",
                    { style: { width: e, height: 1.8, background: "#000" } },
                    t,
                  ),
                ),
              });
          return (0, s.jsxs)("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              height: 48,
              padding: "0 ".concat(t, "px"),
              fontSize: i,
              fontWeight: 500,
              letterSpacing: "-0.03em",
            },
            children: [
              (0, s.jsxs)("span", {
                style: { display: "flex", alignItems: "center", gap: 14 },
                children: [n([18, 12, 6]), "Filtros"],
              }),
              (0, s.jsxs)("span", {
                style: { display: "flex", alignItems: "center", gap: 14 },
                children: [n([18, 12, 6]), "Ordenar por"],
              }),
            ],
          });
        };
      function X(e) {
        let { children: t, path: i = "", active: n, bare: br, url: ur } = e;
        return (0, s.jsxs)("div", {
          style: {
            width: "100%",
            height: "100%",
            borderRadius: 12,
            overflow: "hidden",
            background: "#fff",
            boxShadow:
              "0 40px 80px -40px rgba(0,0,0,.4), 0 0 0 1px rgba(0,0,0,.1)",
            display: "flex",
            flexDirection: "column",
          },
          children: [
            (0, s.jsxs)("div", {
              style: {
                height: 40,
                flex: "none",
                background: "#f6f6f6",
                display: "flex",
                alignItems: "center",
                padding: "0 16px",
                gap: 8,
                borderBottom: "1px solid #e2e2e2",
              },
              children: [
                ["#ff5f57", "#febc2e", "#28c840"].map((e) =>
                  (0, s.jsx)(
                    "span",
                    {
                      style: {
                        width: 12,
                        height: 12,
                        borderRadius: 6,
                        background: e,
                      },
                    },
                    e,
                  ),
                ),
                (0, s.jsxs)("span", {
                  style: {
                    margin: "0 auto",
                    width: 460,
                    height: 26,
                    borderRadius: 7,
                    background: "#e9e9e9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    fontFamily: c,
                    fontSize: 13,
                    color: "#333",
                  },
                  children: [
                    (0, s.jsxs)("svg", {
                      width: "10",
                      height: "12",
                      viewBox: "0 0 10 12",
                      children: [
                        (0, s.jsx)("rect", {
                          x: "1",
                          y: "5",
                          width: "8",
                          height: "6.5",
                          rx: "1.2",
                          fill: "#777",
                        }),
                        (0, s.jsx)("path", {
                          d: "M3 5V3.6a2 2 0 014 0V5",
                          stroke: "#777",
                          strokeWidth: "1.3",
                          fill: "none",
                        }),
                      ],
                    }),
                    ur || "bplusd.com.ar",
                    i,
                  ],
                }),
                (0, s.jsx)("span", { style: { width: 52 } }),
              ],
            }),
            (0, s.jsx)("div", {
              style: { flex: 1, position: "relative" },
              children: (0, s.jsxs)(W, {
                w: 1440,
                children: [!br && (0, s.jsx)(T, { active: n }), t],
              }),
            }),
          ],
        });
      }
      function Y(e) {
        let { children: t, store: i = !0 } = e;
        return (0, s.jsx)("div", {
          style: {
            width: "100%",
            height: "100%",
            borderRadius: 54,
            background: "#1a1a1a",
            padding: 10,
            boxShadow:
              "0 40px 80px -40px rgba(0,0,0,.5), inset 0 0 0 1.5px #3a3a3a",
          },
          children: (0, s.jsxs)("div", {
            style: {
              position: "relative",
              width: "100%",
              height: "100%",
              borderRadius: 45,
              overflow: "hidden",
              background: "#fff",
            },
            children: [
              (0, s.jsxs)(W, {
                w: 375,
                children: [
                  (0, s.jsxs)("div", {
                    style: {
                      height: 50,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "4px 30px 0 34px",
                      fontWeight: 700,
                      fontSize: 15,
                      background: "#fff",
                    },
                    children: [
                      (0, s.jsx)("span", { children: "9:41" }),
                      (0, s.jsxs)("span", {
                        style: {
                          display: "flex",
                          gap: 6,
                          alignItems: "center",
                        },
                        children: [
                          (0, s.jsx)("svg", {
                            width: "17",
                            height: "11",
                            viewBox: "0 0 17 11",
                            children: [0, 1, 2, 3].map((e) =>
                              (0, s.jsx)(
                                "rect",
                                {
                                  x: 4.5 * e,
                                  y: 8 - 2.6 * e,
                                  width: "3",
                                  height: 3 + 2.6 * e,
                                  rx: "0.8",
                                  fill: "#000",
                                },
                                e,
                              ),
                            ),
                          }),
                          (0, s.jsx)("span", {
                            style: {
                              width: 24,
                              height: 12,
                              borderRadius: 3.5,
                              border: "1.2px solid rgba(0,0,0,.45)",
                              padding: 1.5,
                              display: "flex",
                            },
                            children: (0, s.jsx)("span", {
                              style: {
                                flex: 1,
                                background: "#000",
                                borderRadius: 2,
                              },
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  i && (0, s.jsx)(K, {}),
                  t,
                ],
              }),
              (0, s.jsx)("span", {
                style: {
                  position: "absolute",
                  left: "50%",
                  top: 11,
                  width: 104,
                  height: 30,
                  marginLeft: -52,
                  borderRadius: 15,
                  background: "#000",
                },
              }),
              (0, s.jsx)("span", {
                style: {
                  position: "absolute",
                  left: "50%",
                  bottom: 8,
                  width: 120,
                  height: 4,
                  marginLeft: -60,
                  borderRadius: 2,
                  background: "rgba(0,0,0,.8)",
                },
              }),
            ],
          }),
        });
      }
      let J = (e) => {
          let { src: t, ratio: i, top: n = 0 } = e;
          return (0, s.jsx)("img", {
            src: t,
            alt: "",
            style: {
              display: "block",
              width: "100%",
              maxWidth: "none",
              aspectRatio: String(i),
              objectFit: "cover",
              objectPosition: "50% ".concat(n, "%"),
            },
          });
        },
        Q = () =>
          (0, s.jsxs)("div", {
            style: { padding: "0 66px" },
            children: [
              (0, s.jsx)(G, {
                pad: "48px 0 20px",
                more: !0,
                children: "New in",
              }),
              (0, s.jsx)(_, { items: U.slice(0, 4), cols: 4, gap: 6, h: 214 }),
            ],
          }),
        $ = (e) => {
          let { src: t } = e;
          return (0, s.jsxs)("div", {
            style: { padding: "20px 66px 0" },
            children: [
              (0, s.jsx)(DV, { W: 1920, H: 630, k: "destDesk" }),
              (0, s.jsx)(G, {
                pad: "40px 0 25px",
                more: !0,
                children: "New in",
              }),
              (0, s.jsx)("div", {
                style: { display: "flex", gap: 6, marginRight: -66 },
                children: NI.map((e, t) =>
                  (0, s.jsx)(
                    "div",
                    {
                      style: { flex: "none", width: 432 },
                      children: (0, s.jsx)(V, { p: e, h: 286 }),
                    },
                    t,
                  ),
                ),
              }),
            ],
          });
        },
        Z = () =>
          (0, s.jsxs)("div", {
            style: { padding: "23px 65px 0" },
            children: [
              (0, s.jsx)(q, { pad: 0, size: 16 }),
              (0, s.jsx)("div", { style: { height: 22 } }),
              (0, s.jsx)(_, { items: U, cols: 3, gap: 6, h: 284 }),
            ],
          }),
        ee = () =>
          (0, s.jsxs)("div", {
            children: [
              (0, s.jsx)(G, {
                size: 20,
                pad: "20px 20px 12px",
                more: !0,
                children: "New in",
              }),
              (0, s.jsx)(_, { items: U.slice(0, 1), cols: 1, gap: 0, h: 266 }),
            ],
          }),
        et = (e) => {
          let { src: t } = e;
          return (0, s.jsxs)("div", {
            style: { paddingTop: 20 },
            children: [
              (0, s.jsx)(DV, { W: 920, H: 504, k: "destMob" }),
              (0, s.jsx)(G, {
                size: 20,
                pad: "46px 20px 18px",
                more: !0,
                children: "New in",
              }),
              (0, s.jsx)(_, { items: NI.slice(0, 1), cols: 1, gap: 0, h: 266 }),
            ],
          });
        },
        ei = () =>
          (0, s.jsxs)("div", {
            children: [
              (0, s.jsx)("div", { style: { height: 23 } }),
              (0, s.jsx)(q, { pad: 24, size: 14 }),
              (0, s.jsx)("div", { style: { height: 22 } }),
              (0, s.jsx)("div", {
                style: { padding: "0 1px" },
                children: (0, s.jsx)(_, {
                  items: U.slice(0, 3),
                  cols: 1,
                  gap: 5,
                  h: 241,
                }),
              }),
            ],
          });
      function es() {
        let e = { fill: "none", stroke: "#000", strokeWidth: 1.8 };
        return (0, s.jsxs)(Y, {
          store: !1,
          children: [
            (0, s.jsxs)("div", {
              style: { padding: "4px 16px 0" },
              children: [
                (0, s.jsxs)("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    height: 44,
                  },
                  children: [
                    (0, s.jsx)("span", {
                      style: {
                        fontWeight: 700,
                        fontSize: 20,
                        letterSpacing: "-0.03em",
                      },
                      children: "bplusd.ar",
                    }),
                    (0, s.jsxs)("span", {
                      style: { display: "flex", gap: 22 },
                      children: [
                        (0, s.jsxs)("svg", {
                          width: "24",
                          height: "24",
                          viewBox: "0 0 24 24",
                          ...e,
                          children: [
                            (0, s.jsx)("rect", {
                              x: "3",
                              y: "3",
                              width: "18",
                              height: "18",
                              rx: "5",
                            }),
                            (0, s.jsx)("path", { d: "M12 8v8M8 12h8" }),
                          ],
                        }),
                        (0, s.jsx)("svg", {
                          width: "24",
                          height: "24",
                          viewBox: "0 0 24 24",
                          ...e,
                          children: (0, s.jsx)("path", {
                            d: "M4 7h16M4 12h16M4 17h16",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsxs)("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 22,
                    marginTop: 8,
                  },
                  children: [
                    (0, s.jsx)("span", {
                      style: {
                        width: 86,
                        height: 86,
                        borderRadius: "50%",
                        boxShadow: "0 0 0 1px #dbdbdb",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flex: "none",
                      },
                      children: (0, s.jsx)(F, { h: 18 }),
                    }),
                    ["publicaciones", "seguidores", "seguidos"].map((e) =>
                      (0, s.jsxs)(
                        "span",
                        {
                          style: {
                            flex: 1,
                            textAlign: "center",
                            fontSize: 12.5,
                          },
                          children: [
                            (0, s.jsx)("span", {
                              style: {
                                display: "block",
                                margin: "0 auto 6px",
                                width: 30,
                                height: 12,
                                borderRadius: 3,
                                background: "#ececec",
                              },
                            }),
                            e,
                          ],
                        },
                        e,
                      ),
                    ),
                  ],
                }),
                (0, s.jsx)("div", {
                  style: { marginTop: 12, fontSize: 13.5, fontWeight: 700 },
                  children: "B+D Argentina",
                }),
                (0, s.jsxs)("div", {
                  style: { marginTop: 3, fontSize: 13.5, lineHeight: 1.35 },
                  children: [
                    "Dise\xf1ados para la vida.",
                    (0, s.jsx)("br", {}),
                    (0, s.jsx)("span", {
                      style: { color: "#00376b" },
                      children: "bplusd.com.ar",
                    }),
                  ],
                }),
                (0, s.jsx)("div", {
                  style: { display: "flex", gap: 6, marginTop: 12 },
                  children: ["Seguir", "Mensaje"].map((e, t) =>
                    (0, s.jsx)(
                      "span",
                      {
                        style: {
                          flex: 1,
                          height: 32,
                          borderRadius: 8,
                          background: t ? "#efefef" : "#0095f6",
                          color: t ? "#000" : "#fff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 14,
                          fontWeight: 600,
                        },
                        children: e,
                      },
                      e,
                    ),
                  ),
                }),
              ],
            }),
            (0, s.jsx)("div", {
              style: {
                display: "flex",
                borderBottom: "1px solid #dbdbdb",
                marginTop: 16,
              },
              children: [0, 1, 2].map((e) =>
                (0, s.jsx)(
                  "span",
                  {
                    style: {
                      flex: 1,
                      height: 44,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderBottom: e ? "none" : "1.5px solid #000",
                    },
                    children: (0, s.jsx)("svg", {
                      width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: e ? "#8e8e8e" : "#000", strokeWidth: 1.6, strokeLinejoin: "round", strokeLinecap: "round",
                      children: (0, s.jsx)("path", {
                        d: ["M3.5 3.5h17v17h-17zM9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17", "M7 3.5h10a3.5 3.5 0 0 1 3.5 3.5v10a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.500 17V7A3.5 3.5 0 0 1 7 3.500zM10 8.700v6.600l5.500-3.300z", "M4 6h4.500L12 3l3.500 3H20v14.500H4zM12 14a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600zM7.500 20.500c.3-2.600 2-4 4.500-4s4.200 1.400 4.500 4"][e],
                      }),
                    }),
                  },
                  e,
                ),
              ),
            }),
            (0, s.jsx)("div", {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 1.5,
              },
              children: [
                "./bd/ig-post.jpg",
                "./bd/ig-met-superficie.jpg",
                "./bd/ig-met-lineup.jpg",
                "./bd/ig-real-1.jpg",
                "./bd/ig-real-2.jpg",
                "./bd/ig-real-3.jpg",
                "./bd/ig-real-4.jpg",
                "./bd/ig-real-5.jpg",
                "./bd/ig-real-6.jpg",
              ].map((e, t) =>
                e
                  ? (0, s.jsx)(
                      "img",
                      {
                        src: e,
                        alt: "",
                        style: {
                          width: "100%",
                          maxWidth: "none",
                          aspectRatio: "4 / 5",
                          objectFit: "cover",
                          display: "block",
                        },
                      },
                      t,
                    )
                  : (0, s.jsx)(
                      "div",
                      {
                        style: {
                          aspectRatio: "4 / 5",
                          background: ["#ececec", "#e3e3e3", "#efefef"][t % 3],
                        },
                      },
                      t,
                    ),
              ),
            }),
          ],
        });
      }
      let BF = () => window.BDF || {},
        FI = (e) => {
          let { r: r, src: sr, style: st } = e;
          if (!r) return null;
          if (r.crop) {
            let [a, tx, d, ty] = r.crop;
            return (0, s.jsx)("div", {
              style: { ...k(r.x, r.y), width: r.w, height: r.h, overflow: "hidden", ...st },
              children: (0, s.jsx)("img", {
                src: sr,
                alt: "",
                style: { position: "absolute", left: (-tx / a) * r.w, top: (-ty / d) * r.h, width: r.w / a, height: r.h / d, maxWidth: "none" },
              }),
            });
          }
          return (0, s.jsx)("img", {
            src: sr,
            alt: "",
            style: { ...k(r.x, r.y), width: r.w, height: r.h, maxWidth: "none", objectFit: "cover", ...st },
          });
        },
        TX = (e) => {
          let { f: f, children: ch, bold: bo, o: op = 1 } = e;
          return (0, s.jsx)("div", {
            style: { ...k(f.x, f.y), opacity: op, ...N(f.fs, f.lh, !!bo, { color: "#f2f2f1", paddingTop: 0 }) },
            children: ch,
          });
        };
      let IMH = {
          "79323a9e": "./bd/bg-home-desk-v2.jpg",
          "61f60e19": "./bd/bg-home-mob-v2.jpg",
          "59fa3fe0": "./bd/bg-int-desk-v5.jpg",
          "108b0e1c": "./bd/bg-home-desk-v3.jpg",
          "359753c7": "./bd/bg-home-mob-v3.jpg",
          "b2ae11ef": "./bd/bg-int-desk-v6.jpg",
          "a9963d57": "./bd/bg-int-mob-v4.jpg",
          "af5530d1": "./bd/bg-int-mob-v3.jpg",
        },
        SCN = (e) => {
          let { k: ky, anim: an } = e,
            S0 = (BF().scenes || {})[ky];
          if (!S0) return null;
          let i = j(14, e.delay || 0),
            n = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / 14),
            to = an ? 1 - m(b(i, 13.1, 13.8)) : 1,
            lu = an ? u(b(i, 0.2, 0.9)) : 1;
          return (0, s.jsx)(w, {
            w: S0.W,
            h: S0.H,
            bg: "#8a8a8a",
            children: S0.layers.map((L, q) => {
              if ("img" === L.type) {
                let am = an ? Math.max(0, Math.min(120, -L.x, L.x + L.w - S0.W)) : 0;
                return (0, s.jsx)(FI, {
                  r: L,
                  src: IMH[L.hash] || "",
                  style: am ? { transform: "translateX(".concat(p(am, -am, n), "px)") } : {},
                }, q);
              }
              if ("grad" === L.type)
                return (0, s.jsx)("div", {
                  style: { ...k(L.x, L.y), width: L.w, height: L.h, background: L.css, opacity: L.op },
                }, q);
              if ("logo" === L.type)
                return (0, s.jsx)(S, {
                  x: L.x,
                  y: L.y,
                  w: L.w,
                  style: an ? { opacity: to * lu, transform: "translateY(".concat((1 - lu) * 8, "px)") } : {},
                }, q);
              if ("text" === L.type) {
                let c0 = L.color || [255, 255, 255, 1],
                  st = {
                    ...k(L.x, L.y),
                    ...N(L.fs, L.lh || 1.2 * L.fs, /Bold/.test(L.style), {
                      paddingTop: 0,
                      letterSpacing: "".concat(L.ls, "px"),
                      color: "rgba(".concat(c0[0], ",", c0[1], ",", c0[2], ",", c0[3], ")"),
                    }),
                    opacity: (L.op ?? 1) * to * ("capsule" === L.name && an ? u(b(i, 0.85, 1.45)) : 1),
                    ...("capsule" === L.name && an ? { transform: "translateY(".concat((1 - u(b(i, 0.85, 1.45))) * 14, "px)") } : {}),
                  };
                "LEFT" !== L.align && ((st.width = L.w), (st.textAlign = "RIGHT" === L.align ? "right" : "center"));
                let ch = L.chars;
                return (0, s.jsx)("div", {
                  style: st,
                  children:
                    an && ("headline" === L.name || "models" === L.name)
                      ? (0, s.jsx)(v, {
                          text: ch,
                          t: i,
                          inn: "headline" === L.name ? { at: 0.55, dur: 0.75, dist: 26, blur: 5 } : { at: 1.15, dur: 0.85, dist: 8, blur: 2 },
                        })
                      : ch,
                }, q);
              }
              return null;
            }),
          });
        };
      let IB = (e) => {
          let { W: W0, H: H0, src: sr, k: ky, dir: dir } = e,
            F = BF()[ky];
          return (0, s.jsxs)(w, {
            w: W0,
            h: H0,
            bg: "#8a8a8a",
            children: [
              (0, s.jsx)(FI, { r: F.img, src: sr }),
              (0, s.jsx)("div", {
                style: {
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(".concat(dir, "deg, rgba(20,20,22,.45) 0%, rgba(20,20,22,.15) 30%, rgba(20,20,22,0) 50%)"),
                },
              }),
              (0, s.jsx)(S, { x: F.logo.x, y: F.logo.y, w: F.logo.w }),
              (0, s.jsx)(TX, { f: F.h, bold: !0, children: "NEW IN" }),
              (0, s.jsx)(TX, { f: F.m, children: "KORSOR \xb7 ODENSE \xb7 KOLDING \xb7 BILLUND \xb7 BLOKHUS" }),
            ],
          });
        };
      let VS = [
          { n: "KOLDING", s: "./bd/v-kolding.mp4", p: "./bd/v-kolding.jpg", z: 2.2, zp: 1.8, o: "28% 46%" },
          { n: "BLOKHUS", s: "./bd/v-blokhus.mp4", p: "./bd/v-blokhus.jpg", z: 1, zp: 1, o: "50% 50%" },
          { n: "BILLUND", s: "./bd/v-billund.mp4", p: "./bd/v-billund.jpg", z: 2.3, zp: 1.9, o: "40% 40%" },
                    { n: "ODENSE", s: "./bd/v-odense.mp4", p: "./bd/v-odense.jpg", z: 2.3, zp: 1.9, o: "66% 44%" },
        ],
        VV = (e) => {
          let vr = (0, n.useRef)(null),
            pt = (0, n.useRef)(0);
          (0, n.useEffect)(() => {
            if (e.once && void 0 !== e.t) {
              let vd = vr.current;
              (vd && e.t < pt.current - 1 && ((vd.currentTime = 0), vd.play && vd.play().catch(() => {})), (pt.current = e.t));
            }
          });
          return (0, s.jsx)("video", {
            ref: vr,
            src: e.s,
            poster: e.p,
            autoPlay: !0,
            muted: !0,
            loop: !e.once,
            playsInline: !0,
            style: {
              position: "absolute",
              left: 0,
              top: 0,
              width: "100%",
              height: "100%",
              maxWidth: "none",
              objectFit: "cover",
              objectPosition: e.pos || "50% 50%",
            },
          });
        },
        DV = (e) => {
          let { W: W0, H: H0, k: ky } = e,
            F = BF()[ky],
            i = j(6.1, e.delay || 0),
            o = 1,
            E = 5.0,
            ie = i < 1.5 ? i + 6.1 : i;
          return (0, s.jsxs)(w, {
            w: W0,
            h: H0,
            bg: "#141414",
            children: [
              ...F.strips.map((st, q) => {
                let vs = VS.find((x) => x.n === st.name) || VS[q],
                  pr = u(b(i, 0.05 + 0.3 * q, 1.0 + 0.3 * q)) * (i < 1.5 ? (ie < E + 1.0 + 0.2 * q ? 1 - m(b(ie, E + 0.1 + 0.2 * q, E + 1.0 + 0.2 * q)) : 1) : 1 - m(b(i, E + 0.1 + 0.2 * q, E + 1.0 + 0.2 * q)));
                return (0, s.jsxs)(
                  "div",
                  {
                    style: {
                      ...k(st.x, 0),
                      width: st.w,
                      height: H0,
                      overflow: "hidden",
                      opacity: o,
                      clipPath: "inset(".concat(((1 - pr) * 100).toFixed(2), "% 0 0 0)"),
                    },
                    children: [
                      (0, s.jsx)("div", {
                        style: { position: "absolute", inset: 0, transform: "scale(".concat(1.08 - 0.08 * pr, ")") },
                        children: (0, s.jsx)("div", {
                          style: { ...k(st.vid.x, st.vid.y), width: st.vid.w, height: st.vid.h },
                          children: (0, s.jsx)(VV, { ...vs, s: vs.s.replace(".mp4", "-hd.mp4"), once: !0, t: i }),
                        }),
                      }),
                      (0, s.jsx)("div", {
                        style: {
                          position: "absolute",
                          left: 0,
                          right: 0,
                          bottom: 0,
                          height: 0.32 * H0,
                          background: "linear-gradient(to top, rgba(0,0,0,.35), rgba(0,0,0,0))",
                        },
                      }),
                      (0, s.jsx)("div", {
                        style: { ...k(st.label.x, st.label.y), ...N(st.label.fs, st.label.lh, !1, { paddingTop: 0 }) },
                        children: (0, s.jsx)(v, {
                          text: st.name,
                          t: i,
                          inn: { at: 0.8 + 0.3 * q, dur: 0.6, dist: 6, blur: 2 },
                          out: { at: E + 0.0 + 0.15 * q, dur: 0.45, dist: 6, blur: 2 },
                        }),
                      }),
                    ],
                  },
                  q,
                );
              }),
              (0, s.jsx)(S, {
                x: F.logo.x,
                y: F.logo.y,
                w: F.logo.w,
                style: {
                  opacity: o * u(b(i, 0.05, 0.77)) * (1 - m(b(i, E + 0.1, E + 0.6))),
                  transform: "translateY(".concat((1 - u(b(i, 0.05, 0.95))) * 6 - m(b(i, E + 0.1, E + 0.7)) * 6, "px)"),
                },
              }),
              (0, s.jsx)("div", {
                style: { ...k(F.ni.x, F.ni.y), opacity: o, ...N(F.ni.fs, F.ni.lh, !0, { paddingTop: 0 }) },
                children: (0, s.jsx)(v, { text: "NEW IN", t: i, inn: { at: 1.9, dur: 0.7, dist: 12, blur: 3 }, out: { at: E + 0.3, dur: 0.5, dist: 12, blur: 3 } }),
              }),
              F.cap &&
                (0, s.jsx)("div", {
                  style: { ...k(F.cap.x, F.cap.y), width: F.cap.w, textAlign: "right", opacity: o, ...N(F.cap.fs, F.cap.lh, !0, { paddingTop: 0 }) },
                  children: (0, s.jsx)(v, { text: "METALLIC COLLECTION", t: i, inn: { at: 2.2, dur: 0.8, dist: 6, blur: 2 }, out: { at: E + 0.45, dur: 0.5, dist: 6, blur: 2 } }),
                }),
            ],
          });
        },
        GC = (e) => {
          let i = j(12, e.delay || 0),
            sl = Math.floor(i / 3),
            pos = sl + f(b(i - 3 * sl, 2.45, 3)),
            seq = [...VS, VS[0]];
          return (0, s.jsxs)(w, {
            w: 1080,
            h: 1350,
            bg: "#222",
            children: [
              (0, s.jsx)("div", {
                style: {
                  ...k(0, 0),
                  width: 1080 * seq.length,
                  height: 1350,
                  transform: "translateX(".concat((-1080 * pos).toFixed(1), "px)"),
                },
                children: seq.map((e, q) => {
                  let C0 = (BF().carousel || [])[q % 4],
                    sx = C0 ? 1080 / C0.fw : 1,
                    sy = C0 ? 1350 / C0.fh : 1;
                  return (0, s.jsxs)(
                    "div",
                    {
                      style: { ...k(1080 * q, 0), width: 1080, height: 1350, overflow: "hidden" },
                      children: [
                        C0
                          ? (0, s.jsx)("div", {
                              style: { ...k(C0.vid.x * sx, C0.vid.y * sy), width: C0.vid.w * sx, height: C0.vid.h * sy },
                              children: (0, s.jsx)(VV, { ...e, s: e.s.replace(".mp4", "-hd.mp4") }),
                            })
                          : (0, s.jsx)(VV, { ...e }),
                        (0, s.jsx)(S, { x: 74, y: 78, w: 538 }),
                        (0, s.jsx)("div", {
                          style: C0
                            ? { ...k(C0.nameBox.x * sx, C0.nameBox.y * sy), ...N(C0.nameBox.fs, C0.nameBox.lh, !1) }
                            : { ...k(0, 601), width: 1080, textAlign: "center", ...N(92.8, 140, !1) },
                          children: e.n,
                        }),
                        (0, s.jsx)("div", {
                          style: { ...k(91, 1250), ...N(27.83, 42, !1) },
                          children: "NEW IN",
                        }),
                      ],
                    },
                    q,
                  );
                }),
              }),
              (0, s.jsx)("div", {
                style: {
                  ...k(0, 1304),
                  width: 1080,
                  display: "flex",
                  justifyContent: "center",
                  gap: 14,
                },
                children: VS.map((e, q) =>
                  (0, s.jsx)(
                    "span",
                    {
                      style: {
                        width: 16,
                        height: 16,
                        borderRadius: 8,
                        background: "#fff",
                        opacity: 0.5 > Math.abs((pos % 4) - q) || (q === 0 && pos > 3.5) ? 1 : 0.45,
                      },
                    },
                    q,
                  ),
                ),
              }),
            ],
          });
        };
      let en = (e) => {
          let { src: t, ratio: i, poster: pv } = e;
          if (/\.mp4$/.test(t))
            return (0, s.jsx)("video", {
              src: t,
              poster: pv,
              autoPlay: !0,
              muted: !0,
              loop: !0,
              playsInline: !0,
              style: {
                display: "block",
                width: "100%",
                maxWidth: "none",
                aspectRatio: i,
                objectFit: "cover",
                boxShadow: "0 0 0 1px rgba(71,71,71,.1)",
              },
            });
          return (0, s.jsx)("img", {
            src: t,
            alt: "",
            style: {
              display: "block",
              width: "100%",
              maxWidth: "none",
              aspectRatio: i,
              boxShadow: "0 0 0 1px rgba(71,71,71,.1)",
            },
          });
        },
        KV = (e) => {
          let { src: t, ratio: i, style: o } = e;
          return (0, s.jsx)(/\.mp4$/.test(t) ? "video" : "img", {
            src: t,
            ...(/\.mp4$/.test(t)
              ? { poster: t.replace(".mp4", ".jpg"), autoPlay: !0, muted: !0, loop: !0, playsInline: !0 }
              : { alt: "" }),
            style: { display: "block", width: "100%", maxWidth: "none", aspectRatio: i, objectFit: "cover", ...o },
          });
        },
        KF = (e) => {
          let { r: t, p: i, children: o, bg: a = "#1a1a1a" } = e;
          return (0, s.jsx)("div", {
            style: {
              width: "100%", height: "100%", borderRadius: t, background: a, padding: i,
              boxShadow: "0 40px 80px -40px rgba(0,0,0,.5), inset 0 0 0 1.5px #3a3a3a",
            },
            children: (0, s.jsx)("div", {
              style: { position: "relative", width: "100%", height: "100%", borderRadius: Math.max(0, t - i), overflow: "hidden", background: "#000" },
              children: o,
            }),
          });
        },
        KS = (e) => {
          let { src: t } = e, w = "rgba(255,255,255,.95)", o = { fill: "none", stroke: "#fff", strokeWidth: 1.7, strokeLinejoin: "round", strokeLinecap: "round" };
          return (0, s.jsx)(KF, {
            r: 62, p: 12,
            children: (0, s.jsxs)(W, {
              w: 375,
              children: [
                (0, s.jsx)("span", { style: { position: "absolute", left: 34, top: 17, color: "#fff", fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2 }, children: "9:41" }),
                (0, s.jsx)("span", { style: { position: "absolute", left: "50%", top: 11, width: 104, height: 30, marginLeft: -52, borderRadius: 15, background: "#000", boxShadow: "0 0 0 1px #161616" } }),
                (0, s.jsxs)("svg", {
                  width: 48, height: 12, viewBox: "0 0 48 12", fill: "#fff", style: { position: "absolute", right: 28, top: 20 },
                  children: [
                    (0, s.jsx)("path", { d: "M0 8h3v3.500H0zM4.700 5.800h3v5.700h-3zM9.400 3.200h3v8.300h-3zM14.100.5h3v11h-3z" }),
                    (0, s.jsx)("rect", { x: 23.500, y: 1, width: 21, height: 10, rx: 3, fill: "none", stroke: "#fff", strokeOpacity: 0.5 }),
                    (0, s.jsx)("rect", { x: 25, y: 2.500, width: 18, height: 7, rx: 1.700 }),
                    (0, s.jsx)("rect", { x: 45.700, y: 4, width: 1.500, height: 4, rx: 0.700, fillOpacity: 0.5 }),
                  ],
                }),
                (0, s.jsxs)("div", {
                  style: { position: "absolute", left: 0, top: 50, width: 375, height: 666.67, borderRadius: 10, overflow: "hidden" },
                  children: [
                    (0, s.jsx)(KV, { src: t, ratio: "1080 / 1920" }),
                    (0, s.jsx)("span", { style: { position: "absolute", left: 10, right: 10, top: 9, height: 2, borderRadius: 2, background: w } }),
                    (0, s.jsxs)("div", {
                      style: { position: "absolute", left: 12, top: 20, display: "flex", alignItems: "center", gap: 8, color: w, fontSize: 13, fontWeight: 700 },
                      children: [
                        (0, s.jsx)("span", { style: { width: 30, height: 30, borderRadius: 15, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }, children: (0, s.jsx)(F, { h: 6.2 }) }),
                        "bplusd.ar",
                        (0, s.jsx)("span", { style: { fontWeight: 400, opacity: 0.7 }, children: "2 h" }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsxs)("div", {
                  style: { position: "absolute", left: 24, right: 26, top: 725, display: "flex", alignItems: "center", gap: 14 },
                  children: [
                    (0, s.jsx)("span", { style: { flex: 1, height: 36, borderRadius: 18, border: "1px solid rgba(255,255,255,.38)", color: "rgba(255,255,255,.85)", display: "flex", alignItems: "center", padding: "0 16px", fontSize: 13 }, children: "Enviar mensaje" }),
                    (0, s.jsx)("svg", { width: 23, height: 23, viewBox: "0 0 24 24", ...o, children: (0, s.jsx)("path", { d: "M12 20.500S3.200 15.600 3.200 9.300A4.700 4.700 0 0 1 12 7a4.700 4.700 0 0 1 8.800 2.300c0 6.300-8.800 11.200-8.800 11.200z" }) }),
                    (0, s.jsx)("svg", { width: 23, height: 23, viewBox: "0 0 24 24", ...o, children: (0, s.jsx)("path", { d: "M21 3.500 2.800 9.300l7.700 4.200L14.700 21zM10.500 13.500 21 3.500" }) }),
                  ],
                }),
              ],
            }),
          });
        },
        KM = (e) => {
          let { w: t, vh: i, m: o = 0 } = e, a = (0, n.useRef)(null);
          return (0, s.jsx)("div", {
            ref: a, className: "k-scroll", tabIndex: 0, role: "region", "aria-label": "Mail KORSOR, se puede recorrer",
            onClick: (e) => e.stopPropagation(),
            onPointerDown: (e) => {
              if ("mouse" !== e.pointerType) return;
              e.preventDefault(); a.current.focus({ preventScroll: !0 });
              let r = e.currentTarget, l = r.getBoundingClientRect().height / r.offsetHeight || 1, d = e.clientY, c = r.scrollTop;
              r.classList.add("k-drag");
              let h = (e) => { r.scrollTop = c - (e.clientY - d) / l; }, p = () => { r.classList.remove("k-drag"); window.removeEventListener("pointermove", h); window.removeEventListener("pointerup", p); };
              window.addEventListener("pointermove", h); window.addEventListener("pointerup", p);
            },
            style: { height: i, background: o ? "#ffffff" : "#fff" },
            children: (0, s.jsxs)("div", {
              style: { position: "relative", width: t, height: (t * 4184) / 1200, margin: "0 auto" },
              children: [
                (0, s.jsx)("img", { src: "./bd/mail.jpg", alt: "Mail KORSOR", draggable: !1, style: { display: "block", width: "100%", height: "100%", maxWidth: "none" } }),
                (0, s.jsx)("img", { src: "./bd/mail-tira.gif", alt: "", draggable: !1, style: { position: "absolute", top: 0, left: 0, width: "100%", height: (84 * t) / 1200, maxWidth: "none" } }),
              ],
            }),
          });
        },
        KW = () =>
          (0, s.jsx)(X, { bare: !0, url: "B+D Sunglasses \xb7 NEW IN: KORSOR", children: (0, s.jsx)(KM, { w: 500, vh: 645, m: 1 }) }),
        el = {
          "k-story-e": () => (0, s.jsx)(KS, { src: "./bd/story-estatica.jpg" }),
          "k-story-m": () => (0, s.jsx)(KS, { src: "./bd/story.mp4" }),
          "k-tv": () => (0, s.jsx)(KF, { r: 10, p: 12, bg: "#141414", children: (0, s.jsx)(KV, { src: "./bd/tv.mp4", ratio: "1080 / 1920" }) }),
          "k-tablet": () => (0, s.jsx)(KF, { r: 40, p: 24, children: (0, s.jsx)(KV, { src: "./bd/tablet.mp4", ratio: "800 / 1302" }) }),
          "k-feed": () =>
            (0, s.jsx)("div", {
              style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "repeat(3, 1fr)", gap: 4, width: "100%", height: "100%" },
              children: ["post.mp4", "ig-met-superficie.jpg", "ig-met-lineup.mp4", "ig-real-1.jpg", "ig-real-2.jpg", "ig-real-3.jpg", "ig-real-4.jpg", "ig-real-5.jpg", "ig-real-6.jpg"].map((e) =>
                (0, s.jsx)(KV, { src: "./bd/" + e, ratio: "auto", style: { height: "100%", minHeight: 0 } }, e),
              ),
            }),
          "k-post-m": () => (0, s.jsx)(KV, { src: "./bd/post.mp4", ratio: "1080 / 1350" }),
          "k-mail-browser": () =>
            (0, s.jsx)(KW, {}),
          "k-mail-phone": () => (0, s.jsx)(Y, { store: !1, children: (0, s.jsx)(KM, { w: 375, vh: 748 }) }),
          film: () =>
            (0, s.jsx)("video", {
              src: "./bd/editorial-motion.mp4",
              poster: "./bd/editorial-poster.jpg",
              autoPlay: !0,
              muted: !0,
              loop: !0,
              playsInline: !0,
              style: {
                display: "block",
                width: "100%",
                height: "100%",
                maxWidth: "none",
                objectFit: "cover",
              },
            }),
          "home-browser": (e) => {
            let { delay: t } = e;
            return (0, s.jsxs)(X, {
              children: [(0, s.jsx)(KV, { src: "./bd/home-desk.jpg", ratio: "1920 / 740" }), (0, s.jsx)(Q, {})],
            });
          },
          "home-phone": (e) => {
            let { delay: t } = e;
            return (0, s.jsxs)(Y, {
              children: [(0, s.jsx)(KV, { src: "./bd/home-mob.jpg", ratio: "720 / 1080" }), (0, s.jsx)(ee, {})],
            });
          },
          "dest-browser": () =>
            (0, s.jsx)(X, {
              children: (0, s.jsx)($, { src: "./bd/dest-desk.jpg" }),
            }),
          "dest-phone": () =>
            (0, s.jsx)(Y, {
              children: (0, s.jsx)(et, { src: "./bd/dest-mob.jpg" }),
            }),
          "int-browser": () =>
            (0, s.jsxs)(X, {
              path: "/sol/",
              active: "Sol",
              children: [
                (0, s.jsx)(KV, { src: "./bd/int-desk.jpg", ratio: "2000 / 472" }),
                (0, s.jsx)(Z, {}),
              ],
            }),
          "int-phone": () =>
            (0, s.jsxs)(Y, {
              children: [
                (0, s.jsx)(KV, { src: "./bd/int-mob.jpg", ratio: "920 / 504" }),
                (0, s.jsx)(ei, {}),
              ],
            }),
          instagram: () => (0, s.jsx)(es, {}),
          "post-anim": (e) => {
            let { delay: t } = e;
            return (0, s.jsx)("div", {
              style: { boxShadow: "0 0 0 1px rgba(71,71,71,.1)" },
              children: (0, s.jsx)(O, { delay: t }),
            });
          },
          "post-kolding": () =>
            (0, s.jsx)("div", {
              style: { boxShadow: "0 0 0 1px rgba(71,71,71,.1)" },
              children: (0, s.jsx)(GC, {}),
            }),
          "post-lineup": () =>
            (0, s.jsx)(en, {
              src: "./bd/lineup-motion.mp4",
              poster: "./bd/lineup.jpg",
              ratio: "1080 / 1350",
            }),
        },
        ea = (e, t, i) => Math.max(t, Math.min(i, e)),
        er = "#000000",
        eo = "#FF221C",
        ed = function (e, t, i, s, n) {
          var l, a, r, o, d, c, h;
          let p =
            arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
          return {
            k: "t",
            x: e,
            y: t,
            w: i,
            wrap: null !== (l = p.wrap) && void 0 !== l && l,
            s,
            f: null !== (a = p.f) && void 0 !== a ? a : "R",
            c: null !== (r = p.c) && void 0 !== r ? r : er,
            o: (null !== (r = p.c) && void 0 !== r ? r : er) === er ? 1 : null !== (o = p.o) && void 0 !== o ? o : 1,
            ls: null !== (d = p.ls) && void 0 !== d ? d : -3,
            lh: null !== (c = p.lh) && void 0 !== c ? c : 0,
            al: null !== (h = p.al) && void 0 !== h ? h : "L",
            segs: "string" == typeof n ? [[n]] : n,
            folio: p.folio,
          };
        },
        ec = function (e, t, i, s, n) {
          let l =
              arguments.length > 5 && void 0 !== arguments[5]
                ? arguments[5]
                : 1,
            a =
              arguments.length > 6 && void 0 !== arguments[6]
                ? arguments[6]
                : 0;
          return { k: "r", x: e, y: t, w: i, h: s, c: n, o: l, r: a };
        },
        eh = function (e, t) {
          let i =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eo;
          return [
            ec(50, 56, 16, 16, i, 1, 8),
            ed(82, 50, 0, 28, e, { f: "M", c: t }),
          ];
        },
        ep = function (e, t, i, s) {
          let n =
              arguments.length > 4 && void 0 !== arguments[4]
                ? arguments[4]
                : er,
            l =
              arguments.length > 5 && void 0 !== arguments[5]
                ? arguments[5]
                : 0.82;
          return ed(e, t, i, 168, s, { f: "M", c: n, lh: 100 * l, wrap: !0 });
        },
        ex = (e, t, i) =>
          ed(t, 52, 0, 24, "".concat(String(e).padStart(2, "0"), " / 08"), {
            c: i,
            folio: !0,
          }),
        eu = (e, t, i, s, n) => ({ k: "c", comp: e, x: t, y: i, w: s, h: n }),
        eg = [50, 663.3, 1276.7],
        ef = "#e9e9e9",
        em = { f: "F", c: "#e5e5e5", ls: -3 },
        ey = {
          bg: "#101010",
          els: [
            ed(50, 39, 0, 29.762, "9 DIC 2026", em),
            ed(0, 39, 1920, 29.762, "B+D SUNGLASSES", { ...em, al: "C" }),
            ed(1735, 40, 0, 29.762, "NEW IN-01", em),
            ed(50, 1e3, 0, 29.762, "BUENOS AIRES", em),
            ed(1722, 1001, 0, 29.762, "ARGENTINA", em),
          ],
        };
      ([
        ...eh("02 — Intro", er, er),
        ep(37, 133, 1792, "Vuelve el metal"),
        ed(
          37,
          444,
          1640,
          77.221,
          "Siete modelos de sol nuevos, cinco con armaz\xf3n met\xe1lico o mixto. Hac\xeda tiempo que B+D no tra\xeda met\xe1licos.",
          { f: "M", lh: 94, wrap: !0 },
        ),
        ec(50, 874, 900, 2, er),
        ec(1123.3, 874, 746.7, 2, er),
        ed(
          50,
          904,
          934,
          34,
          "Formas que el p\xfablico ya conoce —aviador, caravan, envolventes— y lentes polarizadas y espejadas, una novedad en la marca.",
          { lh: 135, wrap: !0 },
        ),
        ed(
          1123.3,
          904,
          746.7,
          34,
          [
            [
              "La comunicaci\xf3n da a conocer los modelos nuevos y lo que aporta cada uno de sus ",
            ],
            ["tres universos", eo],
            ["."],
          ],
          { f: "M", lh: 135, wrap: !0 },
        ),
        ex(2, 1798, er),
      ],
        [
          ...eh("03 — Colecci\xf3n", er),
          ep(50, 133, 1792, "Tres universos"),
          ec(50, 464, 593.3, 2, er),
          ec(663.3, 464, 593.3, 2, er),
          ec(1276.7, 464, 593.3, 2, er),
          ...[
            {
              n: "01",
              h: "Ultralivianos y flex",
              b: "KORSOR",
              bw: 593.3,
              ny: 496,
              hy: 564,
              by: 674,
            },
            {
              n: "02",
              h: "100% met\xe1licos",
              b: "ODENSE \xb7 KOLDING \xb7 HERNING \xb7 AARS",
              bw: 593.3,
              ny: 496,
              hy: 564,
              by: 674,
            },
            {
              n: "03",
              h: "Combinados",
              b: "BILLUND \xb7 BLOKHUS",
              bw: 593.3,
              ny: 496,
              hy: 564,
              by: 674,
            },
          ].flatMap((e, t) => {
            var i;
            return [
              ed(eg[t], e.ny, 0, 32, e.n, { f: "M", o: 0.202, lh: 115 }),
              ed(eg[t], e.hy, 593.3, 72, e.h, { f: "M", lh: 115, wrap: !0 }),
              ed(
                null !== (i = e.bx) && void 0 !== i ? i : eg[t],
                e.by,
                e.bw,
                34,
                e.b,
                { lh: 130, wrap: !0 },
              ),
            ];
          }),
          ec(50, 906, 1820, 2, er),
          ed(
            50,
            954,
            1820,
            38,
            "Las piezas de esta etapa muestran cinco de los siete modelos. HERNING y AARS pueden sumarse en grilla y stories.",
            { lh: 115, wrap: !0 },
          ),
          ex(3, 1798, er),
        ],
        [
          ...eh("04 — Entregables", er),
          ep(50, 133, 1792, "Las piezas"),
          ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((e) =>
            ec(
              50,
              320 + 85 * e,
              1820,
              0 === e || 8 === e ? 2 : 1,
              er,
              0 === e || 8 === e ? 1 : 0.3,
            ),
          ),
          ...[
            [
              "Banner Home",
              "Carrusel principal. Desktop 1920 \xd7 740 (estático) \xb7 mobile 720 \xd7 1080 (estático).",
              !0,
            ],
            [
              "Banner destacado",
              "Home. Desktop 1920 \xd7 630 \xb7 mobile 920 \xd7 504.",
              !0,
            ],
            [
              "Banner interior Sunglasses",
              "P\xe1gina de Sol. Desktop 2000 \xd7 472 \xb7 mobile 920 \xd7 504 (a confirmar).",
              !0,
            ],
            ["Grilla", "Posteos 4:5 y editorial en movimiento.", !0],
            ["Stories", "Adaptaci\xf3n 9:16 de la grilla.", !1],
            ["Mail", "Pieza para la base.", !1],
            [
              "Offline \xb7 TVs y tablet / TVs Cabildo",
              "Pantallas en los locales.",
              !1,
            ],
            [
              "Offline \xb7 Cenefas",
              "Propuesta: vinilo escobado plateado y danglers.",
              !1,
            ],
          ].flatMap((e, t) => {
            let [i, s, n] = e,
              l = 320 + 85 * t;
            return [
              ed(50, l + 24, 0, 40, i, { f: "M", lh: 100 }),
              ed(700, l + 30, 820, 26, s, { o: 0.75, lh: 120, wrap: !0 }),
              ...(n
                ? [
                    ec(1560, l + 36, 14, 14, eo, 1, 3),
                    ed(1588, l + 32, 0, 24, "En esta presentaci\xf3n", {
                      f: "M",
                    }),
                  ]
                : [ed(1560, l + 32, 0, 24, "Pr\xf3xima etapa", { o: 0.45 })]),
            ];
          }),
          ex(4, 1798, er),
        ],
        (e) =>
          e.y >= 330 && e.y < 1e3
            ? 0.6 * ea(Math.floor((e.y - 320) / 85), 0, 7)
            : null);
      let eb = {
          bg: ef,
          els: [
            ...eh("Grilla / Editorial", er),
            ep(50, 133, 960, "Editorial en movimiento"),
            ed(50, 960, 920, 26, "4:5 \xb7 1080 \xd7 1350 \xb7 10 s en loop", {
              o: 0.7,
            }),
            eu("film", 1080.5555555555557, 40, 789.4444444444445, 980),
            ex(2, 900, er),
          ],
        },
        ej = (e, t, i, s, n, l, a, o) => ({
          bg: ef,
          els: [
            ...eh(t, er),
            ep(50, 133, 1400, i),
            ...(s
              ? [ed(50, 300, 1400, 30, s, { o: 0.75, lh: 120, wrap: !0 })]
              : []),
            eu("".concat(n, "-browser"), ...(o || [50, 370, 1340, 640])),
            eu("".concat(n, "-phone"), 1530, 310, 340, 700),
            ed(50, 1028, 0, 24, l, { o: 0.7 }),
            ed(1530, 1028, 0, 24, a, { o: 0.7 }),
            ex(e, 1798, er),
          ],
          seq: (e) => ("c" === e.k ? (e.x < 1500 ? 0 : 1) : null),
        }),
        ev = ej(
          3,
          "Web / Home",
          "Banner Home",
          "",
          "home",
          "Desktop \xb7 1920 \xd7 740 \xb7 estático",
          "Mobile \xb7 720 \xd7 1080 \xb7 estático",
        ),
        ew = ej(
          4,
          "Web / Home",
          "Banner destacado",
          "",
          "dest",
          "Desktop \xb7 1920 \xd7 630",
          "Mobile \xb7 920 \xd7 504",
          [50, 280, 1160, 730],
        ),
        ek = ej(
          5,
          "Web / Sunglasses",
          "Banner interior",
          "",
          "int",
          "Desktop \xb7 2000 \xd7 472",
          "Mobile \xb7 920 \xd7 504 \xb7 a confirmar",
        ),
        eN = {
          bg: ef,
          els: [
            ...eh("Redes / Grilla", er),
            ep(50, 133, 1e3, "Grilla"),
            eu("instagram", 50, 300, 340, 700),
            eu("post-anim", 450, 425, 460, 575),
            eu("post-kolding", 930, 429, 460, 571),
            eu("post-lineup", 1410, 429, 460, 571),
            ed(50, 1028, 0, 24, "Perfil \xb7 grilla 4:5", { o: 0.7 }),
            ed(450, 1028, 0, 24, "Galer\xeda \xb7 2 im\xe1genes", { o: 0.7 }),
            ed(930, 1028, 0, 24, "Carrusel \xb7 4 modelos en video", { o: 0.7 }),
            ed(1410, 1028, 0, 24, "Lineup \xb7 motion 1080 \xd7 1350", { o: 0.7 }),
            ex(2, 1798, er),
          ],
          seq: (e) =>
            e.y >= 290 ? ea(Math.floor((e.x - 40) / 470), 0, 3) : null,
        },
        eS = [50, 510, 970, 1430];
      ([
        ...eh("10 — Pr\xf3xima etapa", er),
        ep(50, 133, 1792, "Lo que sigue"),
        ...[
          [
            "Stories",
            "La grilla y el editorial en movimiento, adaptados a 9:16.",
          ],
          ["Mail", "El banner Home como cabecera y un acceso a cada modelo."],
          [
            "Pantallas",
            "El editorial en movimiento para TVs y tablet, y TVs Cabildo.",
          ],
          [
            "Cenefas",
            "Propuesta de Carolina: vinilo escobado plateado y danglers del mismo vinilo para destacar las escaleritas.",
          ],
        ].flatMap((e, t) => {
          let [i, s] = e;
          return [
            ec(eS[t], 464, 440, 2, er),
            ed(eS[t], 496, 0, 32, "0".concat(t + 1), {
              f: "M",
              o: 0.202,
              lh: 115,
            }),
            ed(eS[t], 564, 440, 64, i, { f: "M", lh: 115, wrap: !0 }),
            ed(eS[t], 664, 420, 32, s, { lh: 130, wrap: !0 }),
          ];
        }),
        ec(50, 906, 1820, 2, er),
        ed(
          50,
          954,
          1820,
          38,
          "Las piezas que siguen usan la misma base: foto de colecci\xf3n, NEW IN y los nombres de los modelos.",
          { lh: 115, wrap: !0 },
        ),
        ex(10, 1798, er),
      ],
        (e) =>
          e.y >= 900
            ? 4
            : e.y >= 440
              ? ea(Math.floor((e.x - 40) / 460), 0, 3)
              : null);
      let eE = { f: "F", c: "#000000", ls: -3 },
        kc = (e, t, i) => ed(e, t, 0, 24, i, { o: 0.7 }),
        eM = {
          "01-portada": {
            bg: "#101010",
            els: [
              ed(50, 39, 0, 29.762, "23 DIC 2026", em),
              ed(0, 39, 1920, 29.762, "B+D SUNGLASSES", { ...em, al: "C" }),
              ed(1729, 40, 0, 29.762, "KORSOR-01", em),
              ed(50, 1e3, 0, 29.762, "BUENOS AIRES", em),
              ed(1722, 1001, 0, 29.762, "ARGENTINA", em),
            ],
          },
          "02-grilla": {
            bg: ef,
            els: [
              ...eh("Redes / Grilla", er),
              ep(50, 133, 640, "Grilla"),
              eu("instagram", 702, 136, 420, 864),
              eu("k-post-m", 1182, 136, 688, 860),
              kc(702, 1028, "Perfil \xb7 grilla 4:5"),
              kc(1182, 1028, "Posteo \xb7 motion 1080 \xd7 1350"),
              ex(2, 1798, er),
            ],
            seq: (e) => ("c" === e.k ? (e.x < 1100 ? 0 : 1) : null),
          },
          "04-stories": {
            bg: ef,
            els: [
              ...eh("Redes / Stories", er),
              ep(50, 133, 900, "Stories"),
              eu("k-story-e", 930, 136, 430, 864),
              eu("k-story-m", 1440, 136, 430, 864),
              kc(930, 1028, "Est\xe1tica \xb7 1080 \xd7 1920"),
              kc(1440, 1028, "Motion \xb7 1080 \xd7 1920"),
              ex(3, 1798, er),
            ],
            seq: (e) => ("c" === e.k ? (e.x < 1400 ? 0 : 1) : null),
          },
          "05-home": ej(4, "Web / Home", "Banner Home", "", "home", "Desktop \xb7 1920 \xd7 740 \xb7 est\xe1tico", "Mobile \xb7 720 \xd7 1080 \xb7 est\xe1tico"),
          "06-interior": ej(5, "Web / Sunglasses", "Banner interior", "", "int", "Desktop \xb7 2000 \xd7 472", "Mobile \xb7 920 \xd7 504"),
          "07-pantallas": {
            bg: ef,
            els: [
              ...eh("Locales / Pantallas", er),
              ep(50, 133, 760, "TV y tablet"),
              eu("k-tv", 769, 136, 494, 860),
              eu("k-tablet", 1323, 136, 547, 860),
              kc(769, 1028, "TV \xb7 1080 \xd7 1920 \xb7 motion"),
              kc(1323, 1028, "Tablet \xb7 800 \xd7 1302 \xb7 motion"),
              ex(6, 1798, er),
            ],
            seq: (e) => ("c" === e.k ? (e.x < 1300 ? 0 : 1) : null),
          },
          "08-mail": ej(7, "Mail / Newsletter", "Mail", "", "k-mail", "Desktop \xb7 1200 px \xb7 scroll para recorrerlo", "Mobile \xb7 scroll"),
          "09-cierre": {
            bg: "#ffffff",
            els: [
              ed(50, 40, 0, 29.762, "COSTA RICA 5867", eE),
              ed(860, 40, 0, 29.762, "PALERMO, CABA", eE),
              ed(1724, 40, 0, 29.762, "ARGENTINA", eE),
              ed(44, 593.1, 1841, 457.78, "WOHL.CO", { f: "F", c: "#000000", ls: -3, al: "C" }),
            ],
          },
        };
      var eI = {};
      let eL = [0.22, 1, 0.36, 1],
        eC = (e, t) => {
          let i = parseInt(e.replace("#", ""), 16);
          return t >= 1
            ? e
            : "rgba("
                .concat((i >> 16) & 255, ",")
                .concat((i >> 8) & 255, ",")
                .concat(255 & i, ",")
                .concat(t, ")");
        },
        eO = {
          R: {
            family:
              '"Helvetica Neue LT Pro", "Helvetica Neue", Helvetica, Arial, sans-serif',
            weight: 400,
            lh: 1,
            shift: 0.155,
          },
          M: {
            family:
              '"Helvetica Neue LT Pro", "Helvetica Neue", Helvetica, Arial, sans-serif',
            weight: 500,
            lh: 1,
            shift: 0.155,
          },
          F: {
            family: '"Founders Grotesk", "Helvetica Neue", Arial, sans-serif',
            weight: 400,
            lh: 1.176,
            shift: 0,
          },
        },
        eR = (e) =>
          ("t" === e.k || "i" === e.k) && e.folio
            ? 1.1
            : "i" === e.k || "v" === e.k || "c" === e.k
              ? 0.55 + (e.y / 1080) * 0.25 + (e.x / 1920) * 0.55
              : 0.12 + (e.y / 1080) * 0.7 + (e.x / 1920) * 0.12,
        eB = "0 0 0 1px rgba(71,71,71,0.1)",
        eW = (e) =>
          "t" === e.k
            ? e.s >= 100
              ? "title"
              : "text"
            : "i" === e.k || "c" === e.k
              ? "img"
              : "v" === e.k
                ? "vec"
                : e.h <= 2 && e.w >= 100
                  ? "line"
                  : e.w * e.h > 15e4
                    ? "panel"
                    : "dot",
        eF = {
          title: {
            hidden: { opacity: 0, y: 36, clipPath: "inset(100% -2% 0% -2%)" },
            show: (e) => ({
              opacity: 1,
              y: 0,
              clipPath: "inset(-12% -2% -22% -2%)",
              transition: { duration: 0.68, ease: eL, delay: e },
            }),
          },
          text: {
            hidden: { opacity: 0 },
            show: (e) => ({
              opacity: 1,
              transition: { duration: 0.55, ease: eL, delay: e },
            }),
          },
          line: {
            hidden: { scaleX: 0 },
            show: (e) => ({
              scaleX: 1,
              transition: { duration: 0.78, ease: eL, delay: e },
            }),
          },
          dot: {
            hidden: { opacity: 0, scale: 0.55 },
            show: (e) => ({
              opacity: 1,
              scale: 1,
              transition: { duration: 0.45, ease: eL, delay: e },
            }),
          },
          panel: {
            hidden: { opacity: 0, clipPath: "inset(0% 0% 0% 100%)" },
            show: (e) => ({
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              transition: { duration: 0.72, ease: eL, delay: 0.6 * e },
            }),
          },
          vec: {
            hidden: { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
            show: (e) => ({
              opacity: 1,
              clipPath: "inset(-3px -3px -3px -3px)",
              transition: { duration: 0.72, ease: eL, delay: e },
            }),
          },
          img: {
            hidden: { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
            show: (e) => ({
              opacity: 1,
              clipPath: "inset(-20% -20% -20% -20%)",
              transition: { duration: 0.68, ease: eL, delay: e },
            }),
          },
        };
      function eA(e) {
        let { e: t, split: i, d0: n } = e,
          l = eO[t.f],
          a = t.segs.reduce((e, t) => {
            let [s] = t;
            return (
              e +
              ("char" === i
                ? s.replace(/\s/g, "").length
                : s.split(/\s+/).filter(Boolean).length)
            );
          }, 0),
          r = "char" === i && a <= 24 && t.s < 100,
          o = i
            ? r
              ? 0.035
              : Math.min(t.s >= 100 ? 0.01 : 0.006, 0.45 / Math.max(a, 1))
            : 0,
          d = { i: 0 };
        return (0, s.jsx)("div", {
          style: {
            width: t.wrap ? t.w : void 0,
            fontFamily: l.family,
            fontWeight: l.weight,
            fontSize: t.s,
            lineHeight: t.lh ? t.lh / 100 : l.lh,
            letterSpacing: "".concat(t.ls / 100, "em"),
            textAlign: "C" === t.al ? "center" : "left",
            whiteSpace: t.wrap ? "pre-wrap" : "pre",
            color: eC(t.c, t.o),
            fontKerning: "normal",
          },
          children: t.segs.map((e, l) => {
            var a;
            let [c, h] = e,
              p = i
                ? ((a = t.s < 40 && !r),
                  ("char" === i ? Array.from(c) : c.split(/(\s+)/)).map(
                    (e, t) => {
                      if ("" === e || /^\s+$/.test(e)) return e;
                      let i = n + d.i++ * o;
                      return (0, s.jsx)(
                        "span",
                        {
                          className: a ? "ch ch-o" : "ch",
                          style: { "--d": "".concat(i.toFixed(3), "s") },
                          children: e,
                        },
                        t,
                      );
                    },
                  ))
                : c;
            return h
              ? (0, s.jsx)(
                  "span",
                  { style: { color: eC(h, t.o) }, children: p },
                  l,
                )
              : (0, s.jsx)("span", { children: p }, l);
          }),
        });
      }
      function eD(e) {
        let { e: t, still: i, i: n, slideKey: a, d: r } = e,
          o = eW(t),
          d = {
            variants: eF[o],
            custom: r,
            initial: i ? "show" : "hidden",
            animate: "show",
          };
        if ("t" === t.k) {
          var c, h;
          let e = {
            position: "absolute",
            left: t.x,
            top:
              t.y +
              eO[t.f].shift * t.s +
              (null !==
                (h = null === (c = eI[a]) || void 0 === c ? void 0 : c[n]) &&
              void 0 !== h
                ? h
                : 0),
          };
          "C" === t.al &&
            ((e.width = t.w), (e.left = t.x + ((t.ls / 100) * t.s) / 2));
          let o = i || t.folio ? null : "char";
          return o
            ? (0, s.jsx)("div", {
                "data-i": n,
                style: e,
                children: (0, s.jsx)(eA, { e: t, split: o, d0: r }),
              })
            : (0, s.jsx)(l.E.div, {
                ...d,
                "data-i": n,
                style: e,
                children: (0, s.jsx)(eA, { e: t, split: null, d0: 0 }),
              });
        }
        if ("r" === t.k)
          return (0, s.jsx)(l.E.div, {
            ...d,
            style: {
              position: "absolute",
              left: t.x,
              top: t.y,
              width: t.w,
              height: t.h,
              background: eC(t.c, t.o),
              borderRadius: t.r || void 0,
              boxShadow:
                "#fefefe" === t.c.toLowerCase() && t.w >= 200 && t.h >= 200
                  ? eB
                  : void 0,
              transformOrigin: "line" === o ? "0 50%" : "50% 50%",
            },
          });
        if ("c" === t.k) {
          let e = el[t.comp];
          return (0, s.jsx)(l.E.div, {
            ...d,
            style: {
              position: "absolute",
              left: t.x,
              top: t.y,
              width: t.w,
              height: t.h,
            },
            children: e && (0, s.jsx)(e, { delay: i ? 0 : r + 0.5 }),
          });
        }
        return "v" === t.k
          ? (0, s.jsx)(l.E.img, {
              ...d,
              src: t.src,
              alt: "",
              draggable: !1,
              style: {
                position: "absolute",
                left: t.x,
                top: t.y,
                width: t.w,
                height: t.h,
              },
            })
          : (0, s.jsx)(l.E.div, {
              ...d,
              style: {
                position: "absolute",
                left: t.x,
                top: t.y,
                width: t.w,
                height: t.h,
                overflow: "hidden",
                boxShadow: /^(07|12)-/.test(a) ? void 0 : eB,
              },
              children: (0, s.jsx)(l.E.img, {
                src: t.src,
                alt: "",
                draggable: !1,
                width: t.w,
                height: t.h,
                initial: !i && { scale: 1.07 },
                animate: { scale: 1 },
                transition: { duration: 0.98, ease: eL, delay: r },
                style: { display: "block", width: "100%", height: "100%" },
              }),
            });
      }
      function eH(e) {
        let { slideKey: t } = e,
          i = eM[t],
          l = (0, d.J)(),
          a = (0, n.useMemo)(() => {
            if (!i) return [];
            let e = (e) => ("t" === e.k || "i" === e.k) && !!e.folio,
              t = i.els.map((t) => (i.seq && !e(t) ? i.seq(t) : null)),
              s = new Map();
            return (
              i.els.forEach((e, i) => {
                var n;
                let l = t[i];
                null !== l &&
                  s.set(
                    l,
                    Math.min(
                      null !== (n = s.get(l)) && void 0 !== n ? n : 1 / 0,
                      e.y,
                    ),
                  );
              }),
              i.els.map((e, i) => {
                var n;
                let l = t[i];
                return null === l
                  ? 0.55 * eR(e)
                  : (0.9 +
                      0.4 * l +
                      ((e.y -
                        (null !== (n = s.get(l)) && void 0 !== n ? n : e.y)) /
                        1080) *
                        0.5) *
                      0.55;
              })
            );
          }, [i]);
        return i
          ? (0, s.jsx)("div", {
              style: {
                position: "absolute",
                inset: 0,
                background: i.bg,
                overflow: "hidden",
              },
              children: i.els.map((e, i) =>
                (0, s.jsx)(
                  eD,
                  { e: e, i: i, slideKey: t, d: a[i], still: !!l },
                  i,
                ),
              ),
            })
          : null;
      }
      function ez(e) {
        let { slide: t } = e,
          i = (0, n.useRef)(null),
          [l, a] = (0, n.useState)(0),
          [r, o] = (0, n.useState)(!1);
        return (
          (0, n.useLayoutEffect)(() => {
            let e = i.current;
            if (!e) return;
            let t = () => a(e.clientWidth / 1920);
            t();
            let s = new ResizeObserver(t);
            return (s.observe(e), () => s.disconnect());
          }, []),
          (0, n.useEffect)(() => {
            let e = !0,
              t = [
                '400 20px "Founders Grotesk"',
                '400 20px "Helvetica Neue LT Pro"',
                '500 20px "Helvetica Neue LT Pro"',
                '700 20px "Helvetica Neue LT Pro"',
              ].map((e) => document.fonts.load(e).catch(() => [])),
              i = new Promise((e) => setTimeout(e, 2500));
            return (
              Promise.race([Promise.all(t), i]).then(() => e && o(!0)),
              () => {
                e = !1;
              }
            );
          }, []),
          (0, s.jsx)("div", {
            className: "flex h-full w-full items-center justify-center",
            children: (0, s.jsx)("div", {
              ref: i,
              className:
                "relative aspect-video w-[min(100vw,calc((100dvh-var(--hud-h))*16/9))] overflow-hidden",
              "data-slide": t.key,
              children:
                r &&
                l > 0 &&
                (0, s.jsx)("div", {
                  style: {
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: 1920,
                    height: 1080,
                    transform: "scale(".concat(l, ")"),
                    transformOrigin: "0 0",
                  },
                  children: (0, s.jsx)(eH, { slideKey: t.key }),
                }),
            }),
          })
        );
      }
      let eP = [0.22, 1, 0.36, 1];
      function eT(e) {
        let { current: t, onPick: i, onClose: n } = e;
        return (0, s.jsx)(l.E.div, {
          className:
            "fixed inset-0 z-40 overflow-y-auto bg-ink/95 backdrop-blur-md",
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.4, ease: eP },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "Vista general",
          children: (0, s.jsxs)("div", {
            className: "mx-auto max-w-[1500px] px-6 pb-16 pt-20 sm:px-10",
            children: [
              (0, s.jsxs)("div", {
                className:
                  "mb-8 flex items-baseline justify-between text-[15px] tracking-[0.01em] text-mist/60",
                children: [
                  (0, s.jsxs)("span", {
                    children: [
                      "Vista general \xb7 ",
                      r.length,
                      " diapositivas",
                    ],
                  }),
                  (0, s.jsx)("span", {
                    className: "flex items-center gap-5",
                    children: (0, s.jsx)("button", {
                      type: "button",
                      onClick: n,
                      className: "transition-colors hover:text-mist",
                      children: "Cerrar \xb7 Esc",
                    }),
                  }),
                ],
              }),
              (0, s.jsx)("div", {
                className:
                  "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4",
                children: r.map((e, n) =>
                  (0, s.jsxs)(
                    l.E.button,
                    {
                      type: "button",
                      onClick: () => i(n),
                      className: "group text-left",
                      initial: { opacity: 0, y: 14 },
                      animate: { opacity: 1, y: 0 },
                      transition: {
                        duration: 0.7,
                        ease: eP,
                        delay: Math.min(0.025 * n, 0.4),
                      },
                      children: [
                        (0, s.jsx)("div", {
                          className:
                            "relative aspect-video overflow-hidden ring-1 transition-all duration-500 ease-soft group-hover:-translate-y-1 ".concat(
                              n === t
                                ? "ring-mist"
                                : "ring-white/10 group-hover:ring-white/40",
                            ),
                          children: (0, s.jsx)("img", {
                            src: "./slides/render/".concat(e.key, ".jpg"),
                            alt: e.title,
                            loading: "lazy",
                            decoding: "async",
                            className: "h-full w-full object-cover",
                          }),
                        }),
                        (0, s.jsx)("p", {
                          className:
                            "mt-2 text-[14px] tracking-[0.01em] text-mist/50",
                          children: o(e.num),
                        }),
                        (0, s.jsx)("p", {
                          className:
                            "mt-0.5 line-clamp-2 text-xs leading-snug text-mist/80",
                          children: e.title,
                        }),
                      ],
                    },
                    e.key,
                  ),
                ),
              }),
            ],
          }),
        });
      }
      let eK = r.length,
        eG = [
          { label: "Redes", from: 1, to: 2 },
          { label: "Web", from: 3, to: 4 },
          { label: "Locales", from: 5, to: 5 },
          { label: "Mail", from: 6, to: 6 },
          { label: "Cierre", from: 7, to: 7 },
        ];
      function eU() {
        let [e, t] = (0, n.useState)(0),
          [i, o] = (0, n.useState)(!1),
          [d, c] = (0, n.useState)(!0),
          h = (0, n.useRef)({ index: e, overview: i });
        h.current = { index: e, overview: i };
        let p = (0, n.useCallback)((e) => {
            t(Math.max(0, Math.min(eK - 1, e)));
          }, []),
          x = (0, n.useCallback)(() => {
            h.current.index < eK - 1 && p(h.current.index + 1);
          }, [p]),
          u = (0, n.useCallback)(() => {
            h.current.index > 0 && p(h.current.index - 1);
          }, [p]);
        ((0, n.useEffect)(() => {
          let e = /^#(\d+)\/(\d+)/.exec(window.location.hash);
          if (e) {
            let t = r[parseInt(e[1], 10) - 1];
            t &&
              (window.__deepPost = { key: t.key, k: parseInt(e[2], 10) - 1 });
          }
          let t = () => {
            let e = parseInt(window.location.hash.slice(1), 10);
            e >= 1 && e <= eK && e - 1 !== h.current.index && p(e - 1);
          };
          return (
            t(),
            window.addEventListener("hashchange", t),
            () => window.removeEventListener("hashchange", t)
          );
        }, [p]),
          (0, n.useEffect)(() => {
            window.history.replaceState(null, "", "#".concat(e + 1));
          }, [e]),
          (0, n.useEffect)(() => {
            let e = (e) => {
              var t, i, s, n;
              if (
                e.metaKey ||
                e.ctrlKey ||
                e.altKey ||
                document.body.dataset.videoOpen
              )
                return;
              let l = e.key;
              if (!(
                ("Enter" === l || " " === l) &&
                (null === (i = e.target) || void 0 === i
                  ? void 0
                  : null === (t = i.closest) || void 0 === t
                    ? void 0
                    : t.call(i, "button, [role=slider]"))
              )) {
                if ("g" === l || "G" === l) return o((e) => !e);
                if ("Escape" === l) return o(!1);
                if (("v" === l || "V" === l) && !h.current.overview)
                  return void window.dispatchEvent(
                    new Event("deck:open-posts"),
                  );
                if ("f" === l || "F" === l) {
                  document.fullscreenElement
                    ? document.exitFullscreen()
                    : null ===
                        (s = (n = document.documentElement)
                          .requestFullscreen) ||
                      void 0 === s ||
                      s.call(n);
                  return;
                }
                if (["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(l) && !h.current.overview) {
                  let t = document.querySelector(".k-scroll:focus") || document.querySelector(".k-scroll");
                  e.preventDefault();
                  return void (t && t.scrollBy({ top: (l.endsWith("Down") ? 1 : -1) * (l.startsWith("Page") ? 500 : 120), behavior: "smooth" }));
                }
                h.current.overview ||
                  ([
                    "ArrowRight",
                    "ArrowDown",
                    "PageDown",
                    " ",
                    "Enter",
                  ].includes(l)
                    ? (e.preventDefault(), x())
                    : ["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(
                          l,
                        )
                      ? (e.preventDefault(), u())
                      : "Home" === l
                        ? p(0)
                        : "End" === l && p(eK - 1));
              }
            };
            return (
              window.addEventListener("keydown", e),
              () => window.removeEventListener("keydown", e)
            );
          }, [x, u, p]));

        let g = (0, n.useRef)(null),
          f = (e) => (e < 0.3 * window.innerWidth ? "prev" : "next"),
          [m, y] = (0, n.useState)("next"),
          b = r[e],
          j = b.bg,
          v = "#101010" === j;
        return (
          b.key,
          (0, s.jsxs)(l.E.main, {
            className:
              "relative h-[100dvh] w-screen overflow-hidden [--hud-h:56px]",
            animate: { backgroundColor: j },
            transition: { duration: 0.32, ease: "easeOut" },
            onClick: (e) => {
              h.current.overview ||
                0 !== e.button ||
                document.body.dataset.videoOpen ||
                e.target.closest("button, a") ||
                ("prev" === f(e.clientX) ? u() : x());
            },
            onMouseMove: (e) => {
              let t = f(e.clientX);
              t !== m && y(t);
            },
            style: { cursor: "prev" === m ? "w-resize" : "e-resize" },
            onTouchStart: (e) => {
              document.body.dataset.videoOpen ||
                (g.current = {
                  x: e.touches[0].clientX,
                  y: e.touches[0].clientY,
                });
            },
            onTouchEnd: (e) => {
              let t = g.current;
              if (((g.current = null), !t)) return;
              let i = e.changedTouches[0].clientX - t.x,
                s = e.changedTouches[0].clientY - t.y;
              60 > Math.abs(i) ||
                Math.abs(i) < Math.abs(s) ||
                (i < 0 ? x() : u());
            },
            children: [
              (0, s.jsx)(a.M, {
                mode: "wait",
                children: (0, s.jsx)(
                  l.E.section,
                  {
                    className: "absolute inset-x-0 top-0 bottom-[var(--hud-h)]",
                    style: { backgroundColor: j },
                    initial: !1,
                    exit: {
                      opacity: 0,
                      filter: "blur(4px)",
                      transition: { duration: 0.32, ease: "easeIn" },
                    },
                    "aria-roledescription": "diapositiva",
                    "aria-label": ""
                      .concat(e + 1, " de ")
                      .concat(eK, ": ")
                      .concat(b.title),
                    children: (0, s.jsx)(ez, { slide: b }),
                  },
                  "".concat(e),
                ),
              }),
              d &&
                (0, s.jsxs)("div", {
                  className:
                    "pointer-events-auto absolute left-1/2 top-4 z-30 hidden -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-3 pr-1.5 text-[13px] [@media(orientation:portrait)_and_(max-width:700px)]:flex",
                  style: {
                    background: v
                      ? "rgba(255,255,255,.14)"
                      : "rgba(71,71,71,.1)",
                    color: v ? "#fff" : "#000000",
                  },
                  role: "status",
                  children: [
                    (0, s.jsxs)("svg", {
                      width: "16",
                      height: "16",
                      viewBox: "0 0 16 16",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "1.3",
                      "aria-hidden": !0,
                      children: [
                        (0, s.jsx)("rect", {
                          x: "4.5",
                          y: "1.5",
                          width: "7",
                          height: "11",
                          rx: "1.4",
                          transform: "rotate(90 8 8)",
                        }),
                        (0, s.jsx)("path", { d: "M13.5 3.5v2.2h-2.2" }),
                      ],
                    }),
                    (0, s.jsx)("span", {
                      className: "tb",
                      children:
                        "Gir\xe1 el tel\xe9fono para ver los slides m\xe1s grandes",
                    }),
                    (0, s.jsx)("button", {
                      type: "button",
                      onClick: () => c(!1),
                      "aria-label": "Cerrar aviso",
                      className:
                        "flex h-6 w-6 cursor-pointer items-center justify-center rounded-full opacity-70 hover:opacity-100",
                      children: (0, s.jsx)("svg", {
                        width: "10",
                        height: "10",
                        viewBox: "0 0 10 10",
                        stroke: "currentColor",
                        strokeWidth: "1.4",
                        "aria-hidden": !0,
                        children: (0, s.jsx)("path", { d: "M1 1l8 8M9 1L1 9" }),
                      }),
                    }),
                  ],
                }),
              (0, s.jsx)("div", {
                className:
                  "deck-hud pointer-events-none absolute inset-x-0 bottom-0 z-30 flex h-[var(--hud-h)] items-center justify-center text-[13px] tracking-[-0.003em]",
                style: { color: "#ffffff", background: "#101010" },
                children: (0, s.jsxs)("div", {
                  className:
                    "grid w-[min(100vw,calc((100dvh-var(--hud-h))*16/9))] grid-cols-[1fr_auto_1fr] items-center gap-6 px-[2.6%] max-[900px]:grid-cols-[auto_1fr_auto] max-[900px]:gap-4 max-[900px]:px-4",
                  children: [
                    (0, s.jsxs)("span", {
                      className:
                        "col-start-1 flex min-w-0 items-center gap-3.5 whitespace-nowrap",
                      children: [
                        (0, s.jsx)("span", {
                          className:
                            "text-[22px] leading-none tracking-[-0.01em]",
                          style: {
                            fontFamily:
                              '"Founders Grotesk", "Helvetica Neue", Arial, sans-serif',
                          },
                          "aria-label": "WOHL",
                          children: (0, s.jsx)("span", {
                            className: "tb",
                            children: "WOHL",
                          }),
                        }),
                        (0, s.jsx)("span", {
                          className: "h-3.5 w-px max-[1280px]:hidden",
                          style: { background: "rgba(255,255,255,.28)" },
                          "aria-hidden": !0,
                        }),
                        (0, s.jsx)("span", {
                          className: "max-[1280px]:hidden",
                          style: { opacity: 0.62 },
                          children: (0, s.jsx)("span", {
                            className: "tb",
                            children: "B+D \xb7 KORSOR",
                          }),
                        }),
                      ],
                    }),
                    (0, s.jsx)("nav", {
                      "aria-label": "Secciones",
                      className:
                        "pointer-events-auto col-start-2 flex w-[min(380px,30vw)] gap-1.5 max-[900px]:w-full",
                      children: eG.map((t) => {
                        let i = t.to - t.from + 1,
                          n = Math.max(0, Math.min(1, (e - t.from + 1) / i)),
                          l = e >= t.from && e <= t.to;
                        return (0, s.jsxs)(
                          "button",
                          {
                            type: "button",
                            onClick: () => p(t.from),
                            "aria-label": "Ir a ".concat(t.label),
                            "aria-current": l,
                            className:
                              "group flex min-w-0 cursor-pointer flex-col gap-1.5 py-1 text-left",
                            style: { flex: i, minWidth: 44 },
                            children: [
                              (0, s.jsx)("span", {
                                className:
                                  "relative block h-[2px] w-full overflow-hidden rounded-full",
                                style: { background: "rgba(255,255,255,.18)" },
                                children: (0, s.jsx)("span", {
                                  className:
                                    "absolute inset-y-0 left-0 rounded-full transition-[width] duration-500",
                                  style: {
                                    width: "".concat(100 * n, "%"),
                                    background: "#ffffff",
                                  },
                                }),
                              }),
                              (0, s.jsx)("span", {
                                className:
                                  "tb transition-opacity group-hover:opacity-100",
                                style: { opacity: l ? 1 : 0.55 },
                                children: t.label,
                              }),
                            ],
                          },
                          t.label,
                        );
                      }),
                    }),
                    (0, s.jsxs)("div", {
                      className:
                        "col-start-3 flex items-center gap-2 justify-self-end",
                      children: [
                        (0, s.jsxs)("span", {
                          className:
                            "mr-3 flex items-center gap-3.5 whitespace-nowrap max-[1600px]:hidden",
                          style: { opacity: 0.62 },
                          children: [
                            (0, s.jsxs)("span", {
                              className: "flex items-center gap-1",
                              children: [
                                (0, s.jsx)(eV, { children: "←" }),
                                (0, s.jsx)(eV, { children: "→" }),
                                (0, s.jsx)("span", {
                                  className: "tb ml-1",
                                  children: "Navegar",
                                }),
                              ],
                            }),
                            (0, s.jsxs)("span", {
                              className: "flex items-center gap-1",
                              children: [
                                (0, s.jsx)(eV, { children: "G" }),
                                (0, s.jsx)("span", {
                                  className: "tb ml-1",
                                  children: "Vista general",
                                }),
                              ],
                            }),
                            !1,
                          ],
                        }),
                        !1,
                        (0, s.jsx)("button", {
                          type: "button",
                          onClick: () => o(!0),
                          className: "hud-pill pointer-events-auto",
                          children: (0, s.jsx)("span", {
                            className: "tb",
                            children: "Ver todo",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, s.jsx)(a.M, {
                children:
                  i &&
                  (0, s.jsx)(eT, {
                    current: e,
                    onClose: () => o(!1),
                    onPick: (e) => {
                      (p(e), o(!1));
                    },
                  }),
              }),
            ],
          })
        );
      }
      function eV(e) {
        let { children: t } = e;
        return (0, s.jsx)("kbd", {
          className:
            "inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[5px] px-1 text-[11px] leading-none",
          style: {
            background: "color-mix(in srgb, currentColor 10%, transparent)",
            fontFamily: "inherit",
          },
          children: (0, s.jsx)("span", { className: "tb", children: t }),
        });
      }
    },
  },
  function (e) {
    (e.O(0, [371, 971, 117, 744], function () {
      return e((e.s = 5727));
    }),
      (_N_E = e.O()));
  },
]);
