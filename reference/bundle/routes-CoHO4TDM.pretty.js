import {
  a as e,
  c as t,
  i as n,
  l as r,
  n as i,
  o as a,
  r as o,
  s,
  t as c,
} from "./index-ChQQ8FLQ.js";
import {
  a as l,
  c as u,
  d,
  f,
  g as p,
  h as m,
  i as h,
  l as g,
  m as _,
  n as v,
  o as y,
  p as b,
  r as x,
  s as S,
  t as ee,
  u as te,
} from "./MobileCallBar-Dshuu7Xn.js";
var ne = p(`ArrowRight`, [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }],
  ]),
  re = p(`Check`, [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]]),
  ie = p(`ChevronLeft`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]),
  ae = p(`ChevronRight`, [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]]),
  oe = p(`Mail`, [
    [
      `rect`,
      { width: `20`, height: `16`, x: `2`, y: `4`, rx: `2`, key: `18n3k1` },
    ],
    [`path`, { d: `m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7`, key: `1ocrg3` }],
  ]),
  se = p(`MapPin`, [
    [
      `path`,
      {
        d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
        key: `1r0f0z`,
      },
    ],
    [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }],
  ]),
  C = r(e(), 1),
  ce = {
    "media.base44.com": `/images/public/`,
    "static.wixstatic.com": `/media/`,
    "media.base44.com": `/images/public/`,
  },
  w = { OPTIMIZED: `optimized`, ORIGINAL: `original`, FALLBACK: `fallback` },
  le = [1, 2, 3],
  ue = 6e3;
function de(e) {
  let t = {},
    n = {};
  for (let [r, i] of Object.entries(e))
    r.startsWith(`data-`) ? (t[r] = i) : (n[r] = i);
  return { wrapperProps: t, imageProps: n };
}
function fe(e, t, n) {
  let r = new Set((e || ``).split(/\s+/)),
    i = new Set(n.split(/\s+/));
  return t
    .split(/\s+/)
    .filter(
      (e) => ![`inline-block`, `relative`].includes(e) || !i.has(e) || r.has(e),
    )
    .join(` `);
}
function pe(e) {
  try {
    let t = new URL(e);
    if (
      t.protocol !== `https:` ||
      t.username ||
      t.password ||
      (t.port && t.port !== `443`)
    )
      return null;
    let n = ce[t.hostname];
    if (!n) return null;
    let r = t.pathname.match(/^(.*)\/v1\/(?:fill|fit)\/[^/]+\/[^/]+$/i),
      i = r ? r[1] : t.pathname,
      a = i.split(`/`).pop();
    return !i.startsWith(n) ||
      !a ||
      !/\.[a-z0-9]+$/i.test(a) ||
      /\.svg$/i.test(a)
      ? null
      : { baseUrl: `${t.origin}${i}`, filename: a };
  } catch {
    return null;
  }
}
var me = (e) => Math.min(Math.max(Math.round(e), 1), ue),
  he = (e) => Math.min(1, Math.max(0, e));
function ge(
  { baseUrl: e, filename: t },
  { width: n, height: r, crop: i, focalPoint: a, quality: o },
) {
  let s = [`w_${me(n)}`, `h_${me(r || n)}`];
  i && s.push(a ? `fp_${he(a.x).toFixed(2)}_${he(a.y).toFixed(2)}` : `al_c`);
  let c = /\.gif$/i.test(t) ? `enc_webp` : `enc_auto`;
  return (
    s.push(`q_${o}`, `usm_0.66_1.00_0.01`, c, `quality_auto`),
    `${e}/v1/${i ? `fill` : `fit`}/${s.join(`,`)}/${t}`
  );
}
function _e(e, t) {
  return le
    .map(
      (n) =>
        `${ge(e, { ...t, width: t.width * n, height: t.height ? t.height * n : void 0 })} ${n}x`,
    )
    .join(`, `);
}
function ve(e, t) {
  return t?.baseUrl || e;
}
function ye(e) {
  return e === w.OPTIMIZED ? w.ORIGINAL : w.FALLBACK;
}
function be(e) {
  let [t, n] = C.useState(null);
  return (
    C.useLayoutEffect(() => {
      let t = e.current;
      if (!t) return;
      let r = t.getBoundingClientRect();
      n({ width: r.width, height: r.height });
      let i = new ResizeObserver(([e]) => {
        let { width: t, height: r } = e.contentRect;
        n({ width: t, height: r });
      });
      return (i.observe(t), () => i.disconnect());
    }, [e]),
    t
  );
}
function xe(
  {
    parsed: e,
    fittingType: t,
    focalPoint: n,
    quality: r,
    className: a,
    onLoad: o,
    onSourceChange: s,
  },
  c,
) {
  let l = C.useRef(null),
    u = C.useRef(null),
    d = be(l),
    [f, p] = C.useState(!1);
  (C.useImperativeHandle(c, () => u.current),
    C.useEffect(() => p(!1), [e.baseUrl]),
    C.useEffect(() => {
      let e = l.current,
        t = (t) =>
          s(t.detail.src, fe(a, e.className, i(`inline-block relative`, a)));
      return (
        e.addEventListener(`base44:image-replace`, t),
        () => e.removeEventListener(`base44:image-replace`, t)
      );
    }, [a, s]));
  let m = t !== `fit`;
  return {
    wrapperRef: l,
    imgRef: u,
    loaded: f,
    options: d && {
      width: d.width || 1024,
      height: d.height || void 0,
      crop: m,
      focalPoint: m ? n : void 0,
      quality: r,
    },
    handleLoad: (e) => {
      (p(!0), o?.(e));
    },
  };
}
var T = n(),
  Se = C.forwardRef(
    (
      {
        src: e,
        parsed: t,
        fittingType: n,
        focalPoint: r,
        quality: a,
        className: o,
        style: s,
        aspectRatio: c,
        onLoad: l,
        onSourceChange: u,
        ...d
      },
      f,
    ) => {
      let {
          wrapperRef: p,
          imgRef: m,
          loaded: h,
          options: g,
          handleLoad: _,
        } = xe(
          {
            parsed: t,
            fittingType: n,
            focalPoint: r,
            quality: a,
            className: o,
            onLoad: l,
            onSourceChange: u,
          },
          f,
        ),
        { wrapperProps: v, imageProps: y } = de(d);
      return (0, T.jsx)(`span`, {
        ref: p,
        className: i(`inline-block relative`, o),
        style: { aspectRatio: c, ...s },
        ...v,
        "data-base44-image": ``,
        "data-base44-image-src": e,
        children: (0, T.jsxs)(`span`, {
          "data-source-location": void 0,
          className: `block relative w-full h-full overflow-hidden`,
          children: [
            g &&
              !h &&
              (0, T.jsx)(`img`, {
                "data-source-location": void 0,
                src: ge(t, {
                  ...g,
                  width: 20,
                  height: g.height
                    ? Math.max(1, Math.round((20 * g.height) / g.width))
                    : void 0,
                  quality: 20,
                }),
                alt: ``,
                "aria-hidden": `true`,
                className: `w-full h-full inset-0 absolute`,
                style: {
                  objectFit: n === `fit` ? `contain` : `cover`,
                  filter: `blur(10px)`,
                  transform: `scale(1.1)`,
                },
              }),
            g &&
              (0, T.jsx)(`img`, {
                "data-source-location": void 0,
                ref: m,
                src: ge(t, g),
                srcSet: _e(t, g),
                loading: `lazy`,
                className: i(
                  `w-full h-full inset-0 absolute`,
                  n === `fit` ? `object-contain` : `object-cover`,
                ),
                onLoad: _,
                ...y,
              }),
          ],
        }),
      });
    },
  );
Se.displayName = `ResponsiveImage`;
var Ce = `https://static.wixstatic.com/media/12d367_4f26ccd17f8f4e3a8958306ea08c2332~mv2.png`,
  E = C.forwardRef(
    (
      {
        src: e,
        fittingType: t = `fill`,
        originWidth: n,
        originHeight: r,
        focalPointX: i,
        focalPointY: a,
        quality: o = 90,
        onError: s,
        ...c
      },
      l,
    ) => {
      let [u, d] = C.useState(null),
        f = u?.source === e ? u : null,
        p = f ? f.value : e,
        m = (t, n) =>
          d({
            source: e,
            value: t,
            className: n,
            sourceClassName: c.className,
          });
      C.useEffect(() => d(null), [e]);
      let h = p && p !== Ce ? pe(p) : null,
        g = h ? w.OPTIMIZED : w.ORIGINAL,
        [_, v] = C.useState({ src: p, mode: g }),
        y = _.src === p ? _.mode : g;
      C.useEffect(() => {
        v({ src: p, mode: g });
      }, [p, g]);
      let b = (e) => {
          if (y === w.FALLBACK) return;
          let t = ye(y);
          (v({ src: p, mode: t }), t === w.FALLBACK && s?.(e));
        },
        x = {
          ...c,
          className:
            f && f.sourceClassName === c.className ? f.className : c.className,
          onError: b,
        };
      if (!p)
        return (0, T.jsx)(`img`, {
          ref: l,
          src: Ce,
          ...x,
          "data-empty-image": !0,
        });
      let S = y === w.OPTIMIZED ? h : null;
      if (!S) {
        let e = y === w.FALLBACK,
          t = e ? Ce : ve(p, h);
        return (0, T.jsx)(`img`, {
          ref: l,
          src: t,
          ...x,
          "data-error-image": e || void 0,
        });
      }
      let ee =
          typeof i == `number` && typeof a == `number`
            ? { x: i, y: a }
            : void 0,
        te = n && r ? `${n} / ${r}` : void 0;
      return (0, T.jsx)(Se, {
        ref: l,
        src: p,
        parsed: S,
        onSourceChange: m,
        fittingType: t,
        focalPoint: ee,
        quality: o,
        aspectRatio: te,
        ...x,
      });
    },
  );
E.displayName = `Image`;
var we = [x[0], x[2], x[3]];
function Te() {
  return (0, T.jsxs)(`section`, {
    className: `relative isolate overflow-hidden bg-navy`,
    children: [
      (0, T.jsxs)(`div`, {
        className: `absolute inset-0`,
        children: [
          (0, T.jsx)(E, {
            src: g,
            alt: `Golden hour over Mobile Bay from the Fairhope Pier in Baldwin County, Alabama`,
            fittingType: `fill`,
            className: `h-full w-full object-cover`,
          }),
          (0, T.jsx)(`div`, {
            className: `absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/35 to-navy/80`,
          }),
        ],
      }),
      (0, T.jsxs)(`div`, {
        className: `relative mx-auto max-w-4xl px-5 pt-16 text-center sm:pt-24 md:pt-28`,
        children: [
          (0, T.jsx)(`p`, {
            className: `text-[10.5px] font-semibold uppercase tracking-[0.34em] text-brass`,
            children: `Family Law & Criminal Defense`,
          }),
          (0, T.jsx)(`h1`, {
            className: `mt-6 font-heading text-[2.5rem] leading-[1.05] text-sand text-balance sm:text-[3.3rem] md:text-[4rem]`,
            children: `Protecting Families and Defending Your Rights in Baldwin County`,
          }),
          (0, T.jsx)(`p`, {
            className: `mx-auto mt-6 max-w-2xl text-[16px] leading-relaxed text-sand/80 md:text-[18px]`,
            children: `Family law and criminal defense representation for Fairhope, Daphne, Gulf Shores, Orange Beach, Foley and the surrounding communities.`,
          }),
          (0, T.jsxs)(`div`, {
            className: `mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row`,
            children: [
              (0, T.jsxs)(`a`, {
                href: y.phoneHref,
                className: `inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-brass px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy shadow-[0_16px_40px_-24px_rgba(0,0,0,0.9)] transition-colors duration-300 hover:bg-sand sm:w-auto`,
                children: [
                  (0, T.jsx)(_, {
                    className: `h-4 w-4`,
                    strokeWidth: 2,
                    "aria-hidden": `true`,
                  }),
                  `Call for a Free Consultation`,
                ],
              }),
              (0, T.jsxs)(`a`, {
                href: `#practice-areas`,
                className: `inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-sand/40 px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-sand transition-colors duration-300 hover:border-brass hover:bg-sand/10 hover:text-brass sm:w-auto`,
                children: [
                  `Our Practice Areas`,
                  (0, T.jsx)(ne, {
                    className: `h-4 w-4`,
                    strokeWidth: 1.8,
                    "aria-hidden": `true`,
                  }),
                ],
              }),
            ],
          }),
          (0, T.jsx)(`div`, {
            className: `mx-auto mt-10 h-px w-28 bg-brass/70`,
            "aria-hidden": `true`,
          }),
          (0, T.jsx)(`p`, {
            className: `mt-5 text-[10px] uppercase tracking-[0.32em] text-sand/70`,
            children: `Serving Baldwin County, Alabama`,
          }),
        ],
      }),
      (0, T.jsx)(`div`, {
        className: `mx-auto mt-12 max-w-6xl px-5 md:mt-16`,
        children: (0, T.jsx)(`div`, {
          className: `grid translate-y-10 grid-cols-3 gap-3 md:gap-5`,
          children: we.map((e, t) =>
            (0, T.jsx)(
              `figure`,
              {
                className: `relative overflow-hidden rounded-t-2xl border border-sand/15 ${t === 1 ? `md:translate-y-6` : ``}`,
                children: (0, T.jsx)(E, {
                  src: e.photos[0],
                  alt: `${e.name}, Alabama`,
                  fittingType: `fill`,
                  loading: `lazy`,
                  className: `h-28 w-full sm:h-40 md:h-52`,
                }),
              },
              e.name,
            ),
          ),
        }),
      }),
    ],
  });
}
var Ee = (0, C.createContext)({});
function De(e) {
  let t = (0, C.useRef)(null);
  return (t.current === null && (t.current = e()), t.current);
}
var Oe = (0, C.createContext)(null),
  ke = (0, C.createContext)({
    transformPagePoint: (e) => e,
    isStatic: !1,
    reducedMotion: `never`,
  });
function Ae(e = !0) {
  let t = (0, C.useContext)(Oe);
  if (t === null) return [!0, null];
  let { isPresent: n, onExitComplete: r, register: i } = t,
    a = (0, C.useId)();
  (0, C.useEffect)(() => {
    e && i(a);
  }, [e]);
  let o = (0, C.useCallback)(() => e && r && r(a), [a, r, e]);
  return !n && r ? [!1, o] : [!0];
}
var je = typeof window < `u`,
  Me = je ? C.useLayoutEffect : C.useEffect,
  D = (e) => e,
  Ne = D,
  Pe = D;
function Fe(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
var Ie = (e, t, n) => {
    let r = t - e;
    return r === 0 ? 1 : (n - e) / r;
  },
  O = (e) => e * 1e3,
  k = (e) => e / 1e3,
  Le = { skipAnimations: !1, useManualTiming: !1 };
function Re(e) {
  let t = new Set(),
    n = new Set(),
    r = !1,
    i = !1,
    a = new WeakSet(),
    o = { delta: 0, timestamp: 0, isProcessing: !1 };
  function s(t) {
    (a.has(t) && (c.schedule(t), e()), t(o));
  }
  let c = {
    schedule: (e, i = !1, o = !1) => {
      let s = o && r ? t : n;
      return (i && a.add(e), s.has(e) || s.add(e), e);
    },
    cancel: (e) => {
      (n.delete(e), a.delete(e));
    },
    process: (e) => {
      ((o = e),
        r
          ? (i = !0)
          : ((r = !0),
            ([t, n] = [n, t]),
            t.forEach(s),
            t.clear(),
            (r = !1),
            i && ((i = !1), c.process(e))));
    },
  };
  return c;
}
var ze = [
    `read`,
    `resolveKeyframes`,
    `update`,
    `preRender`,
    `render`,
    `postRender`,
  ],
  Be = 40;
function Ve(e, t) {
  let n = !1,
    r = !0,
    i = { delta: 0, timestamp: 0, isProcessing: !1 },
    a = () => (n = !0),
    o = ze.reduce((e, t) => ((e[t] = Re(a)), e), {}),
    {
      read: s,
      resolveKeyframes: c,
      update: l,
      preRender: u,
      render: d,
      postRender: f,
    } = o,
    p = () => {
      let a = Le.useManualTiming ? i.timestamp : performance.now();
      ((n = !1),
        (i.delta = r ? 1e3 / 60 : Math.max(Math.min(a - i.timestamp, Be), 1)),
        (i.timestamp = a),
        (i.isProcessing = !0),
        s.process(i),
        c.process(i),
        l.process(i),
        u.process(i),
        d.process(i),
        f.process(i),
        (i.isProcessing = !1),
        n && t && ((r = !1), e(p)));
    },
    m = () => {
      ((n = !0), (r = !0), i.isProcessing || e(p));
    };
  return {
    schedule: ze.reduce((e, t) => {
      let r = o[t];
      return (
        (e[t] = (e, t = !1, i = !1) => (n || m(), r.schedule(e, t, i))),
        e
      );
    }, {}),
    cancel: (e) => {
      for (let t = 0; t < ze.length; t++) o[ze[t]].cancel(e);
    },
    state: i,
    steps: o,
  };
}
var {
    schedule: A,
    cancel: j,
    state: M,
    steps: He,
  } = Ve(typeof requestAnimationFrame < `u` ? requestAnimationFrame : D, !0),
  Ue = (0, C.createContext)({ strict: !1 }),
  We = {
    animation: [
      `animate`,
      `variants`,
      `whileHover`,
      `whileTap`,
      `exit`,
      `whileInView`,
      `whileFocus`,
      `whileDrag`,
    ],
    exit: [`exit`],
    drag: [`drag`, `dragControls`],
    focus: [`whileFocus`],
    hover: [`whileHover`, `onHoverStart`, `onHoverEnd`],
    tap: [`whileTap`, `onTap`, `onTapStart`, `onTapCancel`],
    pan: [`onPan`, `onPanStart`, `onPanSessionStart`, `onPanEnd`],
    inView: [`whileInView`, `onViewportEnter`, `onViewportLeave`],
    layout: [`layout`, `layoutId`],
  },
  Ge = {};
for (let e in We) Ge[e] = { isEnabled: (t) => We[e].some((e) => !!t[e]) };
function Ke(e) {
  for (let t in e) Ge[t] = { ...Ge[t], ...e[t] };
}
var qe = new Set(
  `animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.ignoreStrict.viewport`.split(
    `.`,
  ),
);
function Je(e) {
  return (
    e.startsWith(`while`) ||
    (e.startsWith(`drag`) && e !== `draggable`) ||
    e.startsWith(`layout`) ||
    e.startsWith(`onTap`) ||
    e.startsWith(`onPan`) ||
    e.startsWith(`onLayout`) ||
    qe.has(e)
  );
}
var Ye = s({ default: () => Xe }),
  Xe,
  Ze = a(() => {
    throw (
      (Xe = {}),
      Error(
        `Could not resolve "@emotion/is-prop-valid" imported by "framer-motion". Is it installed?`,
      )
    );
  }),
  Qe = (e) => !Je(e);
function $e(e) {
  e && (Qe = (t) => (t.startsWith(`on`) ? !Je(t) : e(t)));
}
try {
  $e((Ze(), t(Ye)).default);
} catch {}
function et(e, t, n) {
  let r = {};
  for (let i in e)
    (i !== `values` || typeof e.values != `object`) &&
      (Qe(i) ||
        (n === !0 && Je(i)) ||
        (!t && !Je(i)) ||
        (e.draggable && i.startsWith(`onDrag`))) &&
      (r[i] = e[i]);
  return r;
}
function tt(e) {
  if (typeof Proxy > `u`) return e;
  let t = new Map();
  return new Proxy((...t) => e(...t), {
    get: (n, r) =>
      r === `create` ? e : (t.has(r) || t.set(r, e(r)), t.get(r)),
  });
}
var nt = (0, C.createContext)({});
function rt(e) {
  return typeof e == `string` || Array.isArray(e);
}
function it(e) {
  return typeof e == `object` && !!e && typeof e.start == `function`;
}
var at = [
    `animate`,
    `whileInView`,
    `whileFocus`,
    `whileHover`,
    `whileTap`,
    `whileDrag`,
    `exit`,
  ],
  ot = [`initial`, ...at];
function st(e) {
  return it(e.animate) || ot.some((t) => rt(e[t]));
}
function ct(e) {
  return !!(st(e) || e.variants);
}
function lt(e, t) {
  if (st(e)) {
    let { initial: t, animate: n } = e;
    return {
      initial: t === !1 || rt(t) ? t : void 0,
      animate: rt(n) ? n : void 0,
    };
  }
  return e.inherit === !1 ? {} : t;
}
function ut(e) {
  let { initial: t, animate: n } = lt(e, (0, C.useContext)(nt));
  return (0, C.useMemo)(() => ({ initial: t, animate: n }), [dt(t), dt(n)]);
}
function dt(e) {
  return Array.isArray(e) ? e.join(` `) : e;
}
var ft = Symbol.for(`motionComponentSymbol`);
function pt(e) {
  return (
    e &&
    typeof e == `object` &&
    Object.prototype.hasOwnProperty.call(e, `current`)
  );
}
function mt(e, t, n) {
  return (0, C.useCallback)(
    (r) => {
      (r && e.onMount && e.onMount(r),
        t && (r ? t.mount(r) : t.unmount()),
        n && (typeof n == `function` ? n(r) : pt(n) && (n.current = r)));
    },
    [t],
  );
}
var ht = (e) => e.replace(/([a-z])([A-Z])/gu, `$1-$2`).toLowerCase(),
  gt = `data-` + ht(`framerAppearId`),
  { schedule: _t, cancel: vt } = Ve(queueMicrotask, !1),
  yt = (0, C.createContext)({});
function bt(e, t, n, r, i) {
  let { visualElement: a } = (0, C.useContext)(nt),
    o = (0, C.useContext)(Ue),
    s = (0, C.useContext)(Oe),
    c = (0, C.useContext)(ke).reducedMotion,
    l = (0, C.useRef)(null);
  ((r ||= o.renderer),
    !l.current &&
      r &&
      (l.current = r(e, {
        visualState: t,
        parent: a,
        props: n,
        presenceContext: s,
        blockInitialAnimation: s ? s.initial === !1 : !1,
        reducedMotionConfig: c,
      })));
  let u = l.current,
    d = (0, C.useContext)(yt);
  u &&
    !u.projection &&
    i &&
    (u.type === `html` || u.type === `svg`) &&
    xt(l.current, n, i, d);
  let f = (0, C.useRef)(!1);
  (0, C.useInsertionEffect)(() => {
    u && f.current && u.update(n, s);
  });
  let p = n[gt],
    m = (0, C.useRef)(
      !!p &&
        !window.MotionHandoffIsComplete?.call(window, p) &&
        window.MotionHasOptimisedAnimation?.call(window, p),
    );
  return (
    Me(() => {
      u &&
        ((f.current = !0),
        (window.MotionIsMounted = !0),
        u.updateFeatures(),
        _t.render(u.render),
        m.current && u.animationState && u.animationState.animateChanges());
    }),
    (0, C.useEffect)(() => {
      u &&
        (!m.current && u.animationState && u.animationState.animateChanges(),
        (m.current &&=
          (queueMicrotask(() => {
            var e;
            (e = window.MotionHandoffMarkAsComplete) == null ||
              e.call(window, p);
          }),
          !1)));
    }),
    u
  );
}
function xt(e, t, n, r) {
  let {
    layoutId: i,
    layout: a,
    drag: o,
    dragConstraints: s,
    layoutScroll: c,
    layoutRoot: l,
  } = t;
  ((e.projection = new n(
    e.latestValues,
    t[`data-framer-portal-id`] ? void 0 : St(e.parent),
  )),
    e.projection.setOptions({
      layoutId: i,
      layout: a,
      alwaysMeasureLayout: !!o || (s && pt(s)),
      visualElement: e,
      animationType: typeof a == `string` ? a : `both`,
      initialPromotionConfig: r,
      layoutScroll: c,
      layoutRoot: l,
    }));
}
function St(e) {
  if (e) return e.options.allowProjection === !1 ? St(e.parent) : e.projection;
}
function Ct({
  preloadedFeatures: e,
  createVisualElement: t,
  useRender: n,
  useVisualState: r,
  Component: i,
}) {
  e && Ke(e);
  function a(a, o) {
    let s,
      c = { ...(0, C.useContext)(ke), ...a, layoutId: wt(a) },
      { isStatic: l } = c,
      u = ut(a),
      d = r(a, l);
    if (!l && je) {
      Tt(c, e);
      let n = Et(c);
      ((s = n.MeasureLayout),
        (u.visualElement = bt(i, d, c, t, n.ProjectionNode)));
    }
    return (0, T.jsxs)(nt.Provider, {
      value: u,
      children: [
        s && u.visualElement
          ? (0, T.jsx)(s, { visualElement: u.visualElement, ...c })
          : null,
        n(i, a, mt(d, u.visualElement, o), d, l, u.visualElement),
      ],
    });
  }
  a.displayName = `motion.${typeof i == `string` ? i : `create(${i.displayName ?? i.name ?? ``})`}`;
  let o = (0, C.forwardRef)(a);
  return ((o[ft] = i), o);
}
function wt({ layoutId: e }) {
  let t = (0, C.useContext)(Ee).id;
  return t && e !== void 0 ? t + `-` + e : e;
}
function Tt(e, t) {
  (0, C.useContext)(Ue).strict;
}
function Et(e) {
  let { drag: t, layout: n } = Ge;
  if (!t && !n) return {};
  let r = { ...t, ...n };
  return {
    MeasureLayout:
      t?.isEnabled(e) || n?.isEnabled(e) ? r.MeasureLayout : void 0,
    ProjectionNode: r.ProjectionNode,
  };
}
var Dt = [
  `animate`,
  `circle`,
  `defs`,
  `desc`,
  `ellipse`,
  `g`,
  `image`,
  `line`,
  `filter`,
  `marker`,
  `mask`,
  `metadata`,
  `path`,
  `pattern`,
  `polygon`,
  `polyline`,
  `rect`,
  `stop`,
  `switch`,
  `symbol`,
  `svg`,
  `text`,
  `tspan`,
  `use`,
  `view`,
];
function Ot(e) {
  return typeof e != `string` || e.includes(`-`)
    ? !1
    : !!(Dt.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function kt(e) {
  let t = [{}, {}];
  return (
    e?.values.forEach((e, n) => {
      ((t[0][n] = e.get()), (t[1][n] = e.getVelocity()));
    }),
    t
  );
}
function At(e, t, n, r) {
  if (typeof t == `function`) {
    let [i, a] = kt(r);
    t = t(n === void 0 ? e.custom : n, i, a);
  }
  if (
    (typeof t == `string` && (t = e.variants && e.variants[t]),
    typeof t == `function`)
  ) {
    let [i, a] = kt(r);
    t = t(n === void 0 ? e.custom : n, i, a);
  }
  return t;
}
var jt = (e) => Array.isArray(e),
  Mt = (e) => !!(e && typeof e == `object` && e.mix && e.toValue),
  Nt = (e) => (jt(e) ? e[e.length - 1] || 0 : e),
  N = (e) => !!(e && e.getVelocity);
function Pt(e) {
  let t = N(e) ? e.get() : e;
  return Mt(t) ? t.toValue() : t;
}
function Ft(
  { scrapeMotionValuesFromProps: e, createRenderState: t, onUpdate: n },
  r,
  i,
  a,
) {
  let o = { latestValues: Lt(r, i, a, e), renderState: t() };
  return (
    n &&
      ((o.onMount = (e) => n({ props: r, current: e, ...o })),
      (o.onUpdate = (e) => n(e))),
    o
  );
}
var It = (e) => (t, n) => {
  let r = (0, C.useContext)(nt),
    i = (0, C.useContext)(Oe),
    a = () => Ft(e, t, r, i);
  return n ? a() : De(a);
};
function Lt(e, t, n, r) {
  let i = {},
    a = r(e, {});
  for (let e in a) i[e] = Pt(a[e]);
  let { initial: o, animate: s } = e,
    c = st(e),
    l = ct(e);
  t &&
    l &&
    !c &&
    e.inherit !== !1 &&
    (o === void 0 && (o = t.initial), s === void 0 && (s = t.animate));
  let u = n ? n.initial === !1 : !1;
  u ||= o === !1;
  let d = u ? s : o;
  if (d && typeof d != `boolean` && !it(d)) {
    let t = Array.isArray(d) ? d : [d];
    for (let n = 0; n < t.length; n++) {
      let r = At(e, t[n]);
      if (r) {
        let { transitionEnd: e, transition: t, ...n } = r;
        for (let e in n) {
          let t = n[e];
          if (Array.isArray(t)) {
            let e = u ? t.length - 1 : 0;
            t = t[e];
          }
          t !== null && (i[e] = t);
        }
        for (let t in e) i[t] = e[t];
      }
    }
  }
  return i;
}
var Rt = [
    `transformPerspective`,
    `x`,
    `y`,
    `z`,
    `translateX`,
    `translateY`,
    `translateZ`,
    `scale`,
    `scaleX`,
    `scaleY`,
    `rotate`,
    `rotateX`,
    `rotateY`,
    `rotateZ`,
    `skew`,
    `skewX`,
    `skewY`,
  ],
  P = new Set(Rt),
  zt = (e) => (t) => typeof t == `string` && t.startsWith(e),
  Bt = zt(`--`),
  Vt = zt(`var(--`),
  Ht = (e) => (Vt(e) ? Ut.test(e.split(`/*`)[0].trim()) : !1),
  Ut =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
  Wt = (e, t) => (t && typeof e == `number` ? t.transform(e) : e),
  F = (e, t, n) => (n > t ? t : n < e ? e : n),
  Gt = {
    test: (e) => typeof e == `number`,
    parse: parseFloat,
    transform: (e) => e,
  },
  Kt = { ...Gt, transform: (e) => F(0, 1, e) },
  qt = { ...Gt, default: 1 },
  Jt = (e) => ({
    test: (t) =>
      typeof t == `string` && t.endsWith(e) && t.split(` `).length === 1,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  I = Jt(`deg`),
  L = Jt(`%`),
  R = Jt(`px`),
  Yt = Jt(`vh`),
  Xt = Jt(`vw`),
  Zt = {
    ...L,
    parse: (e) => L.parse(e) / 100,
    transform: (e) => L.transform(e * 100),
  },
  Qt = {
    borderWidth: R,
    borderTopWidth: R,
    borderRightWidth: R,
    borderBottomWidth: R,
    borderLeftWidth: R,
    borderRadius: R,
    radius: R,
    borderTopLeftRadius: R,
    borderTopRightRadius: R,
    borderBottomRightRadius: R,
    borderBottomLeftRadius: R,
    width: R,
    maxWidth: R,
    height: R,
    maxHeight: R,
    top: R,
    right: R,
    bottom: R,
    left: R,
    padding: R,
    paddingTop: R,
    paddingRight: R,
    paddingBottom: R,
    paddingLeft: R,
    margin: R,
    marginTop: R,
    marginRight: R,
    marginBottom: R,
    marginLeft: R,
    backgroundPositionX: R,
    backgroundPositionY: R,
  },
  $t = {
    rotate: I,
    rotateX: I,
    rotateY: I,
    rotateZ: I,
    scale: qt,
    scaleX: qt,
    scaleY: qt,
    scaleZ: qt,
    skew: I,
    skewX: I,
    skewY: I,
    distance: R,
    translateX: R,
    translateY: R,
    translateZ: R,
    x: R,
    y: R,
    z: R,
    perspective: R,
    transformPerspective: R,
    opacity: Kt,
    originX: Zt,
    originY: Zt,
    originZ: R,
  },
  en = { ...Gt, transform: Math.round },
  tn = {
    ...Qt,
    ...$t,
    zIndex: en,
    size: R,
    fillOpacity: Kt,
    strokeOpacity: Kt,
    numOctaves: en,
  },
  nn = {
    x: `translateX`,
    y: `translateY`,
    z: `translateZ`,
    transformPerspective: `perspective`,
  },
  rn = Rt.length;
function an(e, t, n) {
  let r = ``,
    i = !0;
  for (let a = 0; a < rn; a++) {
    let o = Rt[a],
      s = e[o];
    if (s === void 0) continue;
    let c = !0;
    if (
      ((c =
        typeof s == `number`
          ? s === +!!o.startsWith(`scale`)
          : parseFloat(s) === 0),
      !c || n)
    ) {
      let e = Wt(s, tn[o]);
      if (!c) {
        i = !1;
        let t = nn[o] || o;
        r += `${t}(${e}) `;
      }
      n && (t[o] = e);
    }
  }
  return ((r = r.trim()), n ? (r = n(t, i ? `` : r)) : i && (r = `none`), r);
}
function on(e, t, n) {
  let { style: r, vars: i, transformOrigin: a } = e,
    o = !1,
    s = !1;
  for (let e in t) {
    let n = t[e];
    if (P.has(e)) o = !0;
    else if (Bt(e)) i[e] = n;
    else {
      let t = Wt(n, tn[e]);
      e.startsWith(`origin`) ? ((s = !0), (a[e] = t)) : (r[e] = t);
    }
  }
  if (
    (t.transform ||
      (o || n
        ? (r.transform = an(t, e.transform, n))
        : (r.transform &&= `none`)),
    s)
  ) {
    let { originX: e = `50%`, originY: t = `50%`, originZ: n = 0 } = a;
    r.transformOrigin = `${e} ${t} ${n}`;
  }
}
var sn = { offset: `stroke-dashoffset`, array: `stroke-dasharray` },
  cn = { offset: `strokeDashoffset`, array: `strokeDasharray` };
function ln(e, t, n = 1, r = 0, i = !0) {
  e.pathLength = 1;
  let a = i ? sn : cn;
  e[a.offset] = R.transform(-r);
  let o = R.transform(t),
    s = R.transform(n);
  e[a.array] = `${o} ${s}`;
}
function un(e, t, n) {
  return typeof e == `string` ? e : R.transform(t + n * e);
}
function dn(e, t, n) {
  return `${un(t, e.x, e.width)} ${un(n, e.y, e.height)}`;
}
function fn(
  e,
  {
    attrX: t,
    attrY: n,
    attrScale: r,
    originX: i,
    originY: a,
    pathLength: o,
    pathSpacing: s = 1,
    pathOffset: c = 0,
    ...l
  },
  u,
  d,
) {
  if ((on(e, l, d), u)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  ((e.attrs = e.style), (e.style = {}));
  let { attrs: f, style: p, dimensions: m } = e;
  (f.transform && (m && (p.transform = f.transform), delete f.transform),
    m &&
      (i !== void 0 || a !== void 0 || p.transform) &&
      (p.transformOrigin = dn(
        m,
        i === void 0 ? 0.5 : i,
        a === void 0 ? 0.5 : a,
      )),
    t !== void 0 && (f.x = t),
    n !== void 0 && (f.y = n),
    r !== void 0 && (f.scale = r),
    o !== void 0 && ln(f, o, s, c, !1));
}
var pn = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} }),
  mn = () => ({ ...pn(), attrs: {} }),
  hn = (e) => typeof e == `string` && e.toLowerCase() === `svg`;
function gn(e, { style: t, vars: n }, r, i) {
  Object.assign(e.style, t, i && i.getProjectionStyles(r));
  for (let t in n) e.style.setProperty(t, n[t]);
}
var _n = new Set([
  `baseFrequency`,
  `diffuseConstant`,
  `kernelMatrix`,
  `kernelUnitLength`,
  `keySplines`,
  `keyTimes`,
  `limitingConeAngle`,
  `markerHeight`,
  `markerWidth`,
  `numOctaves`,
  `targetX`,
  `targetY`,
  `surfaceScale`,
  `specularConstant`,
  `specularExponent`,
  `stdDeviation`,
  `tableValues`,
  `viewBox`,
  `gradientTransform`,
  `pathLength`,
  `startOffset`,
  `textLength`,
  `lengthAdjust`,
]);
function vn(e, t, n, r) {
  gn(e, t, void 0, r);
  for (let n in t.attrs) e.setAttribute(_n.has(n) ? n : ht(n), t.attrs[n]);
}
var yn = {};
function bn(e) {
  Object.assign(yn, e);
}
function xn(e, { layout: t, layoutId: n }) {
  return (
    P.has(e) ||
    e.startsWith(`origin`) ||
    ((t || n !== void 0) && (!!yn[e] || e === `opacity`))
  );
}
function Sn(e, t, n) {
  let { style: r } = e,
    i = {};
  for (let a in r)
    (N(r[a]) ||
      (t.style && N(t.style[a])) ||
      xn(a, e) ||
      n?.getValue(a)?.liveStyle !== void 0) &&
      (i[a] = r[a]);
  return i;
}
function Cn(e, t, n) {
  let r = Sn(e, t, n);
  for (let n in e)
    if (N(e[n]) || N(t[n])) {
      let t =
        Rt.indexOf(n) === -1
          ? n
          : `attr` + n.charAt(0).toUpperCase() + n.substring(1);
      r[t] = e[n];
    }
  return r;
}
function wn(e, t) {
  try {
    t.dimensions =
      typeof e.getBBox == `function` ? e.getBBox() : e.getBoundingClientRect();
  } catch {
    t.dimensions = { x: 0, y: 0, width: 0, height: 0 };
  }
}
var Tn = [`x`, `y`, `width`, `height`, `cx`, `cy`, `r`],
  En = {
    useVisualState: It({
      scrapeMotionValuesFromProps: Cn,
      createRenderState: mn,
      onUpdate: ({
        props: e,
        prevProps: t,
        current: n,
        renderState: r,
        latestValues: i,
      }) => {
        if (!n) return;
        let a = !!e.drag;
        if (!a) {
          for (let e in i)
            if (P.has(e)) {
              a = !0;
              break;
            }
        }
        if (!a) return;
        let o = !t;
        if (t)
          for (let n = 0; n < Tn.length; n++) {
            let r = Tn[n];
            e[r] !== t[r] && (o = !0);
          }
        o &&
          A.read(() => {
            (wn(n, r),
              A.render(() => {
                (fn(r, i, hn(n.tagName), e.transformTemplate), vn(n, r));
              }));
          });
      },
    }),
  },
  Dn = {
    useVisualState: It({
      scrapeMotionValuesFromProps: Sn,
      createRenderState: pn,
    }),
  };
function On(e, t, n) {
  for (let r in t) !N(t[r]) && !xn(r, n) && (e[r] = t[r]);
}
function kn({ transformTemplate: e }, t) {
  return (0, C.useMemo)(() => {
    let n = pn();
    return (on(n, t, e), Object.assign({}, n.vars, n.style));
  }, [t]);
}
function An(e, t) {
  let n = e.style || {},
    r = {};
  return (On(r, n, e), Object.assign(r, kn(e, t)), r);
}
function jn(e, t) {
  let n = {},
    r = An(e, t);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((n.draggable = !1),
      (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = `none`),
      (r.touchAction =
        e.drag === !0 ? `none` : `pan-${e.drag === `x` ? `y` : `x`}`)),
    e.tabIndex === void 0 &&
      (e.onTap || e.onTapStart || e.whileTap) &&
      (n.tabIndex = 0),
    (n.style = r),
    n
  );
}
function Mn(e, t, n, r) {
  let i = (0, C.useMemo)(() => {
    let n = mn();
    return (
      fn(n, t, hn(r), e.transformTemplate),
      { ...n.attrs, style: { ...n.style } }
    );
  }, [t]);
  if (e.style) {
    let t = {};
    (On(t, e.style, e), (i.style = { ...t, ...i.style }));
  }
  return i;
}
function Nn(e = !1) {
  return (t, n, r, { latestValues: i }, a) => {
    let o = (Ot(t) ? Mn : jn)(n, i, a, t),
      s = et(n, typeof t == `string`, e),
      c = t === C.Fragment ? {} : { ...s, ...o, ref: r },
      { children: l } = n,
      u = (0, C.useMemo)(() => (N(l) ? l.get() : l), [l]);
    return (0, C.createElement)(t, { ...c, children: u });
  };
}
function Pn(e, t) {
  return function (n, { forwardMotionProps: r } = { forwardMotionProps: !1 }) {
    return Ct({
      ...(Ot(n) ? En : Dn),
      preloadedFeatures: e,
      useRender: Nn(r),
      createVisualElement: t,
      Component: n,
    });
  };
}
function Fn(e, t) {
  if (!Array.isArray(t)) return !1;
  let n = t.length;
  if (n !== e.length) return !1;
  for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
  return !0;
}
function In(e, t, n) {
  let r = e.getProps();
  return At(r, t, n === void 0 ? r.custom : n, e);
}
var Ln = Fe(() => window.ScrollTimeline !== void 0),
  Rn = class {
    constructor(e) {
      ((this.stop = () => this.runAll(`stop`)),
        (this.animations = e.filter(Boolean)));
    }
    get finished() {
      return Promise.all(
        this.animations.map((e) => (`finished` in e ? e.finished : e)),
      );
    }
    getAll(e) {
      return this.animations[0][e];
    }
    setAll(e, t) {
      for (let n = 0; n < this.animations.length; n++)
        this.animations[n][e] = t;
    }
    attachTimeline(e, t) {
      let n = this.animations.map((n) => {
        if (Ln() && n.attachTimeline) return n.attachTimeline(e);
        if (typeof t == `function`) return t(n);
      });
      return () => {
        n.forEach((e, t) => {
          (e && e(), this.animations[t].stop());
        });
      };
    }
    get time() {
      return this.getAll(`time`);
    }
    set time(e) {
      this.setAll(`time`, e);
    }
    get speed() {
      return this.getAll(`speed`);
    }
    set speed(e) {
      this.setAll(`speed`, e);
    }
    get startTime() {
      return this.getAll(`startTime`);
    }
    get duration() {
      let e = 0;
      for (let t = 0; t < this.animations.length; t++)
        e = Math.max(e, this.animations[t].duration);
      return e;
    }
    runAll(e) {
      this.animations.forEach((t) => t[e]());
    }
    flatten() {
      this.runAll(`flatten`);
    }
    play() {
      this.runAll(`play`);
    }
    pause() {
      this.runAll(`pause`);
    }
    cancel() {
      this.runAll(`cancel`);
    }
    complete() {
      this.runAll(`complete`);
    }
  },
  zn = class extends Rn {
    then(e, t) {
      return Promise.all(this.animations).then(e).catch(t);
    }
  };
function Bn(e, t) {
  return e ? e[t] || e.default || e : void 0;
}
var Vn = 2e4;
function Hn(e) {
  let t = 0,
    n = e.next(t);
  for (; !n.done && t < 2e4;) ((t += 50), (n = e.next(t)));
  return t >= 2e4 ? 1 / 0 : t;
}
function Un(e) {
  return typeof e == `function`;
}
function Wn(e, t) {
  ((e.timeline = t), (e.onfinish = null));
}
var Gn = (e) => Array.isArray(e) && typeof e[0] == `number`,
  Kn = { linearEasing: void 0 };
function qn(e, t) {
  let n = Fe(e);
  return () => Kn[t] ?? n();
}
var Jn = qn(() => {
    try {
      document
        .createElement(`div`)
        .animate({ opacity: 0 }, { easing: `linear(0, 1)` });
    } catch {
      return !1;
    }
    return !0;
  }, `linearEasing`),
  Yn = (e, t, n = 10) => {
    let r = ``,
      i = Math.max(Math.round(t / n), 2);
    for (let t = 0; t < i; t++) r += e(Ie(0, i - 1, t)) + `, `;
    return `linear(${r.substring(0, r.length - 2)})`;
  };
function Xn(e) {
  return !!(
    (typeof e == `function` && Jn()) ||
    !e ||
    (typeof e == `string` && (e in Qn || Jn())) ||
    Gn(e) ||
    (Array.isArray(e) && e.every(Xn))
  );
}
var Zn = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
  Qn = {
    linear: `linear`,
    ease: `ease`,
    easeIn: `ease-in`,
    easeOut: `ease-out`,
    easeInOut: `ease-in-out`,
    circIn: Zn([0, 0.65, 0.55, 1]),
    circOut: Zn([0.55, 0, 1, 0.45]),
    backIn: Zn([0.31, 0.01, 0.66, -0.59]),
    backOut: Zn([0.33, 1.53, 0.69, 0.99]),
  };
function $n(e, t) {
  if (e)
    return typeof e == `function` && Jn()
      ? Yn(e, t)
      : Gn(e)
        ? Zn(e)
        : Array.isArray(e)
          ? e.map((e) => $n(e, t) || Qn.easeOut)
          : Qn[e];
}
var z = { x: !1, y: !1 };
function er() {
  return z.x || z.y;
}
function tr(e, t, n) {
  if (e instanceof Element) return [e];
  if (typeof e == `string`) {
    let r = document;
    t && (r = t.current);
    let i = n?.[e] ?? r.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e);
}
function nr(e, t) {
  let n = tr(e),
    r = new AbortController();
  return [n, { passive: !0, ...t, signal: r.signal }, () => r.abort()];
}
function rr(e) {
  return (t) => {
    t.pointerType === `touch` || er() || e(t);
  };
}
function ir(e, t, n = {}) {
  let [r, i, a] = nr(e, n),
    o = rr((e) => {
      let { target: n } = e,
        r = t(e);
      if (typeof r != `function` || !n) return;
      let a = rr((e) => {
        (r(e), n.removeEventListener(`pointerleave`, a));
      });
      n.addEventListener(`pointerleave`, a, i);
    });
  return (
    r.forEach((e) => {
      e.addEventListener(`pointerenter`, o, i);
    }),
    a
  );
}
var ar = (e, t) => (t ? e === t || ar(e, t.parentElement) : !1),
  or = (e) =>
    e.pointerType === `mouse`
      ? typeof e.button != `number` || e.button <= 0
      : e.isPrimary !== !1,
  sr = new Set([`BUTTON`, `INPUT`, `SELECT`, `TEXTAREA`, `A`]);
function cr(e) {
  return sr.has(e.tagName) || e.tabIndex !== -1;
}
var lr = new WeakSet();
function ur(e) {
  return (t) => {
    t.key === `Enter` && e(t);
  };
}
function dr(e, t) {
  e.dispatchEvent(
    new PointerEvent(`pointer` + t, { isPrimary: !0, bubbles: !0 }),
  );
}
var fr = (e, t) => {
  let n = e.currentTarget;
  if (!n) return;
  let r = ur(() => {
    if (lr.has(n)) return;
    dr(n, `down`);
    let e = ur(() => {
      dr(n, `up`);
    });
    (n.addEventListener(`keyup`, e, t),
      n.addEventListener(`blur`, () => dr(n, `cancel`), t));
  });
  (n.addEventListener(`keydown`, r, t),
    n.addEventListener(`blur`, () => n.removeEventListener(`keydown`, r), t));
};
function pr(e) {
  return or(e) && !er();
}
function mr(e, t, n = {}) {
  let [r, i, a] = nr(e, n),
    o = (e) => {
      let r = e.currentTarget;
      if (!pr(e) || lr.has(r)) return;
      lr.add(r);
      let a = t(e),
        o = (e, t) => {
          (window.removeEventListener(`pointerup`, s),
            window.removeEventListener(`pointercancel`, c),
            pr(e) &&
              lr.has(r) &&
              (lr.delete(r), typeof a == `function` && a(e, { success: t })));
        },
        s = (e) => {
          o(e, n.useGlobalTarget || ar(r, e.target));
        },
        c = (e) => {
          o(e, !1);
        };
      (window.addEventListener(`pointerup`, s, i),
        window.addEventListener(`pointercancel`, c, i));
    };
  return (
    r.forEach((e) => {
      (!cr(e) && e.getAttribute(`tabindex`) === null && (e.tabIndex = 0),
        (n.useGlobalTarget ? window : e).addEventListener(`pointerdown`, o, i),
        e.addEventListener(`focus`, (e) => fr(e, i), i));
    }),
    a
  );
}
function hr(e) {
  return e === `x` || e === `y`
    ? z[e]
      ? null
      : ((z[e] = !0),
        () => {
          z[e] = !1;
        })
    : z.x || z.y
      ? null
      : ((z.x = z.y = !0),
        () => {
          z.x = z.y = !1;
        });
}
var gr = new Set([`width`, `height`, `top`, `left`, `right`, `bottom`, ...Rt]),
  _r;
function vr() {
  _r = void 0;
}
var B = {
  now: () => (
    _r === void 0 &&
      B.set(
        M.isProcessing || Le.useManualTiming ? M.timestamp : performance.now(),
      ),
    _r
  ),
  set: (e) => {
    ((_r = e), queueMicrotask(vr));
  },
};
function yr(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function br(e, t) {
  let n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
var xr = class {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return (yr(this.subscriptions, e), () => br(this.subscriptions, e));
  }
  notify(e, t, n) {
    let r = this.subscriptions.length;
    if (r) {
      if (r === 1) this.subscriptions[0](e, t, n);
      else
        for (let i = 0; i < r; i++) {
          let r = this.subscriptions[i];
          r && r(e, t, n);
        }
    }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
};
function Sr(e, t) {
  return t ? (1e3 / t) * e : 0;
}
var Cr = 30,
  wr = (e) => !isNaN(parseFloat(e)),
  Tr = { current: void 0 },
  Er = class {
    constructor(e, t = {}) {
      ((this.version = `11.18.2`),
        (this.canTrackVelocity = null),
        (this.events = {}),
        (this.updateAndNotify = (e, t = !0) => {
          let n = B.now();
          (this.updatedAt !== n && this.setPrevFrameValue(),
            (this.prev = this.current),
            this.setCurrent(e),
            this.current !== this.prev &&
              this.events.change &&
              this.events.change.notify(this.current),
            t &&
              this.events.renderRequest &&
              this.events.renderRequest.notify(this.current));
        }),
        (this.hasAnimated = !1),
        this.setCurrent(e),
        (this.owner = t.owner));
    }
    setCurrent(e) {
      ((this.current = e),
        (this.updatedAt = B.now()),
        this.canTrackVelocity === null &&
          e !== void 0 &&
          (this.canTrackVelocity = wr(this.current)));
    }
    setPrevFrameValue(e = this.current) {
      ((this.prevFrameValue = e), (this.prevUpdatedAt = this.updatedAt));
    }
    onChange(e) {
      return this.on(`change`, e);
    }
    on(e, t) {
      this.events[e] || (this.events[e] = new xr());
      let n = this.events[e].add(t);
      return e === `change`
        ? () => {
            (n(),
              A.read(() => {
                this.events.change.getSize() || this.stop();
              }));
          }
        : n;
    }
    clearListeners() {
      for (let e in this.events) this.events[e].clear();
    }
    attach(e, t) {
      ((this.passiveEffect = e), (this.stopPassiveEffect = t));
    }
    set(e, t = !0) {
      !t || !this.passiveEffect
        ? this.updateAndNotify(e, t)
        : this.passiveEffect(e, this.updateAndNotify);
    }
    setWithVelocity(e, t, n) {
      (this.set(t),
        (this.prev = void 0),
        (this.prevFrameValue = e),
        (this.prevUpdatedAt = this.updatedAt - n));
    }
    jump(e, t = !0) {
      (this.updateAndNotify(e),
        (this.prev = e),
        (this.prevUpdatedAt = this.prevFrameValue = void 0),
        t && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect());
    }
    get() {
      return (Tr.current && Tr.current.push(this), this.current);
    }
    getPrevious() {
      return this.prev;
    }
    getVelocity() {
      let e = B.now();
      if (
        !this.canTrackVelocity ||
        this.prevFrameValue === void 0 ||
        e - this.updatedAt > Cr
      )
        return 0;
      let t = Math.min(this.updatedAt - this.prevUpdatedAt, Cr);
      return Sr(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
    }
    start(e) {
      return (
        this.stop(),
        new Promise((t) => {
          ((this.hasAnimated = !0),
            (this.animation = e(t)),
            this.events.animationStart && this.events.animationStart.notify());
        }).then(() => {
          (this.events.animationComplete &&
            this.events.animationComplete.notify(),
            this.clearAnimation());
        })
      );
    }
    stop() {
      (this.animation &&
        (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation());
    }
    isAnimating() {
      return !!this.animation;
    }
    clearAnimation() {
      delete this.animation;
    }
    destroy() {
      (this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect());
    }
  };
function Dr(e, t) {
  return new Er(e, t);
}
function Or(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Dr(n));
}
function kr(e, t) {
  let { transitionEnd: n = {}, transition: r = {}, ...i } = In(e, t) || {};
  i = { ...i, ...n };
  for (let t in i) Or(e, t, Nt(i[t]));
}
function Ar(e) {
  return !!(N(e) && e.add);
}
function jr(e, t) {
  let n = e.getValue(`willChange`);
  if (Ar(n)) return n.add(t);
}
function Mr(e) {
  return e.props[gt];
}
var Nr = { current: !1 },
  Pr = (e, t, n) =>
    (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
  Fr = 1e-7,
  Ir = 12;
function Lr(e, t, n, r, i) {
  let a,
    o,
    s = 0;
  do ((o = t + (n - t) / 2), (a = Pr(o, r, i) - e), a > 0 ? (n = o) : (t = o));
  while (Math.abs(a) > Fr && ++s < Ir);
  return o;
}
function Rr(e, t, n, r) {
  if (e === t && n === r) return D;
  let i = (t) => Lr(t, 0, 1, e, n);
  return (e) => (e === 0 || e === 1 ? e : Pr(i(e), t, r));
}
var zr = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2),
  Br = (e) => (t) => 1 - e(1 - t),
  Vr = Rr(0.33, 1.53, 0.69, 0.99),
  Hr = Br(Vr),
  Ur = zr(Hr),
  Wr = (e) => ((e *= 2) < 1 ? 0.5 * Hr(e) : 0.5 * (2 - 2 ** (-10 * (e - 1)))),
  Gr = (e) => 1 - Math.sin(Math.acos(e)),
  Kr = Br(Gr),
  qr = zr(Gr),
  Jr = (e) => /^0[^.\s]+$/u.test(e);
function Yr(e) {
  return typeof e == `number`
    ? e === 0
    : e === null || e === `none` || e === `0` || Jr(e);
}
var Xr = (e) => Math.round(e * 1e5) / 1e5,
  Zr = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Qr(e) {
  return e == null;
}
var $r =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  ei = (e, t) => (n) =>
    !!(
      (typeof n == `string` && $r.test(n) && n.startsWith(e)) ||
      (t && !Qr(n) && Object.prototype.hasOwnProperty.call(n, t))
    ),
  ti = (e, t, n) => (r) => {
    if (typeof r != `string`) return r;
    let [i, a, o, s] = r.match(Zr);
    return {
      [e]: parseFloat(i),
      [t]: parseFloat(a),
      [n]: parseFloat(o),
      alpha: s === void 0 ? 1 : parseFloat(s),
    };
  },
  ni = (e) => F(0, 255, e),
  ri = { ...Gt, transform: (e) => Math.round(ni(e)) },
  V = {
    test: ei(`rgb`, `red`),
    parse: ti(`red`, `green`, `blue`),
    transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
      `rgba(` +
      ri.transform(e) +
      `, ` +
      ri.transform(t) +
      `, ` +
      ri.transform(n) +
      `, ` +
      Xr(Kt.transform(r)) +
      `)`,
  };
function ii(e) {
  let t = ``,
    n = ``,
    r = ``,
    i = ``;
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (n = e.substring(3, 5)),
        (r = e.substring(5, 7)),
        (i = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (n = e.substring(2, 3)),
        (r = e.substring(3, 4)),
        (i = e.substring(4, 5)),
        (t += t),
        (n += n),
        (r += r),
        (i += i)),
    {
      red: parseInt(t, 16),
      green: parseInt(n, 16),
      blue: parseInt(r, 16),
      alpha: i ? parseInt(i, 16) / 255 : 1,
    }
  );
}
var ai = { test: ei(`#`), parse: ii, transform: V.transform },
  oi = {
    test: ei(`hsl`, `hue`),
    parse: ti(`hue`, `saturation`, `lightness`),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
      `hsla(` +
      Math.round(e) +
      `, ` +
      L.transform(Xr(t)) +
      `, ` +
      L.transform(Xr(n)) +
      `, ` +
      Xr(Kt.transform(r)) +
      `)`,
  },
  H = {
    test: (e) => V.test(e) || ai.test(e) || oi.test(e),
    parse: (e) =>
      V.test(e) ? V.parse(e) : oi.test(e) ? oi.parse(e) : ai.parse(e),
    transform: (e) =>
      typeof e == `string`
        ? e
        : e.hasOwnProperty(`red`)
          ? V.transform(e)
          : oi.transform(e),
  },
  si =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function ci(e) {
  return (
    isNaN(e) &&
    typeof e == `string` &&
    (e.match(Zr)?.length || 0) + (e.match(si)?.length || 0) > 0
  );
}
var li = `number`,
  ui = `color`,
  di = `var`,
  fi = `var(`,
  pi = "${}",
  mi =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function hi(e) {
  let t = e.toString(),
    n = [],
    r = { color: [], number: [], var: [] },
    i = [],
    a = 0;
  return {
    values: n,
    split: t
      .replace(
        mi,
        (e) => (
          H.test(e)
            ? (r.color.push(a), i.push(ui), n.push(H.parse(e)))
            : e.startsWith(fi)
              ? (r.var.push(a), i.push(di), n.push(e))
              : (r.number.push(a), i.push(li), n.push(parseFloat(e))),
          ++a,
          pi
        ),
      )
      .split(pi),
    indexes: r,
    types: i,
  };
}
function gi(e) {
  return hi(e).values;
}
function _i(e) {
  let { split: t, types: n } = hi(e),
    r = t.length;
  return (e) => {
    let i = ``;
    for (let a = 0; a < r; a++)
      if (((i += t[a]), e[a] !== void 0)) {
        let t = n[a];
        i += t === li ? Xr(e[a]) : t === ui ? H.transform(e[a]) : e[a];
      }
    return i;
  };
}
var vi = (e) => (typeof e == `number` ? 0 : e);
function yi(e) {
  let t = gi(e);
  return _i(e)(t.map(vi));
}
var U = { test: ci, parse: gi, createTransformer: _i, getAnimatableNone: yi },
  bi = new Set([`brightness`, `contrast`, `saturate`, `opacity`]);
function xi(e) {
  let [t, n] = e.slice(0, -1).split(`(`);
  if (t === `drop-shadow`) return e;
  let [r] = n.match(Zr) || [];
  if (!r) return e;
  let i = n.replace(r, ``),
    a = +!!bi.has(t);
  return (r !== n && (a *= 100), t + `(` + a + i + `)`);
}
var Si = /\b([a-z-]*)\(.*?\)/gu,
  Ci = {
    ...U,
    getAnimatableNone: (e) => {
      let t = e.match(Si);
      return t ? t.map(xi).join(` `) : e;
    },
  },
  wi = {
    ...tn,
    color: H,
    backgroundColor: H,
    outlineColor: H,
    fill: H,
    stroke: H,
    borderColor: H,
    borderTopColor: H,
    borderRightColor: H,
    borderBottomColor: H,
    borderLeftColor: H,
    filter: Ci,
    WebkitFilter: Ci,
  },
  Ti = (e) => wi[e];
function Ei(e, t) {
  let n = Ti(e);
  return (
    n !== Ci && (n = U),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
  );
}
var Di = new Set([`auto`, `none`, `0`]);
function Oi(e, t, n) {
  let r = 0,
    i;
  for (; r < e.length && !i;) {
    let t = e[r];
    (typeof t == `string` && !Di.has(t) && hi(t).values.length && (i = e[r]),
      r++);
  }
  if (i && n) for (let r of t) e[r] = Ei(n, i);
}
var ki = (e) => e === Gt || e === R,
  Ai = (e, t) => parseFloat(e.split(`, `)[t]),
  ji =
    (e, t) =>
    (n, { transform: r }) => {
      if (r === `none` || !r) return 0;
      let i = r.match(/^matrix3d\((.+)\)$/u);
      if (i) return Ai(i[1], t);
      {
        let t = r.match(/^matrix\((.+)\)$/u);
        return t ? Ai(t[1], e) : 0;
      }
    },
  Mi = new Set([`x`, `y`, `z`]),
  Ni = Rt.filter((e) => !Mi.has(e));
function Pi(e) {
  let t = [];
  return (
    Ni.forEach((n) => {
      let r = e.getValue(n);
      r !== void 0 && (t.push([n, r.get()]), r.set(+!!n.startsWith(`scale`)));
    }),
    t
  );
}
var Fi = {
  width: ({ x: e }, { paddingLeft: t = `0`, paddingRight: n = `0` }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = `0`, paddingBottom: n = `0` }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  x: ji(4, 13),
  y: ji(5, 14),
};
((Fi.translateX = Fi.x), (Fi.translateY = Fi.y));
var W = new Set(),
  Ii = !1,
  Li = !1;
function Ri() {
  if (Li) {
    let e = Array.from(W).filter((e) => e.needsMeasurement),
      t = new Set(e.map((e) => e.element)),
      n = new Map();
    (t.forEach((e) => {
      let t = Pi(e);
      t.length && (n.set(e, t), e.render());
    }),
      e.forEach((e) => e.measureInitialState()),
      t.forEach((e) => {
        e.render();
        let t = n.get(e);
        t &&
          t.forEach(([t, n]) => {
            var r;
            (r = e.getValue(t)) == null || r.set(n);
          });
      }),
      e.forEach((e) => e.measureEndState()),
      e.forEach((e) => {
        e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY);
      }));
  }
  ((Li = !1), (Ii = !1), W.forEach((e) => e.complete()), W.clear());
}
function zi() {
  W.forEach((e) => {
    (e.readKeyframes(), e.needsMeasurement && (Li = !0));
  });
}
function Bi() {
  (zi(), Ri());
}
var Vi = class {
    constructor(e, t, n, r, i, a = !1) {
      ((this.isComplete = !1),
        (this.isAsync = !1),
        (this.needsMeasurement = !1),
        (this.isScheduled = !1),
        (this.unresolvedKeyframes = [...e]),
        (this.onComplete = t),
        (this.name = n),
        (this.motionValue = r),
        (this.element = i),
        (this.isAsync = a));
    }
    scheduleResolve() {
      ((this.isScheduled = !0),
        this.isAsync
          ? (W.add(this), Ii || ((Ii = !0), A.read(zi), A.resolveKeyframes(Ri)))
          : (this.readKeyframes(), this.complete()));
    }
    readKeyframes() {
      let {
        unresolvedKeyframes: e,
        name: t,
        element: n,
        motionValue: r,
      } = this;
      for (let i = 0; i < e.length; i++)
        if (e[i] === null) {
          if (i === 0) {
            let i = r?.get(),
              a = e[e.length - 1];
            if (i !== void 0) e[0] = i;
            else if (n && t) {
              let r = n.readValue(t, a);
              r != null && (e[0] = r);
            }
            (e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]));
          } else e[i] = e[i - 1];
        }
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete() {
      ((this.isComplete = !0),
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe),
        W.delete(this));
    }
    cancel() {
      this.isComplete || ((this.isScheduled = !1), W.delete(this));
    }
    resume() {
      this.isComplete || this.scheduleResolve();
    }
  },
  Hi = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),
  Ui = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function Wi(e) {
  let t = Ui.exec(e);
  if (!t) return [,];
  let [, n, r, i] = t;
  return [`--${n ?? r}`, i];
}
var Gi = 4;
function Ki(e, t, n = 1) {
  Pe(
    n <= Gi,
    `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`,
  );
  let [r, i] = Wi(e);
  if (!r) return;
  let a = window.getComputedStyle(t).getPropertyValue(r);
  if (a) {
    let e = a.trim();
    return Hi(e) ? parseFloat(e) : e;
  }
  return Ht(i) ? Ki(i, t, n + 1) : i;
}
var qi = (e) => (t) => t.test(e),
  Ji = [Gt, R, L, I, Xt, Yt, { test: (e) => e === `auto`, parse: (e) => e }],
  Yi = (e) => Ji.find(qi(e)),
  Xi = class extends Vi {
    constructor(e, t, n, r, i) {
      super(e, t, n, r, i, !0);
    }
    readKeyframes() {
      let { unresolvedKeyframes: e, element: t, name: n } = this;
      if (!t || !t.current) return;
      super.readKeyframes();
      for (let n = 0; n < e.length; n++) {
        let r = e[n];
        if (typeof r == `string` && ((r = r.trim()), Ht(r))) {
          let i = Ki(r, t.current);
          (i !== void 0 && (e[n] = i),
            n === e.length - 1 && (this.finalKeyframe = r));
        }
      }
      if ((this.resolveNoneKeyframes(), !gr.has(n) || e.length !== 2)) return;
      let [r, i] = e,
        a = Yi(r),
        o = Yi(i);
      if (a !== o) {
        if (ki(a) && ki(o))
          for (let t = 0; t < e.length; t++) {
            let n = e[t];
            typeof n == `string` && (e[t] = parseFloat(n));
          }
        else this.needsMeasurement = !0;
      }
    }
    resolveNoneKeyframes() {
      let { unresolvedKeyframes: e, name: t } = this,
        n = [];
      for (let t = 0; t < e.length; t++) Yr(e[t]) && n.push(t);
      n.length && Oi(e, n, t);
    }
    measureInitialState() {
      let { element: e, unresolvedKeyframes: t, name: n } = this;
      if (!e || !e.current) return;
      (n === `height` && (this.suspendedScrollY = window.pageYOffset),
        (this.measuredOrigin = Fi[n](
          e.measureViewportBox(),
          window.getComputedStyle(e.current),
        )),
        (t[0] = this.measuredOrigin));
      let r = t[t.length - 1];
      r !== void 0 && e.getValue(n, r).jump(r, !1);
    }
    measureEndState() {
      let { element: e, name: t, unresolvedKeyframes: n } = this;
      if (!e || !e.current) return;
      let r = e.getValue(t);
      r && r.jump(this.measuredOrigin, !1);
      let i = n.length - 1,
        a = n[i];
      ((n[i] = Fi[t](
        e.measureViewportBox(),
        window.getComputedStyle(e.current),
      )),
        a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a),
        this.removedTransforms?.length &&
          this.removedTransforms.forEach(([t, n]) => {
            e.getValue(t).set(n);
          }),
        this.resolveNoneKeyframes());
    }
  },
  Zi = (e, t) =>
    t !== `zIndex` &&
    !!(
      typeof e == `number` ||
      Array.isArray(e) ||
      (typeof e == `string` &&
        (U.test(e) || e === `0`) &&
        !e.startsWith(`url(`))
    );
function Qi(e) {
  let t = e[0];
  if (e.length === 1) return !0;
  for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function $i(e, t, n, r) {
  let i = e[0];
  if (i === null) return !1;
  if (t === `display` || t === `visibility`) return !0;
  let a = e[e.length - 1],
    o = Zi(i, t),
    s = Zi(a, t);
  return (
    Ne(
      o === s,
      `You are trying to animate ${t} from "${i}" to "${a}". ${i} is not an animatable value - to enable this animation set ${i} to a value animatable to ${a} via the \`style\` property.`,
    ),
    !o || !s ? !1 : Qi(e) || ((n === `spring` || Un(n)) && r)
  );
}
var ea = (e) => e !== null;
function ta(e, { repeat: t, repeatType: n = `loop` }, r) {
  let i = e.filter(ea),
    a = t && n !== `loop` && t % 2 == 1 ? 0 : i.length - 1;
  return !a || r === void 0 ? i[a] : r;
}
var na = 40,
  ra = class {
    constructor({
      autoplay: e = !0,
      delay: t = 0,
      type: n = `keyframes`,
      repeat: r = 0,
      repeatDelay: i = 0,
      repeatType: a = `loop`,
      ...o
    }) {
      ((this.isStopped = !1),
        (this.hasAttemptedResolve = !1),
        (this.createdAt = B.now()),
        (this.options = {
          autoplay: e,
          delay: t,
          type: n,
          repeat: r,
          repeatDelay: i,
          repeatType: a,
          ...o,
        }),
        this.updateFinishedPromise());
    }
    calcStartTime() {
      return this.resolvedAt && this.resolvedAt - this.createdAt > na
        ? this.resolvedAt
        : this.createdAt;
    }
    get resolved() {
      return (
        !this._resolved && !this.hasAttemptedResolve && Bi(),
        this._resolved
      );
    }
    onKeyframesResolved(e, t) {
      ((this.resolvedAt = B.now()), (this.hasAttemptedResolve = !0));
      let {
        name: n,
        type: r,
        velocity: i,
        delay: a,
        onComplete: o,
        onUpdate: s,
        isGenerator: c,
      } = this.options;
      if (!c && !$i(e, n, r, i)) {
        if (Nr.current || !a) {
          (s && s(ta(e, this.options, t)),
            o && o(),
            this.resolveFinishedPromise());
          return;
        }
        this.options.duration = 0;
      }
      let l = this.initPlayback(e, t);
      l !== !1 &&
        ((this._resolved = { keyframes: e, finalKeyframe: t, ...l }),
        this.onPostResolved());
    }
    onPostResolved() {}
    then(e, t) {
      return this.currentFinishedPromise.then(e, t);
    }
    flatten() {
      ((this.options.type = `keyframes`), (this.options.ease = `linear`));
    }
    updateFinishedPromise() {
      this.currentFinishedPromise = new Promise((e) => {
        this.resolveFinishedPromise = e;
      });
    }
  },
  G = (e, t, n) => e + (t - e) * n;
function ia(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6
      ? e + (t - e) * 6 * n
      : n < 1 / 2
        ? t
        : n < 2 / 3
          ? e + (t - e) * (2 / 3 - n) * 6
          : e
  );
}
function aa({ hue: e, saturation: t, lightness: n, alpha: r }) {
  ((e /= 360), (t /= 100), (n /= 100));
  let i = 0,
    a = 0,
    o = 0;
  if (!t) i = a = o = n;
  else {
    let r = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - r;
    ((i = ia(s, r, e + 1 / 3)), (a = ia(s, r, e)), (o = ia(s, r, e - 1 / 3)));
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(a * 255),
    blue: Math.round(o * 255),
    alpha: r,
  };
}
function oa(e, t) {
  return (n) => (n > 0 ? t : e);
}
var sa = (e, t, n) => {
    let r = e * e,
      i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i);
  },
  ca = [ai, V, oi],
  la = (e) => ca.find((t) => t.test(e));
function ua(e) {
  let t = la(e);
  if (
    (Ne(
      !!t,
      `'${e}' is not an animatable color. Use the equivalent color code instead.`,
    ),
    !t)
  )
    return !1;
  let n = t.parse(e);
  return (t === oi && (n = aa(n)), n);
}
var da = (e, t) => {
    let n = ua(e),
      r = ua(t);
    if (!n || !r) return oa(e, t);
    let i = { ...n };
    return (e) => (
      (i.red = sa(n.red, r.red, e)),
      (i.green = sa(n.green, r.green, e)),
      (i.blue = sa(n.blue, r.blue, e)),
      (i.alpha = G(n.alpha, r.alpha, e)),
      V.transform(i)
    );
  },
  fa = (e, t) => (n) => t(e(n)),
  pa = (...e) => e.reduce(fa),
  ma = new Set([`none`, `hidden`]);
function ha(e, t) {
  return ma.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
}
function ga(e, t) {
  return (n) => G(e, t, n);
}
function _a(e) {
  return typeof e == `number`
    ? ga
    : typeof e == `string`
      ? Ht(e)
        ? oa
        : H.test(e)
          ? da
          : xa
      : Array.isArray(e)
        ? va
        : typeof e == `object`
          ? H.test(e)
            ? da
            : ya
          : oa;
}
function va(e, t) {
  let n = [...e],
    r = n.length,
    i = e.map((e, n) => _a(e)(e, t[n]));
  return (e) => {
    for (let t = 0; t < r; t++) n[t] = i[t](e);
    return n;
  };
}
function ya(e, t) {
  let n = { ...e, ...t },
    r = {};
  for (let i in n)
    e[i] !== void 0 && t[i] !== void 0 && (r[i] = _a(e[i])(e[i], t[i]));
  return (e) => {
    for (let t in r) n[t] = r[t](e);
    return n;
  };
}
function ba(e, t) {
  let n = [],
    r = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    let a = t.types[i],
      o = e.indexes[a][r[a]],
      s = e.values[o] ?? 0;
    ((n[i] = s), r[a]++);
  }
  return n;
}
var xa = (e, t) => {
  let n = U.createTransformer(t),
    r = hi(e),
    i = hi(t);
  return r.indexes.var.length === i.indexes.var.length &&
    r.indexes.color.length === i.indexes.color.length &&
    r.indexes.number.length >= i.indexes.number.length
    ? (ma.has(e) && !i.values.length) || (ma.has(t) && !r.values.length)
      ? ha(e, t)
      : pa(va(ba(r, i), i.values), n)
    : (Ne(
        !0,
        `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,
      ),
      oa(e, t));
};
function Sa(e, t, n) {
  return typeof e == `number` && typeof t == `number` && typeof n == `number`
    ? G(e, t, n)
    : _a(e)(e, t);
}
var Ca = 5;
function wa(e, t, n) {
  let r = Math.max(t - Ca, 0);
  return Sr(n - e(r), t - r);
}
var K = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  Ta = 0.001;
function Ea({
  duration: e = K.duration,
  bounce: t = K.bounce,
  velocity: n = K.velocity,
  mass: r = K.mass,
}) {
  let i, a;
  Ne(e <= O(K.maxDuration), `Spring duration must be 10 seconds or less`);
  let o = 1 - t;
  ((o = F(K.minDamping, K.maxDamping, o)),
    (e = F(K.minDuration, K.maxDuration, k(e))),
    o < 1
      ? ((i = (t) => {
          let r = t * o,
            i = r * e,
            a = r - n,
            s = ka(t, o),
            c = Math.exp(-i);
          return Ta - (a / s) * c;
        }),
        (a = (t) => {
          let r = t * o * e,
            a = r * n + n,
            s = o ** 2 * t ** 2 * e,
            c = Math.exp(-r),
            l = ka(t ** 2, o);
          return ((-i(t) + Ta > 0 ? -1 : 1) * ((a - s) * c)) / l;
        }))
      : ((i = (t) => -0.001 + Math.exp(-t * e) * ((t - n) * e + 1)),
        (a = (t) => Math.exp(-t * e) * ((n - t) * (e * e)))));
  let s = 5 / e,
    c = Oa(i, a, s);
  if (((e = O(e)), isNaN(c)))
    return { stiffness: K.stiffness, damping: K.damping, duration: e };
  {
    let t = c ** 2 * r;
    return { stiffness: t, damping: o * 2 * Math.sqrt(r * t), duration: e };
  }
}
var Da = 12;
function Oa(e, t, n) {
  let r = n;
  for (let n = 1; n < Da; n++) r -= e(r) / t(r);
  return r;
}
function ka(e, t) {
  return e * Math.sqrt(1 - t * t);
}
var Aa = [`duration`, `bounce`],
  ja = [`stiffness`, `damping`, `mass`];
function Ma(e, t) {
  return t.some((t) => e[t] !== void 0);
}
function Na(e) {
  let t = {
    velocity: K.velocity,
    stiffness: K.stiffness,
    damping: K.damping,
    mass: K.mass,
    isResolvedFromDuration: !1,
    ...e,
  };
  if (!Ma(e, ja) && Ma(e, Aa)) {
    if (e.visualDuration) {
      let n = e.visualDuration,
        r = (2 * Math.PI) / (n * 1.2),
        i = r * r,
        a = 2 * F(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = { ...t, mass: K.mass, stiffness: i, damping: a };
    } else {
      let n = Ea(e);
      ((t = { ...t, ...n, mass: K.mass }), (t.isResolvedFromDuration = !0));
    }
  }
  return t;
}
function Pa(e = K.visualDuration, t = K.bounce) {
  let n =
      typeof e == `object`
        ? e
        : { visualDuration: e, keyframes: [0, 1], bounce: t },
    { restSpeed: r, restDelta: i } = n,
    a = n.keyframes[0],
    o = n.keyframes[n.keyframes.length - 1],
    s = { done: !1, value: a },
    {
      stiffness: c,
      damping: l,
      mass: u,
      duration: d,
      velocity: f,
      isResolvedFromDuration: p,
    } = Na({ ...n, velocity: -k(n.velocity || 0) }),
    m = f || 0,
    h = l / (2 * Math.sqrt(c * u)),
    g = o - a,
    _ = k(Math.sqrt(c / u)),
    v = Math.abs(g) < 5;
  ((r ||= v ? K.restSpeed.granular : K.restSpeed.default),
    (i ||= v ? K.restDelta.granular : K.restDelta.default));
  let y;
  if (h < 1) {
    let e = ka(_, h);
    y = (t) => {
      let n = Math.exp(-h * _ * t);
      return (
        o - n * (((m + h * _ * g) / e) * Math.sin(e * t) + g * Math.cos(e * t))
      );
    };
  } else if (h === 1) y = (e) => o - Math.exp(-_ * e) * (g + (m + _ * g) * e);
  else {
    let e = _ * Math.sqrt(h * h - 1);
    y = (t) => {
      let n = Math.exp(-h * _ * t),
        r = Math.min(e * t, 300);
      return (
        o - (n * ((m + h * _ * g) * Math.sinh(r) + e * g * Math.cosh(r))) / e
      );
    };
  }
  let b = {
    calculatedDuration: (p && d) || null,
    next: (e) => {
      let t = y(e);
      if (p) s.done = e >= d;
      else {
        let n = 0;
        h < 1 && (n = e === 0 ? O(m) : wa(y, e, t));
        let a = Math.abs(n) <= r,
          c = Math.abs(o - t) <= i;
        s.done = a && c;
      }
      return ((s.value = s.done ? o : t), s);
    },
    toString: () => {
      let e = Math.min(Hn(b), Vn),
        t = Yn((t) => b.next(e * t).value, e, 30);
      return e + `ms ` + t;
    },
  };
  return b;
}
function Fa({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: i = 10,
  bounceStiffness: a = 500,
  modifyTarget: o,
  min: s,
  max: c,
  restDelta: l = 0.5,
  restSpeed: u,
}) {
  let d = e[0],
    f = { done: !1, value: d },
    p = (e) => (s !== void 0 && e < s) || (c !== void 0 && e > c),
    m = (e) =>
      s === void 0
        ? c
        : c === void 0 || Math.abs(s - e) < Math.abs(c - e)
          ? s
          : c,
    h = n * t,
    g = d + h,
    _ = o === void 0 ? g : o(g);
  _ !== g && (h = _ - d);
  let v = (e) => -h * Math.exp(-e / r),
    y = (e) => _ + v(e),
    b = (e) => {
      let t = v(e),
        n = y(e);
      ((f.done = Math.abs(t) <= l), (f.value = f.done ? _ : n));
    },
    x,
    S,
    ee = (e) => {
      p(f.value) &&
        ((x = e),
        (S = Pa({
          keyframes: [f.value, m(f.value)],
          velocity: wa(y, e, f.value),
          damping: i,
          stiffness: a,
          restDelta: l,
          restSpeed: u,
        })));
    };
  return (
    ee(0),
    {
      calculatedDuration: null,
      next: (e) => {
        let t = !1;
        return (
          !S && x === void 0 && ((t = !0), b(e), ee(e)),
          x !== void 0 && e >= x ? S.next(e - x) : (!t && b(e), f)
        );
      },
    }
  );
}
var Ia = Rr(0.42, 0, 1, 1),
  La = Rr(0, 0, 0.58, 1),
  Ra = Rr(0.42, 0, 0.58, 1),
  za = (e) => Array.isArray(e) && typeof e[0] != `number`,
  Ba = {
    linear: D,
    easeIn: Ia,
    easeInOut: Ra,
    easeOut: La,
    circIn: Gr,
    circInOut: qr,
    circOut: Kr,
    backIn: Hr,
    backInOut: Ur,
    backOut: Vr,
    anticipate: Wr,
  },
  Va = (e) => {
    if (Gn(e)) {
      Pe(
        e.length === 4,
        `Cubic bezier arrays must contain four numerical values.`,
      );
      let [t, n, r, i] = e;
      return Rr(t, n, r, i);
    }
    return typeof e == `string`
      ? (Pe(Ba[e] !== void 0, `Invalid easing type '${e}'`), Ba[e])
      : e;
  };
function Ha(e, t, n) {
  let r = [],
    i = n || Sa,
    a = e.length - 1;
  for (let n = 0; n < a; n++) {
    let a = i(e[n], e[n + 1]);
    (t && (a = pa(Array.isArray(t) ? t[n] || D : t, a)), r.push(a));
  }
  return r;
}
function Ua(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
  let a = e.length;
  if (
    (Pe(a === t.length, `Both input and output ranges must be the same length`),
    a === 1)
  )
    return () => t[0];
  if (a === 2 && t[0] === t[1]) return () => t[1];
  let o = e[0] === e[1];
  e[0] > e[a - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  let s = Ha(t, r, i),
    c = s.length,
    l = (n) => {
      if (o && n < e[0]) return t[0];
      let r = 0;
      if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
      let i = Ie(e[r], e[r + 1], n);
      return s[r](i);
    };
  return n ? (t) => l(F(e[0], e[a - 1], t)) : l;
}
function Wa(e, t) {
  let n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    let i = Ie(0, t, r);
    e.push(G(n, 1, i));
  }
}
function Ga(e) {
  let t = [0];
  return (Wa(t, e.length - 1), t);
}
function Ka(e, t) {
  return e.map((e) => e * t);
}
function qa(e, t) {
  return e.map(() => t || Ra).splice(0, e.length - 1);
}
function Ja({
  duration: e = 300,
  keyframes: t,
  times: n,
  ease: r = `easeInOut`,
}) {
  let i = za(r) ? r.map(Va) : Va(r),
    a = { done: !1, value: t[0] },
    o = Ua(Ka(n && n.length === t.length ? n : Ga(t), e), t, {
      ease: Array.isArray(i) ? i : qa(t, i),
    });
  return {
    calculatedDuration: e,
    next: (t) => ((a.value = o(t)), (a.done = t >= e), a),
  };
}
var Ya = (e) => {
    let t = ({ timestamp: t }) => e(t);
    return {
      start: () => A.update(t, !0),
      stop: () => j(t),
      now: () => (M.isProcessing ? M.timestamp : B.now()),
    };
  },
  Xa = { decay: Fa, inertia: Fa, tween: Ja, keyframes: Ja, spring: Pa },
  Za = (e) => e / 100,
  Qa = class extends ra {
    constructor(e) {
      (super(e),
        (this.holdTime = null),
        (this.cancelTime = null),
        (this.currentTime = 0),
        (this.playbackSpeed = 1),
        (this.pendingPlayState = `running`),
        (this.startTime = null),
        (this.state = `idle`),
        (this.stop = () => {
          if (
            (this.resolver.cancel(),
            (this.isStopped = !0),
            this.state === `idle`)
          )
            return;
          this.teardown();
          let { onStop: e } = this.options;
          e && e();
        }));
      let { name: t, motionValue: n, element: r, keyframes: i } = this.options,
        a = r?.KeyframeResolver || Vi,
        o = (e, t) => this.onKeyframesResolved(e, t);
      ((this.resolver = new a(i, o, t, n, r)), this.resolver.scheduleResolve());
    }
    flatten() {
      (super.flatten(),
        this._resolved &&
          Object.assign(
            this._resolved,
            this.initPlayback(this._resolved.keyframes),
          ));
    }
    initPlayback(e) {
      let {
          type: t = `keyframes`,
          repeat: n = 0,
          repeatDelay: r = 0,
          repeatType: i,
          velocity: a = 0,
        } = this.options,
        o = Un(t) ? t : Xa[t] || Ja,
        s,
        c;
      o !== Ja &&
        typeof e[0] != `number` &&
        ((s = pa(Za, Sa(e[0], e[1]))), (e = [0, 100]));
      let l = o({ ...this.options, keyframes: e });
      (i === `mirror` &&
        (c = o({ ...this.options, keyframes: [...e].reverse(), velocity: -a })),
        l.calculatedDuration === null && (l.calculatedDuration = Hn(l)));
      let { calculatedDuration: u } = l,
        d = u + r,
        f = d * (n + 1) - r;
      return {
        generator: l,
        mirroredGenerator: c,
        mapPercentToKeyframes: s,
        calculatedDuration: u,
        resolvedDuration: d,
        totalDuration: f,
      };
    }
    onPostResolved() {
      let { autoplay: e = !0 } = this.options;
      (this.play(),
        this.pendingPlayState === `paused` || !e
          ? this.pause()
          : (this.state = this.pendingPlayState));
    }
    tick(e, t = !1) {
      let { resolved: n } = this;
      if (!n) {
        let { keyframes: e } = this.options;
        return { done: !0, value: e[e.length - 1] };
      }
      let {
        finalKeyframe: r,
        generator: i,
        mirroredGenerator: a,
        mapPercentToKeyframes: o,
        keyframes: s,
        calculatedDuration: c,
        totalDuration: l,
        resolvedDuration: u,
      } = n;
      if (this.startTime === null) return i.next(0);
      let {
        delay: d,
        repeat: f,
        repeatType: p,
        repeatDelay: m,
        onUpdate: h,
      } = this.options;
      (this.speed > 0
        ? (this.startTime = Math.min(this.startTime, e))
        : this.speed < 0 &&
          (this.startTime = Math.min(e - l / this.speed, this.startTime)),
        (this.currentTime = t
          ? e
          : this.holdTime === null
            ? Math.round(e - this.startTime) * this.speed
            : this.holdTime));
      let g = this.currentTime - d * (this.speed >= 0 ? 1 : -1),
        _ = this.speed >= 0 ? g < 0 : g > l;
      ((this.currentTime = Math.max(g, 0)),
        this.state === `finished` &&
          this.holdTime === null &&
          (this.currentTime = l));
      let v = this.currentTime,
        y = i;
      if (f) {
        let e = Math.min(this.currentTime, l) / u,
          t = Math.floor(e),
          n = e % 1;
        (!n && e >= 1 && (n = 1),
          n === 1 && t--,
          (t = Math.min(t, f + 1)),
          t % 2 &&
            (p === `reverse`
              ? ((n = 1 - n), m && (n -= m / u))
              : p === `mirror` && (y = a)),
          (v = F(0, 1, n) * u));
      }
      let b = _ ? { done: !1, value: s[0] } : y.next(v);
      o && (b.value = o(b.value));
      let { done: x } = b;
      !_ &&
        c !== null &&
        (x = this.speed >= 0 ? this.currentTime >= l : this.currentTime <= 0);
      let S =
        this.holdTime === null &&
        (this.state === `finished` || (this.state === `running` && x));
      return (
        S && r !== void 0 && (b.value = ta(s, this.options, r)),
        h && h(b.value),
        S && this.finish(),
        b
      );
    }
    get duration() {
      let { resolved: e } = this;
      return e ? k(e.calculatedDuration) : 0;
    }
    get time() {
      return k(this.currentTime);
    }
    set time(e) {
      ((e = O(e)),
        (this.currentTime = e),
        this.holdTime !== null || this.speed === 0
          ? (this.holdTime = e)
          : this.driver &&
            (this.startTime = this.driver.now() - e / this.speed));
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(e) {
      let t = this.playbackSpeed !== e;
      ((this.playbackSpeed = e), t && (this.time = k(this.currentTime)));
    }
    play() {
      if (
        (this.resolver.isScheduled || this.resolver.resume(), !this._resolved)
      ) {
        this.pendingPlayState = `running`;
        return;
      }
      if (this.isStopped) return;
      let { driver: e = Ya, onPlay: t, startTime: n } = this.options;
      ((this.driver ||= e((e) => this.tick(e))), t && t());
      let r = this.driver.now();
      (this.holdTime === null
        ? this.startTime
          ? this.state === `finished` && (this.startTime = r)
          : (this.startTime = n ?? this.calcStartTime())
        : (this.startTime = r - this.holdTime),
        this.state === `finished` && this.updateFinishedPromise(),
        (this.cancelTime = this.startTime),
        (this.holdTime = null),
        (this.state = `running`),
        this.driver.start());
    }
    pause() {
      this._resolved
        ? ((this.state = `paused`), (this.holdTime = this.currentTime ?? 0))
        : (this.pendingPlayState = `paused`);
    }
    complete() {
      (this.state !== `running` && this.play(),
        (this.pendingPlayState = this.state = `finished`),
        (this.holdTime = null));
    }
    finish() {
      (this.teardown(), (this.state = `finished`));
      let { onComplete: e } = this.options;
      e && e();
    }
    cancel() {
      (this.cancelTime !== null && this.tick(this.cancelTime),
        this.teardown(),
        this.updateFinishedPromise());
    }
    teardown() {
      ((this.state = `idle`),
        this.stopDriver(),
        this.resolveFinishedPromise(),
        this.updateFinishedPromise(),
        (this.startTime = this.cancelTime = null),
        this.resolver.cancel());
    }
    stopDriver() {
      this.driver &&= (this.driver.stop(), void 0);
    }
    sample(e) {
      return ((this.startTime = 0), this.tick(e, !0));
    }
  },
  $a = new Set([`opacity`, `clipPath`, `filter`, `transform`]);
function eo(
  e,
  t,
  n,
  {
    delay: r = 0,
    duration: i = 300,
    repeat: a = 0,
    repeatType: o = `loop`,
    ease: s = `easeInOut`,
    times: c,
  } = {},
) {
  let l = { [t]: n };
  c && (l.offset = c);
  let u = $n(s, i);
  return (
    Array.isArray(u) && (l.easing = u),
    e.animate(l, {
      delay: r,
      duration: i,
      easing: Array.isArray(u) ? `linear` : u,
      fill: `both`,
      iterations: a + 1,
      direction: o === `reverse` ? `alternate` : `normal`,
    })
  );
}
var to = Fe(() => Object.hasOwnProperty.call(Element.prototype, `animate`)),
  no = 10,
  ro = 2e4;
function io(e) {
  return Un(e.type) || e.type === `spring` || !Xn(e.ease);
}
function ao(e, t) {
  let n = new Qa({ ...t, keyframes: e, repeat: 0, delay: 0, isGenerator: !0 }),
    r = { done: !1, value: e[0] },
    i = [],
    a = 0;
  for (; !r.done && a < ro;) ((r = n.sample(a)), i.push(r.value), (a += no));
  return { times: void 0, keyframes: i, duration: a - no, ease: `linear` };
}
var oo = { anticipate: Wr, backInOut: Ur, circInOut: qr };
function so(e) {
  return e in oo;
}
var co = class extends ra {
    constructor(e) {
      super(e);
      let { name: t, motionValue: n, element: r, keyframes: i } = this.options;
      ((this.resolver = new Xi(
        i,
        (e, t) => this.onKeyframesResolved(e, t),
        t,
        n,
        r,
      )),
        this.resolver.scheduleResolve());
    }
    initPlayback(e, t) {
      let {
        duration: n = 300,
        times: r,
        ease: i,
        type: a,
        motionValue: o,
        name: s,
        startTime: c,
      } = this.options;
      if (!o.owner || !o.owner.current) return !1;
      if (
        (typeof i == `string` && Jn() && so(i) && (i = oo[i]), io(this.options))
      ) {
        let {
            onComplete: t,
            onUpdate: o,
            motionValue: s,
            element: c,
            ...l
          } = this.options,
          u = ao(e, l);
        ((e = u.keyframes),
          e.length === 1 && (e[1] = e[0]),
          (n = u.duration),
          (r = u.times),
          (i = u.ease),
          (a = `keyframes`));
      }
      let l = eo(o.owner.current, s, e, {
        ...this.options,
        duration: n,
        times: r,
        ease: i,
      });
      return (
        (l.startTime = c ?? this.calcStartTime()),
        this.pendingTimeline
          ? (Wn(l, this.pendingTimeline), (this.pendingTimeline = void 0))
          : (l.onfinish = () => {
              let { onComplete: n } = this.options;
              (o.set(ta(e, this.options, t)),
                n && n(),
                this.cancel(),
                this.resolveFinishedPromise());
            }),
        { animation: l, duration: n, times: r, type: a, ease: i, keyframes: e }
      );
    }
    get duration() {
      let { resolved: e } = this;
      if (!e) return 0;
      let { duration: t } = e;
      return k(t);
    }
    get time() {
      let { resolved: e } = this;
      if (!e) return 0;
      let { animation: t } = e;
      return k(t.currentTime || 0);
    }
    set time(e) {
      let { resolved: t } = this;
      if (!t) return;
      let { animation: n } = t;
      n.currentTime = O(e);
    }
    get speed() {
      let { resolved: e } = this;
      if (!e) return 1;
      let { animation: t } = e;
      return t.playbackRate;
    }
    set speed(e) {
      let { resolved: t } = this;
      if (!t) return;
      let { animation: n } = t;
      n.playbackRate = e;
    }
    get state() {
      let { resolved: e } = this;
      if (!e) return `idle`;
      let { animation: t } = e;
      return t.playState;
    }
    get startTime() {
      let { resolved: e } = this;
      if (!e) return null;
      let { animation: t } = e;
      return t.startTime;
    }
    attachTimeline(e) {
      if (!this._resolved) this.pendingTimeline = e;
      else {
        let { resolved: t } = this;
        if (!t) return D;
        let { animation: n } = t;
        Wn(n, e);
      }
      return D;
    }
    play() {
      if (this.isStopped) return;
      let { resolved: e } = this;
      if (!e) return;
      let { animation: t } = e;
      (t.playState === `finished` && this.updateFinishedPromise(), t.play());
    }
    pause() {
      let { resolved: e } = this;
      if (!e) return;
      let { animation: t } = e;
      t.pause();
    }
    stop() {
      if (
        (this.resolver.cancel(), (this.isStopped = !0), this.state === `idle`)
      )
        return;
      (this.resolveFinishedPromise(), this.updateFinishedPromise());
      let { resolved: e } = this;
      if (!e) return;
      let {
        animation: t,
        keyframes: n,
        duration: r,
        type: i,
        ease: a,
        times: o,
      } = e;
      if (t.playState === `idle` || t.playState === `finished`) return;
      if (this.time) {
        let {
            motionValue: e,
            onUpdate: t,
            onComplete: s,
            element: c,
            ...l
          } = this.options,
          u = new Qa({
            ...l,
            keyframes: n,
            duration: r,
            type: i,
            ease: a,
            times: o,
            isGenerator: !0,
          }),
          d = O(this.time);
        e.setWithVelocity(u.sample(d - no).value, u.sample(d).value, no);
      }
      let { onStop: s } = this.options;
      (s && s(), this.cancel());
    }
    complete() {
      let { resolved: e } = this;
      e && e.animation.finish();
    }
    cancel() {
      let { resolved: e } = this;
      e && e.animation.cancel();
    }
    static supports(e) {
      let {
        motionValue: t,
        name: n,
        repeatDelay: r,
        repeatType: i,
        damping: a,
        type: o,
      } = e;
      if (!t || !t.owner || !(t.owner.current instanceof HTMLElement))
        return !1;
      let { onUpdate: s, transformTemplate: c } = t.owner.getProps();
      return (
        to() &&
        n &&
        $a.has(n) &&
        !s &&
        !c &&
        !r &&
        i !== `mirror` &&
        a !== 0 &&
        o !== `inertia`
      );
    }
  },
  lo = { type: `spring`, stiffness: 500, damping: 25, restSpeed: 10 },
  uo = (e) => ({
    type: `spring`,
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  fo = { type: `keyframes`, duration: 0.8 },
  po = { type: `keyframes`, ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  mo = (e, { keyframes: t }) =>
    t.length > 2 ? fo : P.has(e) ? (e.startsWith(`scale`) ? uo(t[1]) : lo) : po;
function ho({
  when: e,
  delay: t,
  delayChildren: n,
  staggerChildren: r,
  staggerDirection: i,
  repeat: a,
  repeatType: o,
  repeatDelay: s,
  from: c,
  elapsed: l,
  ...u
}) {
  return !!Object.keys(u).length;
}
var go =
  (e, t, n, r = {}, i, a) =>
  (o) => {
    let s = Bn(r, e) || {},
      c = s.delay || r.delay || 0,
      { elapsed: l = 0 } = r;
    l -= O(c);
    let u = {
      keyframes: Array.isArray(n) ? n : [null, n],
      ease: `easeOut`,
      velocity: t.getVelocity(),
      ...s,
      delay: -l,
      onUpdate: (e) => {
        (t.set(e), s.onUpdate && s.onUpdate(e));
      },
      onComplete: () => {
        (o(), s.onComplete && s.onComplete());
      },
      name: e,
      motionValue: t,
      element: a ? void 0 : i,
    };
    (ho(s) || (u = { ...u, ...mo(e, u) }),
      u.duration && (u.duration = O(u.duration)),
      u.repeatDelay && (u.repeatDelay = O(u.repeatDelay)),
      u.from !== void 0 && (u.keyframes[0] = u.from));
    let d = !1;
    if (
      ((u.type === !1 || (u.duration === 0 && !u.repeatDelay)) &&
        ((u.duration = 0), u.delay === 0 && (d = !0)),
      (Nr.current || Le.skipAnimations) &&
        ((d = !0), (u.duration = 0), (u.delay = 0)),
      d && !a && t.get() !== void 0)
    ) {
      let e = ta(u.keyframes, s);
      if (e !== void 0)
        return (
          A.update(() => {
            (u.onUpdate(e), u.onComplete());
          }),
          new zn([])
        );
    }
    return !a && co.supports(u) ? new co(u) : new Qa(u);
  };
function _o({ protectedKeys: e, needsAnimating: t }, n) {
  let r = e.hasOwnProperty(n) && t[n] !== !0;
  return ((t[n] = !1), r);
}
function vo(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
  let { transition: a = e.getDefaultTransition(), transitionEnd: o, ...s } = t;
  r && (a = r);
  let c = [],
    l = i && e.animationState && e.animationState.getState()[i];
  for (let t in s) {
    let r = e.getValue(t, e.latestValues[t] ?? null),
      i = s[t];
    if (i === void 0 || (l && _o(l, t))) continue;
    let o = { delay: n, ...Bn(a || {}, t) },
      u = !1;
    if (window.MotionHandoffAnimation) {
      let n = Mr(e);
      if (n) {
        let e = window.MotionHandoffAnimation(n, t, A);
        e !== null && ((o.startTime = e), (u = !0));
      }
    }
    (jr(e, t),
      r.start(
        go(t, r, i, e.shouldReduceMotion && gr.has(t) ? { type: !1 } : o, e, u),
      ));
    let d = r.animation;
    d && c.push(d);
  }
  return (
    o &&
      Promise.all(c).then(() => {
        A.update(() => {
          o && kr(e, o);
        });
      }),
    c
  );
}
function yo(e, t, n = {}) {
  let r = In(e, t, n.type === `exit` ? e.presenceContext?.custom : void 0),
    { transition: i = e.getDefaultTransition() || {} } = r || {};
  n.transitionOverride && (i = n.transitionOverride);
  let a = r ? () => Promise.all(vo(e, r, n)) : () => Promise.resolve(),
    o =
      e.variantChildren && e.variantChildren.size
        ? (r = 0) => {
            let {
              delayChildren: a = 0,
              staggerChildren: o,
              staggerDirection: s,
            } = i;
            return bo(e, t, a + r, o, s, n);
          }
        : () => Promise.resolve(),
    { when: s } = i;
  if (s) {
    let [e, t] = s === `beforeChildren` ? [a, o] : [o, a];
    return e().then(() => t());
  }
  return Promise.all([a(), o(n.delay)]);
}
function bo(e, t, n = 0, r = 0, i = 1, a) {
  let o = [],
    s = (e.variantChildren.size - 1) * r,
    c = i === 1 ? (e = 0) => e * r : (e = 0) => s - e * r;
  return (
    Array.from(e.variantChildren)
      .sort(xo)
      .forEach((e, r) => {
        (e.notify(`AnimationStart`, t),
          o.push(
            yo(e, t, { ...a, delay: n + c(r) }).then(() =>
              e.notify(`AnimationComplete`, t),
            ),
          ));
      }),
    Promise.all(o)
  );
}
function xo(e, t) {
  return e.sortNodePosition(t);
}
function So(e, t, n = {}) {
  e.notify(`AnimationStart`, t);
  let r;
  if (Array.isArray(t)) {
    let i = t.map((t) => yo(e, t, n));
    r = Promise.all(i);
  } else if (typeof t == `string`) r = yo(e, t, n);
  else {
    let i = typeof t == `function` ? In(e, t, n.custom) : t;
    r = Promise.all(vo(e, i, n));
  }
  return r.then(() => {
    e.notify(`AnimationComplete`, t);
  });
}
var Co = ot.length;
function wo(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    let t = (e.parent && wo(e.parent)) || {};
    return (e.props.initial !== void 0 && (t.initial = e.props.initial), t);
  }
  let t = {};
  for (let n = 0; n < Co; n++) {
    let r = ot[n],
      i = e.props[r];
    (rt(i) || i === !1) && (t[r] = i);
  }
  return t;
}
var To = [...at].reverse(),
  Eo = at.length;
function Do(e) {
  return (t) =>
    Promise.all(t.map(({ animation: t, options: n }) => So(e, t, n)));
}
function Oo(e) {
  let t = Do(e),
    n = Ao(),
    r = !0,
    i = (t) => (n, r) => {
      let i = In(e, r, t === `exit` ? e.presenceContext?.custom : void 0);
      if (i) {
        let { transition: e, transitionEnd: t, ...r } = i;
        n = { ...n, ...r, ...t };
      }
      return n;
    };
  function a(n) {
    t = n(e);
  }
  function o(a) {
    let { props: o } = e,
      s = wo(e.parent) || {},
      c = [],
      l = new Set(),
      u = {},
      d = 1 / 0;
    for (let t = 0; t < Eo; t++) {
      let f = To[t],
        p = n[f],
        m = o[f] === void 0 ? s[f] : o[f],
        h = rt(m),
        g = f === a ? p.isActive : null;
      g === !1 && (d = t);
      let _ = m === s[f] && m !== o[f] && h;
      if (
        (_ && r && e.manuallyAnimateOnMount && (_ = !1),
        (p.protectedKeys = { ...u }),
        (!p.isActive && g === null) ||
          (!m && !p.prevProp) ||
          it(m) ||
          typeof m == `boolean`)
      )
        continue;
      let v = ko(p.prevProp, m),
        y = v || (f === a && p.isActive && !_ && h) || (t > d && h),
        b = !1,
        x = Array.isArray(m) ? m : [m],
        S = x.reduce(i(f), {});
      g === !1 && (S = {});
      let { prevResolvedValues: ee = {} } = p,
        te = { ...ee, ...S },
        ne = (t) => {
          ((y = !0),
            l.has(t) && ((b = !0), l.delete(t)),
            (p.needsAnimating[t] = !0));
          let n = e.getValue(t);
          n && (n.liveStyle = !1);
        };
      for (let e in te) {
        let t = S[e],
          n = ee[e];
        if (u.hasOwnProperty(e)) continue;
        let r = !1;
        ((r = jt(t) && jt(n) ? !Fn(t, n) : t !== n),
          r
            ? t == null
              ? l.add(e)
              : ne(e)
            : t !== void 0 && l.has(e)
              ? ne(e)
              : (p.protectedKeys[e] = !0));
      }
      ((p.prevProp = m),
        (p.prevResolvedValues = S),
        p.isActive && (u = { ...u, ...S }),
        r && e.blockInitialAnimation && (y = !1),
        y &&
          (!(_ && v) || b) &&
          c.push(...x.map((e) => ({ animation: e, options: { type: f } }))));
    }
    if (l.size) {
      let t = {};
      (l.forEach((n) => {
        let r = e.getBaseTarget(n),
          i = e.getValue(n);
        (i && (i.liveStyle = !0), (t[n] = r ?? null));
      }),
        c.push({ animation: t }));
    }
    let f = !!c.length;
    return (
      r &&
        (o.initial === !1 || o.initial === o.animate) &&
        !e.manuallyAnimateOnMount &&
        (f = !1),
      (r = !1),
      f ? t(c) : Promise.resolve()
    );
  }
  function s(t, r) {
    var i;
    if (n[t].isActive === r) return Promise.resolve();
    ((i = e.variantChildren) == null ||
      i.forEach((e) => e.animationState?.setActive(t, r)),
      (n[t].isActive = r));
    let a = o(t);
    for (let e in n) n[e].protectedKeys = {};
    return a;
  }
  return {
    animateChanges: o,
    setActive: s,
    setAnimateFunction: a,
    getState: () => n,
    reset: () => {
      ((n = Ao()), (r = !0));
    },
  };
}
function ko(e, t) {
  return typeof t == `string` ? t !== e : Array.isArray(t) ? !Fn(t, e) : !1;
}
function q(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function Ao() {
  return {
    animate: q(!0),
    whileInView: q(),
    whileHover: q(),
    whileTap: q(),
    whileDrag: q(),
    whileFocus: q(),
    exit: q(),
  };
}
var J = class {
    constructor(e) {
      ((this.isMounted = !1), (this.node = e));
    }
    update() {}
  },
  jo = class extends J {
    constructor(e) {
      (super(e), (e.animationState ||= Oo(e)));
    }
    updateAnimationControlsSubscription() {
      let { animate: e } = this.node.getProps();
      it(e) && (this.unmountControls = e.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      let { animate: e } = this.node.getProps(),
        { animate: t } = this.node.prevProps || {};
      e !== t && this.updateAnimationControlsSubscription();
    }
    unmount() {
      var e;
      (this.node.animationState.reset(),
        (e = this.unmountControls) == null || e.call(this));
    }
  },
  Mo = 0,
  No = {
    animation: { Feature: jo },
    exit: {
      Feature: class extends J {
        constructor() {
          (super(...arguments), (this.id = Mo++));
        }
        update() {
          if (!this.node.presenceContext) return;
          let { isPresent: e, onExitComplete: t } = this.node.presenceContext,
            { isPresent: n } = this.node.prevPresenceContext || {};
          if (!this.node.animationState || e === n) return;
          let r = this.node.animationState.setActive(`exit`, !e);
          t && !e && r.then(() => t(this.id));
        }
        mount() {
          let { register: e } = this.node.presenceContext || {};
          e && (this.unmount = e(this.id));
        }
        unmount() {}
      },
    },
  };
function Po(e, t, n, r = { passive: !0 }) {
  return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n));
}
function Fo(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
var Io = (e) => (t) => or(t) && e(t, Fo(t));
function Lo(e, t, n, r) {
  return Po(e, t, Io(n), r);
}
var Ro = (e, t) => Math.abs(e - t);
function zo(e, t) {
  let n = Ro(e.x, t.x),
    r = Ro(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
var Bo = class {
  constructor(
    e,
    t,
    { transformPagePoint: n, contextWindow: r, dragSnapToOrigin: i = !1 } = {},
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        let e = Uo(this.lastMoveEventInfo, this.history),
          t = this.startEvent !== null,
          n = zo(e.offset, { x: 0, y: 0 }) >= 3;
        if (!t && !n) return;
        let { point: r } = e,
          { timestamp: i } = M;
        this.history.push({ ...r, timestamp: i });
        let { onStart: a, onMove: o } = this.handlers;
        (t ||
          (a && a(this.lastMoveEvent, e),
          (this.startEvent = this.lastMoveEvent)),
          o && o(this.lastMoveEvent, e));
      }),
      (this.handlePointerMove = (e, t) => {
        ((this.lastMoveEvent = e),
          (this.lastMoveEventInfo = Vo(t, this.transformPagePoint)),
          A.update(this.updatePoint, !0));
      }),
      (this.handlePointerUp = (e, t) => {
        this.end();
        let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
        if (
          (this.dragSnapToOrigin && i && i(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        let a = Uo(
          e.type === `pointercancel`
            ? this.lastMoveEventInfo
            : Vo(t, this.transformPagePoint),
          this.history,
        );
        (this.startEvent && n && n(e, a), r && r(e, a));
      }),
      !or(e))
    )
      return;
    ((this.dragSnapToOrigin = i),
      (this.handlers = t),
      (this.transformPagePoint = n),
      (this.contextWindow = r || window));
    let a = Vo(Fo(e), this.transformPagePoint),
      { point: o } = a,
      { timestamp: s } = M;
    this.history = [{ ...o, timestamp: s }];
    let { onSessionStart: c } = t;
    (c && c(e, Uo(a, this.history)),
      (this.removeListeners = pa(
        Lo(this.contextWindow, `pointermove`, this.handlePointerMove),
        Lo(this.contextWindow, `pointerup`, this.handlePointerUp),
        Lo(this.contextWindow, `pointercancel`, this.handlePointerUp),
      )));
  }
  updateHandlers(e) {
    this.handlers = e;
  }
  end() {
    (this.removeListeners && this.removeListeners(), j(this.updatePoint));
  }
};
function Vo(e, t) {
  return t ? { point: t(e.point) } : e;
}
function Ho(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function Uo({ point: e }, t) {
  return {
    point: e,
    delta: Ho(e, Go(t)),
    offset: Ho(e, Wo(t)),
    velocity: Ko(t, 0.1),
  };
}
function Wo(e) {
  return e[0];
}
function Go(e) {
  return e[e.length - 1];
}
function Ko(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n = e.length - 1,
    r = null,
    i = Go(e);
  for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > O(t)));) n--;
  if (!r) return { x: 0, y: 0 };
  let a = k(i.timestamp - r.timestamp);
  if (a === 0) return { x: 0, y: 0 };
  let o = { x: (i.x - r.x) / a, y: (i.y - r.y) / a };
  return (o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o);
}
var qo = 0.9999,
  Jo = 1.0001,
  Yo = -0.01,
  Xo = 0.01;
function Y(e) {
  return e.max - e.min;
}
function Zo(e, t, n) {
  return Math.abs(e - t) <= n;
}
function Qo(e, t, n, r = 0.5) {
  ((e.origin = r),
    (e.originPoint = G(t.min, t.max, e.origin)),
    (e.scale = Y(n) / Y(t)),
    (e.translate = G(n.min, n.max, e.origin) - e.originPoint),
    ((e.scale >= qo && e.scale <= Jo) || isNaN(e.scale)) && (e.scale = 1),
    ((e.translate >= Yo && e.translate <= Xo) || isNaN(e.translate)) &&
      (e.translate = 0));
}
function $o(e, t, n, r) {
  (Qo(e.x, t.x, n.x, r ? r.originX : void 0),
    Qo(e.y, t.y, n.y, r ? r.originY : void 0));
}
function es(e, t, n) {
  ((e.min = n.min + t.min), (e.max = e.min + Y(t)));
}
function ts(e, t, n) {
  (es(e.x, t.x, n.x), es(e.y, t.y, n.y));
}
function ns(e, t, n) {
  ((e.min = t.min - n.min), (e.max = e.min + Y(t)));
}
function rs(e, t, n) {
  (ns(e.x, t.x, n.x), ns(e.y, t.y, n.y));
}
function is(e, { min: t, max: n }, r) {
  return (
    t !== void 0 && e < t
      ? (e = r ? G(t, e, r.min) : Math.max(e, t))
      : n !== void 0 && e > n && (e = r ? G(n, e, r.max) : Math.min(e, n)),
    e
  );
}
function as(e, t, n) {
  return {
    min: t === void 0 ? void 0 : e.min + t,
    max: n === void 0 ? void 0 : e.max + n - (e.max - e.min),
  };
}
function os(e, { top: t, left: n, bottom: r, right: i }) {
  return { x: as(e.x, n, i), y: as(e.y, t, r) };
}
function ss(e, t) {
  let n = t.min - e.min,
    r = t.max - e.max;
  return (
    t.max - t.min < e.max - e.min && ([n, r] = [r, n]),
    { min: n, max: r }
  );
}
function cs(e, t) {
  return { x: ss(e.x, t.x), y: ss(e.y, t.y) };
}
function ls(e, t) {
  let n = 0.5,
    r = Y(e),
    i = Y(t);
  return (
    i > r
      ? (n = Ie(t.min, t.max - r, e.min))
      : r > i && (n = Ie(e.min, e.max - i, t.min)),
    F(0, 1, n)
  );
}
function us(e, t) {
  let n = {};
  return (
    t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
  );
}
var ds = 0.35;
function fs(e = ds) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = ds),
    { x: ps(e, `left`, `right`), y: ps(e, `top`, `bottom`) }
  );
}
function ps(e, t, n) {
  return { min: ms(e, t), max: ms(e, n) };
}
function ms(e, t) {
  return typeof e == `number` ? e : e[t] || 0;
}
var hs = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  gs = () => ({ x: hs(), y: hs() }),
  _s = () => ({ min: 0, max: 0 }),
  X = () => ({ x: _s(), y: _s() });
function Z(e) {
  return [e(`x`), e(`y`)];
}
function vs({ top: e, left: t, right: n, bottom: r }) {
  return { x: { min: t, max: n }, y: { min: e, max: r } };
}
function ys({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function bs(e, t) {
  if (!t) return e;
  let n = t({ x: e.left, y: e.top }),
    r = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: r.y, right: r.x };
}
function xs(e) {
  return e === void 0 || e === 1;
}
function Ss({ scale: e, scaleX: t, scaleY: n }) {
  return !xs(e) || !xs(t) || !xs(n);
}
function Cs(e) {
  return (
    Ss(e) ||
    ws(e) ||
    e.z ||
    e.rotate ||
    e.rotateX ||
    e.rotateY ||
    e.skewX ||
    e.skewY
  );
}
function ws(e) {
  return Ts(e.x) || Ts(e.y);
}
function Ts(e) {
  return e && e !== `0%`;
}
function Es(e, t, n) {
  return n + t * (e - n);
}
function Ds(e, t, n, r, i) {
  return (i !== void 0 && (e = Es(e, i, r)), Es(e, n, r) + t);
}
function Os(e, t = 0, n = 1, r, i) {
  ((e.min = Ds(e.min, t, n, r, i)), (e.max = Ds(e.max, t, n, r, i)));
}
function ks(e, { x: t, y: n }) {
  (Os(e.x, t.translate, t.scale, t.originPoint),
    Os(e.y, n.translate, n.scale, n.originPoint));
}
var As = 0.999999999999,
  js = 1.0000000000001;
function Ms(e, t, n, r = !1) {
  let i = n.length;
  if (!i) return;
  t.x = t.y = 1;
  let a, o;
  for (let s = 0; s < i; s++) {
    ((a = n[s]), (o = a.projectionDelta));
    let { visualElement: i } = a.options;
    (i && i.props.style && i.props.style.display === `contents`) ||
      (r &&
        a.options.layoutScroll &&
        a.scroll &&
        a !== a.root &&
        Fs(e, { x: -a.scroll.offset.x, y: -a.scroll.offset.y }),
      o && ((t.x *= o.x.scale), (t.y *= o.y.scale), ks(e, o)),
      r && Cs(a.latestValues) && Fs(e, a.latestValues));
  }
  (t.x < js && t.x > As && (t.x = 1), t.y < js && t.y > As && (t.y = 1));
}
function Ns(e, t) {
  ((e.min += t), (e.max += t));
}
function Ps(e, t, n, r, i = 0.5) {
  Os(e, t, n, G(e.min, e.max, i), r);
}
function Fs(e, t) {
  (Ps(e.x, t.x, t.scaleX, t.scale, t.originX),
    Ps(e.y, t.y, t.scaleY, t.scale, t.originY));
}
function Is(e, t) {
  return vs(bs(e.getBoundingClientRect(), t));
}
function Ls(e, t, n) {
  let r = Is(e, n),
    { scroll: i } = t;
  return (i && (Ns(r.x, i.offset.x), Ns(r.y, i.offset.y)), r);
}
var Rs = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
  zs = new WeakMap(),
  Bs = class {
    constructor(e) {
      ((this.openDragLock = null),
        (this.isDragging = !1),
        (this.currentDirection = null),
        (this.originPoint = { x: 0, y: 0 }),
        (this.constraints = !1),
        (this.hasMutatedConstraints = !1),
        (this.elastic = X()),
        (this.visualElement = e));
    }
    start(e, { snapToCursor: t = !1 } = {}) {
      let { presenceContext: n } = this.visualElement;
      if (n && n.isPresent === !1) return;
      let r = (e) => {
          let { dragSnapToOrigin: n } = this.getProps();
          (n ? this.pauseAnimation() : this.stopAnimation(),
            t && this.snapToCursor(Fo(e).point));
        },
        i = (e, t) => {
          let { drag: n, dragPropagation: r, onDragStart: i } = this.getProps();
          if (
            n &&
            !r &&
            (this.openDragLock && this.openDragLock(),
            (this.openDragLock = hr(n)),
            !this.openDragLock)
          )
            return;
          ((this.isDragging = !0),
            (this.currentDirection = null),
            this.resolveConstraints(),
            this.visualElement.projection &&
              ((this.visualElement.projection.isAnimationBlocked = !0),
              (this.visualElement.projection.target = void 0)),
            Z((e) => {
              let t = this.getAxisMotionValue(e).get() || 0;
              if (L.test(t)) {
                let { projection: n } = this.visualElement;
                if (n && n.layout) {
                  let r = n.layout.layoutBox[e];
                  r && (t = Y(r) * (parseFloat(t) / 100));
                }
              }
              this.originPoint[e] = t;
            }),
            i && A.postRender(() => i(e, t)),
            jr(this.visualElement, `transform`));
          let { animationState: a } = this.visualElement;
          a && a.setActive(`whileDrag`, !0);
        },
        a = (e, t) => {
          let {
            dragPropagation: n,
            dragDirectionLock: r,
            onDirectionLock: i,
            onDrag: a,
          } = this.getProps();
          if (!n && !this.openDragLock) return;
          let { offset: o } = t;
          r && this.currentDirection === null
            ? ((this.currentDirection = Hs(o)),
              this.currentDirection !== null && i && i(this.currentDirection))
            : (this.updateAxis(`x`, t.point, o),
              this.updateAxis(`y`, t.point, o),
              this.visualElement.render(),
              a && a(e, t));
        },
        o = (e, t) => this.stop(e, t),
        s = () =>
          Z(
            (e) =>
              this.getAnimationState(e) === `paused` &&
              this.getAxisMotionValue(e).animation?.play(),
          ),
        { dragSnapToOrigin: c } = this.getProps();
      this.panSession = new Bo(
        e,
        {
          onSessionStart: r,
          onStart: i,
          onMove: a,
          onSessionEnd: o,
          resumeAnimation: s,
        },
        {
          transformPagePoint: this.visualElement.getTransformPagePoint(),
          dragSnapToOrigin: c,
          contextWindow: Rs(this.visualElement),
        },
      );
    }
    stop(e, t) {
      let n = this.isDragging;
      if ((this.cancel(), !n)) return;
      let { velocity: r } = t;
      this.startAnimation(r);
      let { onDragEnd: i } = this.getProps();
      i && A.postRender(() => i(e, t));
    }
    cancel() {
      this.isDragging = !1;
      let { projection: e, animationState: t } = this.visualElement;
      (e && (e.isAnimationBlocked = !1),
        this.panSession && this.panSession.end(),
        (this.panSession = void 0));
      let { dragPropagation: n } = this.getProps();
      (!n &&
        this.openDragLock &&
        (this.openDragLock(), (this.openDragLock = null)),
        t && t.setActive(`whileDrag`, !1));
    }
    updateAxis(e, t, n) {
      let { drag: r } = this.getProps();
      if (!n || !Vs(e, r, this.currentDirection)) return;
      let i = this.getAxisMotionValue(e),
        a = this.originPoint[e] + n[e];
      (this.constraints &&
        this.constraints[e] &&
        (a = is(a, this.constraints[e], this.elastic[e])),
        i.set(a));
    }
    resolveConstraints() {
      let { dragConstraints: e, dragElastic: t } = this.getProps(),
        n =
          this.visualElement.projection && !this.visualElement.projection.layout
            ? this.visualElement.projection.measure(!1)
            : this.visualElement.projection?.layout,
        r = this.constraints;
      (e && pt(e)
        ? (this.constraints ||= this.resolveRefConstraints())
        : (this.constraints = e && n ? os(n.layoutBox, e) : !1),
        (this.elastic = fs(t)),
        r !== this.constraints &&
          n &&
          this.constraints &&
          !this.hasMutatedConstraints &&
          Z((e) => {
            this.constraints !== !1 &&
              this.getAxisMotionValue(e) &&
              (this.constraints[e] = us(n.layoutBox[e], this.constraints[e]));
          }));
    }
    resolveRefConstraints() {
      let { dragConstraints: e, onMeasureDragConstraints: t } = this.getProps();
      if (!e || !pt(e)) return !1;
      let n = e.current;
      Pe(
        n !== null,
        "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",
      );
      let { projection: r } = this.visualElement;
      if (!r || !r.layout) return !1;
      let i = Ls(n, r.root, this.visualElement.getTransformPagePoint()),
        a = cs(r.layout.layoutBox, i);
      if (t) {
        let e = t(ys(a));
        ((this.hasMutatedConstraints = !!e), e && (a = vs(e)));
      }
      return a;
    }
    startAnimation(e) {
      let {
          drag: t,
          dragMomentum: n,
          dragElastic: r,
          dragTransition: i,
          dragSnapToOrigin: a,
          onDragTransitionEnd: o,
        } = this.getProps(),
        s = this.constraints || {},
        c = Z((o) => {
          if (!Vs(o, t, this.currentDirection)) return;
          let c = (s && s[o]) || {};
          a && (c = { min: 0, max: 0 });
          let l = r ? 200 : 1e6,
            u = r ? 40 : 1e7,
            d = {
              type: `inertia`,
              velocity: n ? e[o] : 0,
              bounceStiffness: l,
              bounceDamping: u,
              timeConstant: 750,
              restDelta: 1,
              restSpeed: 10,
              ...i,
              ...c,
            };
          return this.startAxisValueAnimation(o, d);
        });
      return Promise.all(c).then(o);
    }
    startAxisValueAnimation(e, t) {
      let n = this.getAxisMotionValue(e);
      return (
        jr(this.visualElement, e),
        n.start(go(e, n, 0, t, this.visualElement, !1))
      );
    }
    stopAnimation() {
      Z((e) => this.getAxisMotionValue(e).stop());
    }
    pauseAnimation() {
      Z((e) => this.getAxisMotionValue(e).animation?.pause());
    }
    getAnimationState(e) {
      return this.getAxisMotionValue(e).animation?.state;
    }
    getAxisMotionValue(e) {
      let t = `_drag${e.toUpperCase()}`,
        n = this.visualElement.getProps();
      return (
        n[t] ||
        this.visualElement.getValue(e, (n.initial ? n.initial[e] : void 0) || 0)
      );
    }
    snapToCursor(e) {
      Z((t) => {
        let { drag: n } = this.getProps();
        if (!Vs(t, n, this.currentDirection)) return;
        let { projection: r } = this.visualElement,
          i = this.getAxisMotionValue(t);
        if (r && r.layout) {
          let { min: n, max: a } = r.layout.layoutBox[t];
          i.set(e[t] - G(n, a, 0.5));
        }
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current) return;
      let { drag: e, dragConstraints: t } = this.getProps(),
        { projection: n } = this.visualElement;
      if (!pt(t) || !n || !this.constraints) return;
      this.stopAnimation();
      let r = { x: 0, y: 0 };
      Z((e) => {
        let t = this.getAxisMotionValue(e);
        if (t && this.constraints !== !1) {
          let n = t.get();
          r[e] = ls({ min: n, max: n }, this.constraints[e]);
        }
      });
      let { transformTemplate: i } = this.visualElement.getProps();
      ((this.visualElement.current.style.transform = i ? i({}, ``) : `none`),
        n.root && n.root.updateScroll(),
        n.updateLayout(),
        this.resolveConstraints(),
        Z((t) => {
          if (!Vs(t, e, null)) return;
          let n = this.getAxisMotionValue(t),
            { min: i, max: a } = this.constraints[t];
          n.set(G(i, a, r[t]));
        }));
    }
    addListeners() {
      if (!this.visualElement.current) return;
      zs.set(this.visualElement, this);
      let e = this.visualElement.current,
        t = Lo(e, `pointerdown`, (e) => {
          let { drag: t, dragListener: n = !0 } = this.getProps();
          t && n && this.start(e);
        }),
        n = () => {
          let { dragConstraints: e } = this.getProps();
          pt(e) &&
            e.current &&
            (this.constraints = this.resolveRefConstraints());
        },
        { projection: r } = this.visualElement,
        i = r.addEventListener(`measure`, n);
      (r && !r.layout && (r.root && r.root.updateScroll(), r.updateLayout()),
        A.read(n));
      let a = Po(window, `resize`, () => this.scalePositionWithinConstraints()),
        o = r.addEventListener(
          `didUpdate`,
          ({ delta: e, hasLayoutChanged: t }) => {
            this.isDragging &&
              t &&
              (Z((t) => {
                let n = this.getAxisMotionValue(t);
                n &&
                  ((this.originPoint[t] += e[t].translate),
                  n.set(n.get() + e[t].translate));
              }),
              this.visualElement.render());
          },
        );
      return () => {
        (a(), t(), i(), o && o());
      };
    }
    getProps() {
      let e = this.visualElement.getProps(),
        {
          drag: t = !1,
          dragDirectionLock: n = !1,
          dragPropagation: r = !1,
          dragConstraints: i = !1,
          dragElastic: a = ds,
          dragMomentum: o = !0,
        } = e;
      return {
        ...e,
        drag: t,
        dragDirectionLock: n,
        dragPropagation: r,
        dragConstraints: i,
        dragElastic: a,
        dragMomentum: o,
      };
    }
  };
function Vs(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function Hs(e, t = 10) {
  let n = null;
  return (Math.abs(e.y) > t ? (n = `y`) : Math.abs(e.x) > t && (n = `x`), n);
}
var Us = class extends J {
    constructor(e) {
      (super(e),
        (this.removeGroupControls = D),
        (this.removeListeners = D),
        (this.controls = new Bs(e)));
    }
    mount() {
      let { dragControls: e } = this.node.getProps();
      (e && (this.removeGroupControls = e.subscribe(this.controls)),
        (this.removeListeners = this.controls.addListeners() || D));
    }
    unmount() {
      (this.removeGroupControls(), this.removeListeners());
    }
  },
  Ws = (e) => (t, n) => {
    e && A.postRender(() => e(t, n));
  },
  Gs = class extends J {
    constructor() {
      (super(...arguments), (this.removePointerDownListener = D));
    }
    onPointerDown(e) {
      this.session = new Bo(e, this.createPanHandlers(), {
        transformPagePoint: this.node.getTransformPagePoint(),
        contextWindow: Rs(this.node),
      });
    }
    createPanHandlers() {
      let {
        onPanSessionStart: e,
        onPanStart: t,
        onPan: n,
        onPanEnd: r,
      } = this.node.getProps();
      return {
        onSessionStart: Ws(e),
        onStart: Ws(t),
        onMove: n,
        onEnd: (e, t) => {
          (delete this.session, r && A.postRender(() => r(e, t)));
        },
      };
    }
    mount() {
      this.removePointerDownListener = Lo(
        this.node.current,
        `pointerdown`,
        (e) => this.onPointerDown(e),
      );
    }
    update() {
      this.session && this.session.updateHandlers(this.createPanHandlers());
    }
    unmount() {
      (this.removePointerDownListener(), this.session && this.session.end());
    }
  },
  Ks = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
function qs(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
var Js = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == `string`) {
        if (R.test(e)) e = parseFloat(e);
        else return e;
      }
      return `${qs(e, t.target.x)}% ${qs(e, t.target.y)}%`;
    },
  },
  Ys = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      let r = e,
        i = U.parse(e);
      if (i.length > 5) return r;
      let a = U.createTransformer(e),
        o = typeof i[0] == `number` ? 0 : 1,
        s = n.x.scale * t.x,
        c = n.y.scale * t.y;
      ((i[0 + o] /= s), (i[1 + o] /= c));
      let l = G(s, c, 0.5);
      return (
        typeof i[2 + o] == `number` && (i[2 + o] /= l),
        typeof i[3 + o] == `number` && (i[3 + o] /= l),
        a(i)
      );
    },
  },
  Xs = class extends C.Component {
    componentDidMount() {
      let {
          visualElement: e,
          layoutGroup: t,
          switchLayoutGroup: n,
          layoutId: r,
        } = this.props,
        { projection: i } = e;
      (bn(Qs),
        i &&
          (t.group && t.group.add(i),
          n && n.register && r && n.register(i),
          i.root.didUpdate(),
          i.addEventListener(`animationComplete`, () => {
            this.safeToRemove();
          }),
          i.setOptions({
            ...i.options,
            onExitComplete: () => this.safeToRemove(),
          })),
        (Ks.hasEverUpdated = !0));
    }
    getSnapshotBeforeUpdate(e) {
      let {
          layoutDependency: t,
          visualElement: n,
          drag: r,
          isPresent: i,
        } = this.props,
        a = n.projection;
      return (
        a &&
          ((a.isPresent = i),
          r || e.layoutDependency !== t || t === void 0
            ? a.willUpdate()
            : this.safeToRemove(),
          e.isPresent !== i &&
            (i
              ? a.promote()
              : a.relegate() ||
                A.postRender(() => {
                  let e = a.getStack();
                  (e && e.members.length) || this.safeToRemove();
                }))),
        null
      );
    }
    componentDidUpdate() {
      let { projection: e } = this.props.visualElement;
      e &&
        (e.root.didUpdate(),
        _t.postRender(() => {
          !e.currentAnimation && e.isLead() && this.safeToRemove();
        }));
    }
    componentWillUnmount() {
      let {
          visualElement: e,
          layoutGroup: t,
          switchLayoutGroup: n,
        } = this.props,
        { projection: r } = e;
      r &&
        (r.scheduleCheckAfterUnmount(),
        t && t.group && t.group.remove(r),
        n && n.deregister && n.deregister(r));
    }
    safeToRemove() {
      let { safeToRemove: e } = this.props;
      e && e();
    }
    render() {
      return null;
    }
  };
function Zs(e) {
  let [t, n] = Ae(),
    r = (0, C.useContext)(Ee);
  return (0, T.jsx)(Xs, {
    ...e,
    layoutGroup: r,
    switchLayoutGroup: (0, C.useContext)(yt),
    isPresent: t,
    safeToRemove: n,
  });
}
var Qs = {
  borderRadius: {
    ...Js,
    applyTo: [
      `borderTopLeftRadius`,
      `borderTopRightRadius`,
      `borderBottomLeftRadius`,
      `borderBottomRightRadius`,
    ],
  },
  borderTopLeftRadius: Js,
  borderTopRightRadius: Js,
  borderBottomLeftRadius: Js,
  borderBottomRightRadius: Js,
  boxShadow: Ys,
};
function $s(e, t, n) {
  let r = N(e) ? e : Dr(e);
  return (r.start(go(``, r, t, n)), r.animation);
}
function ec(e) {
  return e instanceof SVGElement && e.tagName !== `svg`;
}
var tc = (e, t) => e.depth - t.depth,
  nc = class {
    constructor() {
      ((this.children = []), (this.isDirty = !1));
    }
    add(e) {
      (yr(this.children, e), (this.isDirty = !0));
    }
    remove(e) {
      (br(this.children, e), (this.isDirty = !0));
    }
    forEach(e) {
      (this.isDirty && this.children.sort(tc),
        (this.isDirty = !1),
        this.children.forEach(e));
    }
  };
function rc(e, t) {
  let n = B.now(),
    r = ({ timestamp: i }) => {
      let a = i - n;
      a >= t && (j(r), e(a - t));
    };
  return (A.read(r, !0), () => j(r));
}
var ic = [`TopLeft`, `TopRight`, `BottomLeft`, `BottomRight`],
  ac = ic.length,
  oc = (e) => (typeof e == `string` ? parseFloat(e) : e),
  sc = (e) => typeof e == `number` || R.test(e);
function cc(e, t, n, r, i, a) {
  i
    ? ((e.opacity = G(0, n.opacity === void 0 ? 1 : n.opacity, uc(r))),
      (e.opacityExit = G(t.opacity === void 0 ? 1 : t.opacity, 0, dc(r))))
    : a &&
      (e.opacity = G(
        t.opacity === void 0 ? 1 : t.opacity,
        n.opacity === void 0 ? 1 : n.opacity,
        r,
      ));
  for (let i = 0; i < ac; i++) {
    let a = `border${ic[i]}Radius`,
      o = lc(t, a),
      s = lc(n, a);
    (o !== void 0 || s !== void 0) &&
      ((o ||= 0),
      (s ||= 0),
      o === 0 || s === 0 || sc(o) === sc(s)
        ? ((e[a] = Math.max(G(oc(o), oc(s), r), 0)),
          (L.test(s) || L.test(o)) && (e[a] += `%`))
        : (e[a] = s));
  }
  (t.rotate || n.rotate) && (e.rotate = G(t.rotate || 0, n.rotate || 0, r));
}
function lc(e, t) {
  return e[t] === void 0 ? e.borderRadius : e[t];
}
var uc = fc(0, 0.5, Kr),
  dc = fc(0.5, 0.95, D);
function fc(e, t, n) {
  return (r) => (r < e ? 0 : r > t ? 1 : n(Ie(e, t, r)));
}
function pc(e, t) {
  ((e.min = t.min), (e.max = t.max));
}
function Q(e, t) {
  (pc(e.x, t.x), pc(e.y, t.y));
}
function mc(e, t) {
  ((e.translate = t.translate),
    (e.scale = t.scale),
    (e.originPoint = t.originPoint),
    (e.origin = t.origin));
}
function hc(e, t, n, r, i) {
  return (
    (e -= t),
    (e = Es(e, 1 / n, r)),
    i !== void 0 && (e = Es(e, 1 / i, r)),
    e
  );
}
function gc(e, t = 0, n = 1, r = 0.5, i, a = e, o = e) {
  if (
    (L.test(t) && ((t = parseFloat(t)), (t = G(o.min, o.max, t / 100) - o.min)),
    typeof t != `number`)
  )
    return;
  let s = G(a.min, a.max, r);
  (e === a && (s -= t),
    (e.min = hc(e.min, t, n, s, i)),
    (e.max = hc(e.max, t, n, s, i)));
}
function _c(e, t, [n, r, i], a, o) {
  gc(e, t[n], t[r], t[i], t.scale, a, o);
}
var vc = [`x`, `scaleX`, `originX`],
  yc = [`y`, `scaleY`, `originY`];
function bc(e, t, n, r) {
  (_c(e.x, t, vc, n ? n.x : void 0, r ? r.x : void 0),
    _c(e.y, t, yc, n ? n.y : void 0, r ? r.y : void 0));
}
function xc(e) {
  return e.translate === 0 && e.scale === 1;
}
function Sc(e) {
  return xc(e.x) && xc(e.y);
}
function Cc(e, t) {
  return e.min === t.min && e.max === t.max;
}
function wc(e, t) {
  return Cc(e.x, t.x) && Cc(e.y, t.y);
}
function Tc(e, t) {
  return (
    Math.round(e.min) === Math.round(t.min) &&
    Math.round(e.max) === Math.round(t.max)
  );
}
function Ec(e, t) {
  return Tc(e.x, t.x) && Tc(e.y, t.y);
}
function Dc(e) {
  return Y(e.x) / Y(e.y);
}
function Oc(e, t) {
  return (
    e.translate === t.translate &&
    e.scale === t.scale &&
    e.originPoint === t.originPoint
  );
}
var kc = class {
  constructor() {
    this.members = [];
  }
  add(e) {
    (yr(this.members, e), e.scheduleRender());
  }
  remove(e) {
    if (
      (br(this.members, e),
      e === this.prevLead && (this.prevLead = void 0),
      e === this.lead)
    ) {
      let e = this.members[this.members.length - 1];
      e && this.promote(e);
    }
  }
  relegate(e) {
    let t = this.members.findIndex((t) => e === t);
    if (t === 0) return !1;
    let n;
    for (let e = t; e >= 0; e--) {
      let t = this.members[e];
      if (t.isPresent !== !1) {
        n = t;
        break;
      }
    }
    return n ? (this.promote(n), !0) : !1;
  }
  promote(e, t) {
    let n = this.lead;
    if (e !== n && ((this.prevLead = n), (this.lead = e), e.show(), n)) {
      (n.instance && n.scheduleRender(),
        e.scheduleRender(),
        (e.resumeFrom = n),
        t && (e.resumeFrom.preserveOpacity = !0),
        n.snapshot &&
          ((e.snapshot = n.snapshot),
          (e.snapshot.latestValues = n.animationValues || n.latestValues)),
        e.root && e.root.isUpdating && (e.isLayoutDirty = !0));
      let { crossfade: r } = e.options;
      r === !1 && n.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((e) => {
      let { options: t, resumingFrom: n } = e;
      (t.onExitComplete && t.onExitComplete(),
        n && n.options.onExitComplete && n.options.onExitComplete());
    });
  }
  scheduleRender() {
    this.members.forEach((e) => {
      e.instance && e.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
};
function Ac(e, t, n) {
  let r = ``,
    i = e.x.translate / t.x,
    a = e.y.translate / t.y,
    o = n?.z || 0;
  if (
    ((i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n)
  ) {
    let {
      transformPerspective: e,
      rotate: t,
      rotateX: i,
      rotateY: a,
      skewX: o,
      skewY: s,
    } = n;
    (e && (r = `perspective(${e}px) ${r}`),
      t && (r += `rotate(${t}deg) `),
      i && (r += `rotateX(${i}deg) `),
      a && (r += `rotateY(${a}deg) `),
      o && (r += `skewX(${o}deg) `),
      s && (r += `skewY(${s}deg) `));
  }
  let s = e.x.scale * t.x,
    c = e.y.scale * t.y;
  return ((s !== 1 || c !== 1) && (r += `scale(${s}, ${c})`), r || `none`);
}
var jc = {
    type: `projectionFrame`,
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0,
  },
  Mc = typeof window < `u` && window.MotionDebug !== void 0,
  Nc = [``, `X`, `Y`, `Z`],
  Pc = { visibility: `hidden` },
  Fc = 1e3,
  Ic = 0;
function Lc(e, t, n, r) {
  let { latestValues: i } = t;
  i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
}
function Rc(e) {
  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
  let { visualElement: t } = e.options;
  if (!t) return;
  let n = Mr(t);
  if (window.MotionHasOptimisedAnimation(n, `transform`)) {
    let { layout: t, layoutId: r } = e.options;
    window.MotionCancelOptimisedAnimation(n, `transform`, A, !(t || r));
  }
  let { parent: r } = e;
  r && !r.hasCheckedOptimisedAppear && Rc(r);
}
function zc({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: r,
  resetTransform: i,
}) {
  return class {
    constructor(e = {}, n = t?.()) {
      ((this.id = Ic++),
        (this.animationId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            Mc &&
              (jc.totalNodes =
                jc.resolvedTargetDeltas =
                jc.recalculatedProjection =
                  0),
            this.nodes.forEach(Hc),
            this.nodes.forEach(Yc),
            this.nodes.forEach(Xc),
            this.nodes.forEach(Uc),
            Mc && window.MotionDebug.record(jc));
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = e),
        (this.root = n ? n.root || n : this),
        (this.path = n ? [...n.path, n] : []),
        (this.parent = n),
        (this.depth = n ? n.depth + 1 : 0));
      for (let e = 0; e < this.path.length; e++)
        this.path[e].shouldResetTransform = !0;
      this.root === this && (this.nodes = new nc());
    }
    addEventListener(e, t) {
      return (
        this.eventHandlers.has(e) || this.eventHandlers.set(e, new xr()),
        this.eventHandlers.get(e).add(t)
      );
    }
    notifyListeners(e, ...t) {
      let n = this.eventHandlers.get(e);
      n && n.notify(...t);
    }
    hasListeners(e) {
      return this.eventHandlers.has(e);
    }
    mount(t, n = this.root.hasTreeAnimated) {
      if (this.instance) return;
      ((this.isSVG = ec(t)), (this.instance = t));
      let { layoutId: r, layout: i, visualElement: a } = this.options;
      if (
        (a && !a.current && a.mount(t),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        n && (i || r) && (this.isLayoutDirty = !0),
        e)
      ) {
        let n,
          r = () => (this.root.updateBlockedByResize = !1);
        e(t, () => {
          ((this.root.updateBlockedByResize = !0),
            n && n(),
            (n = rc(r, 250)),
            Ks.hasAnimatedSinceResize &&
              ((Ks.hasAnimatedSinceResize = !1), this.nodes.forEach(Jc)));
        });
      }
      (r && this.root.registerSharedNode(r, this),
        this.options.animate !== !1 &&
          a &&
          (r || i) &&
          this.addEventListener(
            `didUpdate`,
            ({
              delta: e,
              hasLayoutChanged: t,
              hasRelativeTargetChanged: n,
              layout: r,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              let i = this.options.transition || a.getDefaultTransition() || rl,
                { onLayoutAnimationStart: o, onLayoutAnimationComplete: s } =
                  a.getProps(),
                c = !this.targetLayout || !Ec(this.targetLayout, r) || n,
                l = !t && n;
              if (
                this.options.layoutRoot ||
                (this.resumeFrom && this.resumeFrom.instance) ||
                l ||
                (t && (c || !this.currentAnimation))
              ) {
                (this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0)),
                  this.setAnimationOrigin(e, l));
                let t = { ...Bn(i, `layout`), onPlay: o, onComplete: s };
                ((a.shouldReduceMotion || this.options.layoutRoot) &&
                  ((t.delay = 0), (t.type = !1)),
                  this.startAnimation(t));
              } else
                (t || Jc(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete());
              this.targetLayout = r;
            },
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(),
        this.root.nodes.remove(this));
      let e = this.getStack();
      (e && e.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        j(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(Zc),
        this.animationId++);
    }
    getTransformTemplate() {
      let { visualElement: e } = this.options;
      return e && e.getProps().transformTemplate;
    }
    willUpdate(e = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          Rc(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let e = 0; e < this.path.length; e++) {
        let t = this.path[e];
        ((t.shouldResetTransform = !0),
          t.updateScroll(`snapshot`),
          t.options.layoutRoot && t.willUpdate(!1));
      }
      let { layoutId: t, layout: n } = this.options;
      if (t === void 0 && !n) return;
      let r = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = r
        ? r(this.latestValues, ``)
        : void 0),
        this.updateSnapshot(),
        e && this.notifyListeners(`willUpdate`));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        (this.unblockUpdate(),
          this.clearAllSnapshots(),
          this.nodes.forEach(Gc));
        return;
      }
      (this.isUpdating || this.nodes.forEach(Kc),
        (this.isUpdating = !1),
        this.nodes.forEach(qc),
        this.nodes.forEach(Bc),
        this.nodes.forEach(Vc),
        this.clearAllSnapshots());
      let e = B.now();
      ((M.delta = F(0, 1e3 / 60, e - M.timestamp)),
        (M.timestamp = e),
        (M.isProcessing = !0),
        He.update.process(M),
        He.preRender.process(M),
        He.render.process(M),
        (M.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), _t.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(Wc), this.sharedNodes.forEach(Qc));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        A.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      A.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      !this.snapshot && this.instance && (this.snapshot = this.measure());
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
      let e = this.layout;
      ((this.layout = this.measure(!1)),
        (this.layoutCorrected = X()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners(`measure`, this.layout.layoutBox));
      let { visualElement: t } = this.options;
      t &&
        t.notify(
          `LayoutMeasure`,
          this.layout.layoutBox,
          e ? e.layoutBox : void 0,
        );
    }
    updateScroll(e = `measure`) {
      let t = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === e &&
          (t = !1),
        t)
      ) {
        let t = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: e,
          isRoot: t,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : t,
        };
      }
    }
    resetTransform() {
      if (!i) return;
      let e =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        t = this.projectionDelta && !Sc(this.projectionDelta),
        n = this.getTransformTemplate(),
        r = n ? n(this.latestValues, ``) : void 0,
        a = r !== this.prevTransformTemplateValue;
      e &&
        (t || Cs(this.latestValues) || a) &&
        (i(this.instance, r),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(e = !0) {
      let t = this.measurePageBox(),
        n = this.removeElementScroll(t);
      return (
        e && (n = this.removeTransform(n)),
        sl(n),
        {
          animationId: this.root.animationId,
          measuredBox: t,
          layoutBox: n,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      let { visualElement: e } = this.options;
      if (!e) return X();
      let t = e.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(ll))) {
        let { scroll: e } = this.root;
        e && (Ns(t.x, e.offset.x), Ns(t.y, e.offset.y));
      }
      return t;
    }
    removeElementScroll(e) {
      let t = X();
      if ((Q(t, e), this.scroll?.wasRoot)) return t;
      for (let n = 0; n < this.path.length; n++) {
        let r = this.path[n],
          { scroll: i, options: a } = r;
        r !== this.root &&
          i &&
          a.layoutScroll &&
          (i.wasRoot && Q(t, e), Ns(t.x, i.offset.x), Ns(t.y, i.offset.y));
      }
      return t;
    }
    applyTransform(e, t = !1) {
      let n = X();
      Q(n, e);
      for (let e = 0; e < this.path.length; e++) {
        let r = this.path[e];
        (!t &&
          r.options.layoutScroll &&
          r.scroll &&
          r !== r.root &&
          Fs(n, { x: -r.scroll.offset.x, y: -r.scroll.offset.y }),
          Cs(r.latestValues) && Fs(n, r.latestValues));
      }
      return (Cs(this.latestValues) && Fs(n, this.latestValues), n);
    }
    removeTransform(e) {
      let t = X();
      Q(t, e);
      for (let e = 0; e < this.path.length; e++) {
        let n = this.path[e];
        if (!n.instance || !Cs(n.latestValues)) continue;
        Ss(n.latestValues) && n.updateSnapshot();
        let r = X();
        (Q(r, n.measurePageBox()),
          bc(t, n.latestValues, n.snapshot ? n.snapshot.layoutBox : void 0, r));
      }
      return (Cs(this.latestValues) && bc(t, this.latestValues), t);
    }
    setTargetDelta(e) {
      ((this.targetDelta = e),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0));
    }
    setOptions(e) {
      this.options = {
        ...this.options,
        ...e,
        crossfade: e.crossfade === void 0 || e.crossfade,
      };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== M.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(e = !1) {
      let t = this.getLead();
      ((this.isProjectionDirty ||= t.isProjectionDirty),
        (this.isTransformDirty ||= t.isTransformDirty),
        (this.isSharedProjectionDirty ||= t.isSharedProjectionDirty));
      let n = !!this.resumingFrom || this !== t;
      if (!(
        e ||
        (n && this.isSharedProjectionDirty) ||
        this.isProjectionDirty ||
        this.parent?.isProjectionDirty ||
        this.attemptToResolveRelativeTarget ||
        this.root.updateBlockedByResize
      ))
        return;
      let { layout: r, layoutId: i } = this.options;
      if (this.layout && (r || i)) {
        if (
          ((this.resolvedRelativeTargetAt = M.timestamp),
          !this.targetDelta && !this.relativeTarget)
        ) {
          let e = this.getClosestProjectingParent();
          e && e.layout && this.animationProgress !== 1
            ? ((this.relativeParent = e),
              this.forceRelativeParentToResolveTarget(),
              (this.relativeTarget = X()),
              (this.relativeTargetOrigin = X()),
              rs(
                this.relativeTargetOrigin,
                this.layout.layoutBox,
                e.layout.layoutBox,
              ),
              Q(this.relativeTarget, this.relativeTargetOrigin))
            : (this.relativeParent = this.relativeTarget = void 0);
        }
        if (this.relativeTarget || this.targetDelta) {
          if (
            (this.target ||
              ((this.target = X()), (this.targetWithTransforms = X())),
            this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.relativeParent &&
            this.relativeParent.target
              ? (this.forceRelativeParentToResolveTarget(),
                ts(
                  this.target,
                  this.relativeTarget,
                  this.relativeParent.target,
                ))
              : this.targetDelta
                ? (this.resumingFrom
                    ? (this.target = this.applyTransform(this.layout.layoutBox))
                    : Q(this.target, this.layout.layoutBox),
                  ks(this.target, this.targetDelta))
                : Q(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget)
          ) {
            this.attemptToResolveRelativeTarget = !1;
            let e = this.getClosestProjectingParent();
            e &&
            !!e.resumingFrom == !!this.resumingFrom &&
            !e.options.layoutScroll &&
            e.target &&
            this.animationProgress !== 1
              ? ((this.relativeParent = e),
                this.forceRelativeParentToResolveTarget(),
                (this.relativeTarget = X()),
                (this.relativeTargetOrigin = X()),
                rs(this.relativeTargetOrigin, this.target, e.target),
                Q(this.relativeTarget, this.relativeTargetOrigin))
              : (this.relativeParent = this.relativeTarget = void 0);
          }
          Mc && jc.resolvedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (!(
        !this.parent ||
        Ss(this.parent.latestValues) ||
        ws(this.parent.latestValues)
      ))
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    calcProjection() {
      let e = this.getLead(),
        t = !!this.resumingFrom || this !== e,
        n = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1),
        t &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (n = !1),
        this.resolvedRelativeTargetAt === M.timestamp && (n = !1),
        n)
      )
        return;
      let { layout: r, layoutId: i } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(r || i))
      )
        return;
      Q(this.layoutCorrected, this.layout.layoutBox);
      let a = this.treeScale.x,
        o = this.treeScale.y;
      (Ms(this.layoutCorrected, this.treeScale, this.path, t),
        e.layout &&
          !e.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((e.target = e.layout.layoutBox), (e.targetWithTransforms = X())));
      let { target: s } = e;
      s
        ? (!this.projectionDelta || !this.prevProjectionDelta
            ? this.createProjectionDeltas()
            : (mc(this.prevProjectionDelta.x, this.projectionDelta.x),
              mc(this.prevProjectionDelta.y, this.projectionDelta.y)),
          $o(this.projectionDelta, this.layoutCorrected, s, this.latestValues),
          (this.treeScale.x === a &&
            this.treeScale.y === o &&
            Oc(this.projectionDelta.x, this.prevProjectionDelta.x) &&
            Oc(this.projectionDelta.y, this.prevProjectionDelta.y)) ||
            ((this.hasProjected = !0),
            this.scheduleRender(),
            this.notifyListeners(`projectionUpdate`, s)),
          Mc && jc.recalculatedProjection++)
        : this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(e = !0) {
      var t;
      if (((t = this.options.visualElement) == null || t.scheduleRender(), e)) {
        let e = this.getStack();
        e && e.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      ((this.prevProjectionDelta = gs()),
        (this.projectionDelta = gs()),
        (this.projectionDeltaWithTransform = gs()));
    }
    setAnimationOrigin(e, t = !1) {
      let n = this.snapshot,
        r = n ? n.latestValues : {},
        i = { ...this.latestValues },
        a = gs();
      ((this.relativeParent && this.relativeParent.options.layoutRoot) ||
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !t));
      let o = X(),
        s =
          (n ? n.source : void 0) !==
          (this.layout ? this.layout.source : void 0),
        c = this.getStack(),
        l = !c || c.members.length <= 1,
        u = !(!s || l || this.options.crossfade !== !0 || this.path.some(nl));
      this.animationProgress = 0;
      let d;
      ((this.mixTargetDelta = (t) => {
        let n = t / 1e3;
        ($c(a.x, e.x, n),
          $c(a.y, e.y, n),
          this.setTargetDelta(a),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (rs(o, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            tl(this.relativeTarget, this.relativeTargetOrigin, o, n),
            d && wc(this.relativeTarget, d) && (this.isProjectionDirty = !1),
            (d ||= X()),
            Q(d, this.relativeTarget)),
          s &&
            ((this.animationValues = i), cc(i, r, this.latestValues, n, u, l)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = n));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(e) {
      (this.notifyListeners(`animationStart`),
        this.currentAnimation && this.currentAnimation.stop(),
        this.resumingFrom &&
          this.resumingFrom.currentAnimation &&
          this.resumingFrom.currentAnimation.stop(),
        (this.pendingAnimation &&= (j(this.pendingAnimation), void 0)),
        (this.pendingAnimation = A.update(() => {
          ((Ks.hasAnimatedSinceResize = !0),
            (this.currentAnimation = $s(0, Fc, {
              ...e,
              onUpdate: (t) => {
                (this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t));
              },
              onComplete: () => {
                (e.onComplete && e.onComplete(), this.completeAnimation());
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      let e = this.getStack();
      (e && e.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners(`animationComplete`));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(Fc),
        this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      let e = this.getLead(),
        { targetWithTransforms: t, target: n, layout: r, latestValues: i } = e;
      if (t && n && r) {
        if (
          this !== e &&
          this.layout &&
          r &&
          cl(this.options.animationType, this.layout.layoutBox, r.layoutBox)
        ) {
          n = this.target || X();
          let t = Y(this.layout.layoutBox.x);
          ((n.x.min = e.target.x.min), (n.x.max = n.x.min + t));
          let r = Y(this.layout.layoutBox.y);
          ((n.y.min = e.target.y.min), (n.y.max = n.y.min + r));
        }
        (Q(t, n),
          Fs(t, i),
          $o(this.projectionDeltaWithTransform, this.layoutCorrected, t, i));
      }
    }
    registerSharedNode(e, t) {
      (this.sharedNodes.has(e) || this.sharedNodes.set(e, new kc()),
        this.sharedNodes.get(e).add(t));
      let n = t.options.initialPromotionConfig;
      t.promote({
        transition: n ? n.transition : void 0,
        preserveFollowOpacity:
          n && n.shouldPreserveFollowOpacity
            ? n.shouldPreserveFollowOpacity(t)
            : void 0,
      });
    }
    isLead() {
      let e = this.getStack();
      return !e || e.lead === this;
    }
    getLead() {
      let { layoutId: e } = this.options;
      return (e && this.getStack()?.lead) || this;
    }
    getPrevLead() {
      let { layoutId: e } = this.options;
      return e ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      let { layoutId: e } = this.options;
      if (e) return this.root.sharedNodes.get(e);
    }
    promote({ needsReset: e, transition: t, preserveFollowOpacity: n } = {}) {
      let r = this.getStack();
      (r && r.promote(this, n),
        e && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        t && this.setOptions({ transition: t }));
    }
    relegate() {
      let e = this.getStack();
      return e ? e.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      let { visualElement: e } = this.options;
      if (!e) return;
      let t = !1,
        { latestValues: n } = e;
      if (
        ((n.z ||
          n.rotate ||
          n.rotateX ||
          n.rotateY ||
          n.rotateZ ||
          n.skewX ||
          n.skewY) &&
          (t = !0),
        !t)
      )
        return;
      let r = {};
      n.z && Lc(`z`, e, r, this.animationValues);
      for (let t = 0; t < Nc.length; t++)
        (Lc(`rotate${Nc[t]}`, e, r, this.animationValues),
          Lc(`skew${Nc[t]}`, e, r, this.animationValues));
      e.render();
      for (let t in r)
        (e.setStaticValue(t, r[t]),
          this.animationValues && (this.animationValues[t] = r[t]));
      e.scheduleRender();
    }
    getProjectionStyles(e) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) return Pc;
      let t = { visibility: `` },
        n = this.getTransformTemplate();
      if (this.needsReset)
        return (
          (this.needsReset = !1),
          (t.opacity = ``),
          (t.pointerEvents = Pt(e?.pointerEvents) || ``),
          (t.transform = n ? n(this.latestValues, ``) : `none`),
          t
        );
      let r = this.getLead();
      if (!this.projectionDelta || !this.layout || !r.target) {
        let t = {};
        return (
          this.options.layoutId &&
            ((t.opacity =
              this.latestValues.opacity === void 0
                ? 1
                : this.latestValues.opacity),
            (t.pointerEvents = Pt(e?.pointerEvents) || ``)),
          this.hasProjected &&
            !Cs(this.latestValues) &&
            ((t.transform = n ? n({}, ``) : `none`), (this.hasProjected = !1)),
          t
        );
      }
      let i = r.animationValues || r.latestValues;
      (this.applyTransformsToTarget(),
        (t.transform = Ac(
          this.projectionDeltaWithTransform,
          this.treeScale,
          i,
        )),
        n && (t.transform = n(i, t.transform)));
      let { x: a, y: o } = this.projectionDelta;
      ((t.transformOrigin = `${a.origin * 100}% ${o.origin * 100}% 0`),
        (t.opacity = r.animationValues
          ? r === this
            ? (i.opacity ?? this.latestValues.opacity ?? 1)
            : this.preserveOpacity
              ? this.latestValues.opacity
              : i.opacityExit
          : r === this
            ? i.opacity === void 0
              ? ``
              : i.opacity
            : i.opacityExit === void 0
              ? 0
              : i.opacityExit));
      for (let e in yn) {
        if (i[e] === void 0) continue;
        let { correct: n, applyTo: a } = yn[e],
          o = t.transform === `none` ? i[e] : n(i[e], r);
        if (a) {
          let e = a.length;
          for (let n = 0; n < e; n++) t[a[n]] = o;
        } else t[e] = o;
      }
      return (
        this.options.layoutId &&
          (t.pointerEvents = r === this ? Pt(e?.pointerEvents) || `` : `none`),
        t
      );
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach((e) => e.currentAnimation?.stop()),
        this.root.nodes.forEach(Gc),
        this.root.sharedNodes.clear());
    }
  };
}
function Bc(e) {
  e.updateLayout();
}
function Vc(e) {
  let t = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners(`didUpdate`)) {
    let { layoutBox: n, measuredBox: r } = e.layout,
      { animationType: i } = e.options,
      a = t.source !== e.layout.source;
    i === `size`
      ? Z((e) => {
          let r = a ? t.measuredBox[e] : t.layoutBox[e],
            i = Y(r);
          ((r.min = n[e].min), (r.max = r.min + i));
        })
      : cl(i, t.layoutBox, n) &&
        Z((r) => {
          let i = a ? t.measuredBox[r] : t.layoutBox[r],
            o = Y(n[r]);
          ((i.max = i.min + o),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[r].max = e.relativeTarget[r].min + o)));
        });
    let o = gs();
    $o(o, n, t.layoutBox);
    let s = gs();
    a ? $o(s, e.applyTransform(r, !0), t.measuredBox) : $o(s, n, t.layoutBox);
    let c = !Sc(o),
      l = !1;
    if (!e.resumeFrom) {
      let r = e.getClosestProjectingParent();
      if (r && !r.resumeFrom) {
        let { snapshot: i, layout: a } = r;
        if (i && a) {
          let o = X();
          rs(o, t.layoutBox, i.layoutBox);
          let s = X();
          (rs(s, n, a.layoutBox),
            Ec(o, s) || (l = !0),
            r.options.layoutRoot &&
              ((e.relativeTarget = s),
              (e.relativeTargetOrigin = o),
              (e.relativeParent = r)));
        }
      }
    }
    e.notifyListeners(`didUpdate`, {
      layout: n,
      snapshot: t,
      delta: s,
      layoutDelta: o,
      hasLayoutChanged: c,
      hasRelativeTargetChanged: l,
    });
  } else if (e.isLead()) {
    let { onExitComplete: t } = e.options;
    t && t();
  }
  e.options.transition = void 0;
}
function Hc(e) {
  (Mc && jc.totalNodes++,
    e.parent &&
      (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
      (e.isSharedProjectionDirty ||= !!(
        e.isProjectionDirty ||
        e.parent.isProjectionDirty ||
        e.parent.isSharedProjectionDirty
      )),
      (e.isTransformDirty ||= e.parent.isTransformDirty)));
}
function Uc(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function Wc(e) {
  e.clearSnapshot();
}
function Gc(e) {
  e.clearMeasurements();
}
function Kc(e) {
  e.isLayoutDirty = !1;
}
function qc(e) {
  let { visualElement: t } = e.options;
  (t && t.getProps().onBeforeLayoutMeasure && t.notify(`BeforeLayoutMeasure`),
    e.resetTransform());
}
function Jc(e) {
  (e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0));
}
function Yc(e) {
  e.resolveTargetDelta();
}
function Xc(e) {
  e.calcProjection();
}
function Zc(e) {
  e.resetSkewAndRotation();
}
function Qc(e) {
  e.removeLeadSnapshot();
}
function $c(e, t, n) {
  ((e.translate = G(t.translate, 0, n)),
    (e.scale = G(t.scale, 1, n)),
    (e.origin = t.origin),
    (e.originPoint = t.originPoint));
}
function el(e, t, n, r) {
  ((e.min = G(t.min, n.min, r)), (e.max = G(t.max, n.max, r)));
}
function tl(e, t, n, r) {
  (el(e.x, t.x, n.x, r), el(e.y, t.y, n.y, r));
}
function nl(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
var rl = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  il = (e) =>
    typeof navigator < `u` &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(e),
  al = il(`applewebkit/`) && !il(`chrome/`) ? Math.round : D;
function ol(e) {
  ((e.min = al(e.min)), (e.max = al(e.max)));
}
function sl(e) {
  (ol(e.x), ol(e.y));
}
function cl(e, t, n) {
  return (
    e === `position` || (e === `preserve-aspect` && !Zo(Dc(t), Dc(n), 0.2))
  );
}
function ll(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
var ul = zc({
    attachResizeListener: (e, t) => Po(e, `resize`, t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body.scrollLeft,
      y: document.documentElement.scrollTop || document.body.scrollTop,
    }),
    checkIsScrollRoot: () => !0,
  }),
  dl = { current: void 0 },
  fl = zc({
    measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
    defaultParent: () => {
      if (!dl.current) {
        let e = new ul({});
        (e.mount(window), e.setOptions({ layoutScroll: !0 }), (dl.current = e));
      }
      return dl.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t === void 0 ? `none` : t;
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === `fixed`,
  }),
  pl = {
    pan: { Feature: Gs },
    drag: { Feature: Us, ProjectionNode: fl, MeasureLayout: Zs },
  };
function ml(e, t, n) {
  let { props: r } = e;
  e.animationState &&
    r.whileHover &&
    e.animationState.setActive(`whileHover`, n === `Start`);
  let i = r[`onHover` + n];
  i && A.postRender(() => i(t, Fo(t)));
}
var hl = class extends J {
    mount() {
      let { current: e } = this.node;
      e &&
        (this.unmount = ir(
          e,
          (e) => (ml(this.node, e, `Start`), (e) => ml(this.node, e, `End`)),
        ));
    }
    unmount() {}
  },
  gl = class extends J {
    constructor() {
      (super(...arguments), (this.isActive = !1));
    }
    onFocus() {
      let e = !1;
      try {
        e = this.node.current.matches(`:focus-visible`);
      } catch {
        e = !0;
      }
      e &&
        this.node.animationState &&
        (this.node.animationState.setActive(`whileFocus`, !0),
        (this.isActive = !0));
    }
    onBlur() {
      this.isActive &&
        this.node.animationState &&
        (this.node.animationState.setActive(`whileFocus`, !1),
        (this.isActive = !1));
    }
    mount() {
      this.unmount = pa(
        Po(this.node.current, `focus`, () => this.onFocus()),
        Po(this.node.current, `blur`, () => this.onBlur()),
      );
    }
    unmount() {}
  };
function _l(e, t, n) {
  let { props: r } = e;
  e.animationState &&
    r.whileTap &&
    e.animationState.setActive(`whileTap`, n === `Start`);
  let i = r[`onTap` + (n === `End` ? `` : n)];
  i && A.postRender(() => i(t, Fo(t)));
}
var vl = class extends J {
    mount() {
      let { current: e } = this.node;
      e &&
        (this.unmount = mr(
          e,
          (e) => (
            _l(this.node, e, `Start`),
            (e, { success: t }) => _l(this.node, e, t ? `End` : `Cancel`)
          ),
          { useGlobalTarget: this.node.props.globalTapTarget },
        ));
    }
    unmount() {}
  },
  yl = new WeakMap(),
  bl = new WeakMap(),
  xl = (e) => {
    let t = yl.get(e.target);
    t && t(e);
  },
  Sl = (e) => {
    e.forEach(xl);
  };
function Cl({ root: e, ...t }) {
  let n = e || document;
  bl.has(n) || bl.set(n, {});
  let r = bl.get(n),
    i = JSON.stringify(t);
  return (
    r[i] || (r[i] = new IntersectionObserver(Sl, { root: e, ...t })),
    r[i]
  );
}
function wl(e, t, n) {
  let r = Cl(t);
  return (
    yl.set(e, n),
    r.observe(e),
    () => {
      (yl.delete(e), r.unobserve(e));
    }
  );
}
var Tl = { some: 0, all: 1 },
  El = class extends J {
    constructor() {
      (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
    }
    startObserver() {
      this.unmount();
      let { viewport: e = {} } = this.node.getProps(),
        { root: t, margin: n, amount: r = `some`, once: i } = e,
        a = {
          root: t ? t.current : void 0,
          rootMargin: n,
          threshold: typeof r == `number` ? r : Tl[r],
        };
      return wl(this.node.current, a, (e) => {
        let { isIntersecting: t } = e;
        if (
          this.isInView === t ||
          ((this.isInView = t), i && !t && this.hasEnteredView)
        )
          return;
        (t && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive(`whileInView`, t));
        let { onViewportEnter: n, onViewportLeave: r } = this.node.getProps(),
          a = t ? n : r;
        a && a(e);
      });
    }
    mount() {
      this.startObserver();
    }
    update() {
      if (typeof IntersectionObserver > `u`) return;
      let { props: e, prevProps: t } = this.node;
      [`amount`, `margin`, `root`].some(Dl(e, t)) && this.startObserver();
    }
    unmount() {}
  };
function Dl({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
var Ol = {
    inView: { Feature: El },
    tap: { Feature: vl },
    focus: { Feature: gl },
    hover: { Feature: hl },
  },
  kl = { layout: { ProjectionNode: fl, MeasureLayout: Zs } },
  Al = { current: null },
  jl = { current: !1 };
function Ml() {
  if (((jl.current = !0), je)) {
    if (window.matchMedia) {
      let e = window.matchMedia(`(prefers-reduced-motion)`),
        t = () => (Al.current = e.matches);
      (e.addListener(t), t());
    } else Al.current = !1;
  }
}
var Nl = [...Ji, H, U],
  Pl = (e) => Nl.find(qi(e)),
  Fl = new WeakMap();
function Il(e, t, n) {
  for (let r in t) {
    let i = t[r],
      a = n[r];
    if (N(i)) e.addValue(r, i);
    else if (N(a)) e.addValue(r, Dr(i, { owner: e }));
    else if (a !== i) {
      if (e.hasValue(r)) {
        let t = e.getValue(r);
        t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i);
      } else {
        let t = e.getStaticValue(r);
        e.addValue(r, Dr(t === void 0 ? i : t, { owner: e }));
      }
    }
  }
  for (let r in n) t[r] === void 0 && e.removeValue(r);
  return t;
}
var Ll = [
    `AnimationStart`,
    `AnimationComplete`,
    `Update`,
    `BeforeLayoutMeasure`,
    `LayoutMeasure`,
    `LayoutAnimationStart`,
    `LayoutAnimationComplete`,
  ],
  Rl = class {
    scrapeMotionValuesFromProps(e, t, n) {
      return {};
    }
    constructor(
      {
        parent: e,
        props: t,
        presenceContext: n,
        reducedMotionConfig: r,
        blockInitialAnimation: i,
        visualState: a,
      },
      o = {},
    ) {
      ((this.current = null),
        (this.children = new Set()),
        (this.isVariantNode = !1),
        (this.isControllingVariants = !1),
        (this.shouldReduceMotion = null),
        (this.values = new Map()),
        (this.KeyframeResolver = Vi),
        (this.features = {}),
        (this.valueSubscriptions = new Map()),
        (this.prevMotionValues = {}),
        (this.events = {}),
        (this.propEventSubscriptions = {}),
        (this.notifyUpdate = () => this.notify(`Update`, this.latestValues)),
        (this.render = () => {
          this.current &&
            (this.triggerBuild(),
            this.renderInstance(
              this.current,
              this.renderState,
              this.props.style,
              this.projection,
            ));
        }),
        (this.renderScheduledAt = 0),
        (this.scheduleRender = () => {
          let e = B.now();
          this.renderScheduledAt < e &&
            ((this.renderScheduledAt = e), A.render(this.render, !1, !0));
        }));
      let { latestValues: s, renderState: c, onUpdate: l } = a;
      ((this.onUpdate = l),
        (this.latestValues = s),
        (this.baseTarget = { ...s }),
        (this.initialValues = t.initial ? { ...s } : {}),
        (this.renderState = c),
        (this.parent = e),
        (this.props = t),
        (this.presenceContext = n),
        (this.depth = e ? e.depth + 1 : 0),
        (this.reducedMotionConfig = r),
        (this.options = o),
        (this.blockInitialAnimation = !!i),
        (this.isControllingVariants = st(t)),
        (this.isVariantNode = ct(t)),
        this.isVariantNode && (this.variantChildren = new Set()),
        (this.manuallyAnimateOnMount = !!(e && e.current)));
      let { willChange: u, ...d } = this.scrapeMotionValuesFromProps(
        t,
        {},
        this,
      );
      for (let e in d) {
        let t = d[e];
        s[e] !== void 0 && N(t) && t.set(s[e], !1);
      }
    }
    mount(e) {
      ((this.current = e),
        Fl.set(e, this),
        this.projection &&
          !this.projection.instance &&
          this.projection.mount(e),
        this.parent &&
          this.isVariantNode &&
          !this.isControllingVariants &&
          (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach((e, t) => this.bindToMotionValue(t, e)),
        jl.current || Ml(),
        (this.shouldReduceMotion =
          this.reducedMotionConfig === `never`
            ? !1
            : this.reducedMotionConfig === `always` || Al.current),
        this.parent && this.parent.children.add(this),
        this.update(this.props, this.presenceContext));
    }
    unmount() {
      (Fl.delete(this.current),
        this.projection && this.projection.unmount(),
        j(this.notifyUpdate),
        j(this.render),
        this.valueSubscriptions.forEach((e) => e()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent && this.parent.children.delete(this));
      for (let e in this.events) this.events[e].clear();
      for (let e in this.features) {
        let t = this.features[e];
        t && (t.unmount(), (t.isMounted = !1));
      }
      this.current = null;
    }
    bindToMotionValue(e, t) {
      this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)();
      let n = P.has(e),
        r = t.on(`change`, (t) => {
          ((this.latestValues[e] = t),
            this.props.onUpdate && A.preRender(this.notifyUpdate),
            n && this.projection && (this.projection.isTransformDirty = !0));
        }),
        i = t.on(`renderRequest`, this.scheduleRender),
        a;
      (window.MotionCheckAppearSync &&
        (a = window.MotionCheckAppearSync(this, e, t)),
        this.valueSubscriptions.set(e, () => {
          (r(), i(), a && a(), t.owner && t.stop());
        }));
    }
    sortNodePosition(e) {
      return !this.current ||
        !this.sortInstanceNodePosition ||
        this.type !== e.type
        ? 0
        : this.sortInstanceNodePosition(this.current, e.current);
    }
    updateFeatures() {
      let e = `animation`;
      for (e in Ge) {
        let t = Ge[e];
        if (!t) continue;
        let { isEnabled: n, Feature: r } = t;
        if (
          (!this.features[e] &&
            r &&
            n(this.props) &&
            (this.features[e] = new r(this)),
          this.features[e])
        ) {
          let t = this.features[e];
          t.isMounted ? t.update() : (t.mount(), (t.isMounted = !0));
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current
        ? this.measureInstanceViewportBox(this.current, this.props)
        : X();
    }
    getStaticValue(e) {
      return this.latestValues[e];
    }
    setStaticValue(e, t) {
      this.latestValues[e] = t;
    }
    update(e, t) {
      ((e.transformTemplate || this.props.transformTemplate) &&
        this.scheduleRender(),
        (this.prevProps = this.props),
        (this.props = e),
        (this.prevPresenceContext = this.presenceContext),
        (this.presenceContext = t));
      for (let t = 0; t < Ll.length; t++) {
        let n = Ll[t];
        this.propEventSubscriptions[n] &&
          (this.propEventSubscriptions[n](),
          delete this.propEventSubscriptions[n]);
        let r = e[`on` + n];
        r && (this.propEventSubscriptions[n] = this.on(n, r));
      }
      ((this.prevMotionValues = Il(
        this,
        this.scrapeMotionValuesFromProps(e, this.prevProps, this),
        this.prevMotionValues,
      )),
        this.handleChildMotionValue && this.handleChildMotionValue(),
        this.onUpdate && this.onUpdate(this));
    }
    getProps() {
      return this.props;
    }
    getVariant(e) {
      return this.props.variants ? this.props.variants[e] : void 0;
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getClosestVariantNode() {
      return this.isVariantNode
        ? this
        : this.parent
          ? this.parent.getClosestVariantNode()
          : void 0;
    }
    addVariantChild(e) {
      let t = this.getClosestVariantNode();
      if (t)
        return (
          t.variantChildren && t.variantChildren.add(e),
          () => t.variantChildren.delete(e)
        );
    }
    addValue(e, t) {
      let n = this.values.get(e);
      t !== n &&
        (n && this.removeValue(e),
        this.bindToMotionValue(e, t),
        this.values.set(e, t),
        (this.latestValues[e] = t.get()));
    }
    removeValue(e) {
      this.values.delete(e);
      let t = this.valueSubscriptions.get(e);
      (t && (t(), this.valueSubscriptions.delete(e)),
        delete this.latestValues[e],
        this.removeValueFromRenderState(e, this.renderState));
    }
    hasValue(e) {
      return this.values.has(e);
    }
    getValue(e, t) {
      if (this.props.values && this.props.values[e])
        return this.props.values[e];
      let n = this.values.get(e);
      return (
        n === void 0 &&
          t !== void 0 &&
          ((n = Dr(t === null ? void 0 : t, { owner: this })),
          this.addValue(e, n)),
        n
      );
    }
    readValue(e, t) {
      let n =
        this.latestValues[e] !== void 0 || !this.current
          ? this.latestValues[e]
          : (this.getBaseTargetFromProps(this.props, e) ??
            this.readValueFromInstance(this.current, e, this.options));
      return (
        n != null &&
          (typeof n == `string` && (Hi(n) || Jr(n))
            ? (n = parseFloat(n))
            : !Pl(n) && U.test(t) && (n = Ei(e, t)),
          this.setBaseTarget(e, N(n) ? n.get() : n)),
        N(n) ? n.get() : n
      );
    }
    setBaseTarget(e, t) {
      this.baseTarget[e] = t;
    }
    getBaseTarget(e) {
      let { initial: t } = this.props,
        n;
      if (typeof t == `string` || typeof t == `object`) {
        let r = At(this.props, t, this.presenceContext?.custom);
        r && (n = r[e]);
      }
      if (t && n !== void 0) return n;
      let r = this.getBaseTargetFromProps(this.props, e);
      return r !== void 0 && !N(r)
        ? r
        : this.initialValues[e] !== void 0 && n === void 0
          ? void 0
          : this.baseTarget[e];
    }
    on(e, t) {
      return (
        this.events[e] || (this.events[e] = new xr()),
        this.events[e].add(t)
      );
    }
    notify(e, ...t) {
      this.events[e] && this.events[e].notify(...t);
    }
  },
  zl = class extends Rl {
    constructor() {
      (super(...arguments), (this.KeyframeResolver = Xi));
    }
    sortInstanceNodePosition(e, t) {
      return e.compareDocumentPosition(t) & 2 ? 1 : -1;
    }
    getBaseTargetFromProps(e, t) {
      return e.style ? e.style[t] : void 0;
    }
    removeValueFromRenderState(e, { vars: t, style: n }) {
      (delete t[e], delete n[e]);
    }
    handleChildMotionValue() {
      this.childSubscription &&
        (this.childSubscription(), delete this.childSubscription);
      let { children: e } = this.props;
      N(e) &&
        (this.childSubscription = e.on(`change`, (e) => {
          this.current && (this.current.textContent = `${e}`);
        }));
    }
  };
function Bl(e) {
  return window.getComputedStyle(e);
}
var Vl = class extends zl {
    constructor() {
      (super(...arguments), (this.type = `html`), (this.renderInstance = gn));
    }
    readValueFromInstance(e, t) {
      if (P.has(t)) {
        let e = Ti(t);
        return (e && e.default) || 0;
      }
      {
        let n = Bl(e),
          r = (Bt(t) ? n.getPropertyValue(t) : n[t]) || 0;
        return typeof r == `string` ? r.trim() : r;
      }
    }
    measureInstanceViewportBox(e, { transformPagePoint: t }) {
      return Is(e, t);
    }
    build(e, t, n) {
      on(e, t, n.transformTemplate);
    }
    scrapeMotionValuesFromProps(e, t, n) {
      return Sn(e, t, n);
    }
  },
  Hl = class extends zl {
    constructor() {
      (super(...arguments),
        (this.type = `svg`),
        (this.isSVGTag = !1),
        (this.measureInstanceViewportBox = X));
    }
    getBaseTargetFromProps(e, t) {
      return e[t];
    }
    readValueFromInstance(e, t) {
      if (P.has(t)) {
        let e = Ti(t);
        return (e && e.default) || 0;
      }
      return ((t = _n.has(t) ? t : ht(t)), e.getAttribute(t));
    }
    scrapeMotionValuesFromProps(e, t, n) {
      return Cn(e, t, n);
    }
    build(e, t, n) {
      fn(e, t, this.isSVGTag, n.transformTemplate);
    }
    renderInstance(e, t, n, r) {
      vn(e, t, n, r);
    }
    mount(e) {
      ((this.isSVGTag = hn(e.tagName)), super.mount(e));
    }
  },
  Ul = (e, t) =>
    Ot(e) ? new Hl(t) : new Vl(t, { allowProjection: e !== C.Fragment }),
  Wl = tt(Pn({ ...No, ...Ol, ...pl, ...kl }, Ul));
function Gl() {
  !jl.current && Ml();
  let [e] = (0, C.useState)(Al.current);
  return e;
}
function $({ children: e, delay: t = 0, className: n = `` }) {
  return Gl()
    ? (0, T.jsx)(`div`, { className: n, children: e })
    : (0, T.jsx)(Wl.div, {
        className: n,
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: !0, amount: 0.15 },
        transition: { duration: 1.05, delay: t, ease: [0.16, 1, 0.3, 1] },
        children: e,
      });
}
function Kl({
  eyebrow: e,
  title: t,
  intro: n,
  align: r = `left`,
  tone: i = `light`,
  className: a = ``,
}) {
  let o = r === `center`,
    s = i === `dark`;
  return (0, T.jsxs)(`div`, {
    className: `${o ? `mx-auto text-center` : ``} max-w-2xl ${a}`,
    children: [
      e &&
        (0, T.jsx)(`p`, {
          className: `text-[11px] font-semibold uppercase tracking-[0.28em] ${s ? `text-brass` : `text-brass-deep`}`,
          children: e,
        }),
      (0, T.jsx)(`h2`, {
        className: `mt-3 font-heading text-[2.05rem] leading-[1.08] text-balance md:text-[2.85rem] ${s ? `text-sand` : `text-navy`}`,
        children: t,
      }),
      n &&
        (0, T.jsx)(`p`, {
          className: `mt-4 text-[16.5px] leading-relaxed ${s ? `text-sand/75` : `text-navy/70`}`,
          children: n,
        }),
    ],
  });
}
function ql() {
  return (0, T.jsx)(`section`, {
    id: `practice-areas`,
    className: `bg-background py-20 md:py-28`,
    children: (0, T.jsxs)(`div`, {
      className: `mx-auto max-w-6xl px-5 md:px-8`,
      children: [
        (0, T.jsx)($, {
          children: (0, T.jsx)(Kl, {
            eyebrow: `Practice Areas`,
            title: `Focused on what matters most to a family`,
            intro: `Family law and criminal defense, handled directly by James Burns — with straight answers and a clear plan from the first conversation.`,
          }),
        }),
        (0, T.jsx)(`div`, {
          className: `mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3`,
          children: b.map((e, t) => {
            let n = e.icon;
            return (0, T.jsx)(
              $,
              {
                delay: t * 0.04,
                className: `h-full`,
                children: (0, T.jsxs)(o, {
                  to: e.to,
                  className: `group relative flex h-full flex-col rounded-2xl border bg-card p-6 shadow-[0_18px_40px_-34px_rgba(27,43,58,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-36px_rgba(27,43,58,0.6)] ${e.featured ? `border-brass/70 ring-1 ring-brass/40` : `border-border/80 hover:border-brass/50`}`,
                  children: [
                    e.featured &&
                      (0, T.jsx)(`span`, {
                        className: `absolute right-4 top-4 rounded-full bg-brass px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-navy`,
                        children: `Key Service`,
                      }),
                    (0, T.jsx)(`span`, {
                      className: `flex h-11 w-11 items-center justify-center rounded-full bg-sand text-brass-deep transition-colors duration-300 group-hover:bg-navy group-hover:text-brass`,
                      children: (0, T.jsx)(n, {
                        className: `h-5 w-5`,
                        strokeWidth: 1.6,
                        "aria-hidden": `true`,
                      }),
                    }),
                    (0, T.jsx)(`h3`, {
                      className: `mt-5 font-heading text-[1.45rem] leading-tight text-navy`,
                      children: e.title,
                    }),
                    (0, T.jsx)(`p`, {
                      className: `mt-2 flex-1 text-[14.5px] leading-relaxed text-navy/70`,
                      children: e.description,
                    }),
                    (0, T.jsxs)(`span`, {
                      className: `mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brass-deep`,
                      children: [
                        `Learn more`,
                        (0, T.jsx)(ne, {
                          className: `h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1`,
                          "aria-hidden": `true`,
                        }),
                      ],
                    }),
                  ],
                }),
              },
              e.title,
            );
          }),
        }),
      ],
    }),
  });
}
var Jl = [
  {
    title: `Local to Baldwin County`,
    body: `The roads, the courts and the communities here are not a map to him.`,
  },
  {
    title: `Personal attention`,
    body: `Your case is handled by James Burns, not passed down a hallway.`,
  },
  {
    title: `Clear communication`,
    body: `Plain answers about where things stand and what happens next.`,
  },
  {
    title: `Aggressive defense`,
    body: `Prepared from the first court date, not the last.`,
  },
];
function Yl() {
  return (0, T.jsx)(`section`, {
    id: `about`,
    className: `border-y border-border/70 bg-sand-deep/45 py-20 md:py-28`,
    children: (0, T.jsxs)(`div`, {
      className: `mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[0.82fr_1fr] lg:gap-16`,
      children: [
        (0, T.jsx)($, {
          className: `order-2 lg:order-1`,
          children: (0, T.jsxs)(`div`, {
            className: `relative mx-auto w-full max-w-sm`,
            children: [
              (0, T.jsx)(`div`, {
                className: `absolute -inset-3 rounded-[1.7rem] border border-brass/45`,
                "aria-hidden": `true`,
              }),
              (0, T.jsxs)(`div`, {
                className: `relative flex aspect-[4/5] flex-col items-center justify-center rounded-[1.35rem] bg-navy px-6 text-center`,
                children: [
                  (0, T.jsx)(`span`, {
                    className: `font-heading text-[4.5rem] leading-none text-brass`,
                    children: `JB`,
                  }),
                  (0, T.jsx)(`span`, {
                    className: `mt-5 text-[10px] uppercase tracking-[0.3em] text-sand/65`,
                    children: `Portrait of James Burns`,
                  }),
                  (0, T.jsx)(`span`, {
                    className: `mt-2 text-[11px] text-sand/40`,
                    children: `Photo coming soon`,
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, T.jsxs)($, {
          delay: 0.08,
          className: `order-1 lg:order-2`,
          children: [
            (0, T.jsx)(Kl, {
              eyebrow: `Why Choose James Burns`,
              title: `A Baldwin County attorney who knows the people here`,
              intro: `James Burns represents the families along the Eastern Shore, the workers and business owners down Highway 59, and the visitors who come for the beach and leave with a court date. He takes on a limited number of cases so every client gets his attention, a clear explanation of what happens next, and a defense prepared from day one.`,
            }),
            (0, T.jsx)(`ul`, {
              className: `mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2`,
              children: Jl.map((e) =>
                (0, T.jsxs)(
                  `li`,
                  {
                    className: `flex gap-3`,
                    children: [
                      (0, T.jsx)(`span`, {
                        className: `mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brass/20 text-brass-deep`,
                        children: (0, T.jsx)(re, {
                          className: `h-3.5 w-3.5`,
                          strokeWidth: 2.4,
                          "aria-hidden": `true`,
                        }),
                      }),
                      (0, T.jsxs)(`div`, {
                        children: [
                          (0, T.jsx)(`p`, {
                            className: `text-[13.5px] font-semibold text-navy`,
                            children: e.title,
                          }),
                          (0, T.jsx)(`p`, {
                            className: `mt-1 text-[13px] leading-relaxed text-navy/65`,
                            children: e.body,
                          }),
                        ],
                      }),
                    ],
                  },
                  e.title,
                ),
              ),
            }),
            (0, T.jsxs)(o, {
              to: `/about`,
              className: `mt-9 inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-brass-deep transition-colors hover:text-navy`,
              children: [
                `More about James Burns`,
                (0, T.jsx)(ne, {
                  className: `h-3.5 w-3.5`,
                  "aria-hidden": `true`,
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
var Xl = [
  `Divorce & separation`,
  `Custody & visitation`,
  `Child support`,
  `Property & asset division`,
];
function Zl() {
  return (0, T.jsx)(`section`, {
    id: `family-law`,
    className: `bg-background py-20 md:py-28`,
    children: (0, T.jsxs)(`div`, {
      className: `mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16`,
      children: [
        (0, T.jsx)($, {
          children: (0, T.jsxs)(`div`, {
            className: `relative`,
            children: [
              (0, T.jsx)(`div`, {
                className: `absolute -bottom-4 -left-4 h-24 w-24 rounded-bl-3xl border-b border-l border-brass/60`,
                "aria-hidden": `true`,
              }),
              (0, T.jsx)(E, {
                src: u,
                alt: `A parent and child walking along the Mobile Bay shoreline at sunset`,
                fittingType: `fill`,
                loading: `lazy`,
                className: `relative h-[340px] w-full rounded-2xl shadow-[0_30px_70px_-45px_rgba(27,43,58,0.9)] md:h-[440px]`,
              }),
            ],
          }),
        }),
        (0, T.jsxs)($, {
          delay: 0.08,
          children: [
            (0, T.jsx)(Kl, {
              eyebrow: `Family Law`,
              title: `Divorce and family law, handled with discretion`,
              intro: `Divorce is rarely just a legal filing. It is a house, a schedule with your children, a business, retirement accounts and years of shared history.`,
            }),
            (0, T.jsx)(`p`, {
              className: `mt-5 text-[16px] leading-relaxed text-navy/70`,
              children: `James Burns represents clients through divorce and family law matters in Fairhope and Daphne, and serves families in Gulf Shores and Orange Beach who are separating or resolving custody, support and property issues.`,
            }),
            (0, T.jsx)(`p`, {
              className: `mt-6 border-l-2 border-brass pl-4 font-heading text-[1.35rem] leading-snug text-navy`,
              children: `Careful, discreet representation for complex and high-value divorces in Fairhope.`,
            }),
            (0, T.jsx)(`ul`, {
              className: `mt-7 grid gap-2 sm:grid-cols-2`,
              children: Xl.map((e) =>
                (0, T.jsxs)(
                  `li`,
                  {
                    className: `flex items-center gap-2 text-[13.5px] text-navy/75`,
                    children: [
                      (0, T.jsx)(`span`, {
                        className: `h-1 w-1 rounded-full bg-brass`,
                        "aria-hidden": `true`,
                      }),
                      e,
                    ],
                  },
                  e,
                ),
              ),
            }),
            (0, T.jsxs)(o, {
              to: `/divorce`,
              className: `mt-9 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-navy px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-sand transition-colors duration-300 hover:bg-brass hover:text-navy`,
              children: [
                `Divorce Help`,
                (0, T.jsx)(ne, { className: `h-4 w-4`, "aria-hidden": `true` }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
var Ql = [
  `DUI charges`,
  `Simple marijuana possession`,
  `Drug charges & trafficking`,
  `Battery charges`,
  `Domestic violence`,
  `Preliminary hearings`,
];
function $l() {
  return (0, T.jsxs)(`section`, {
    id: `criminal-defense`,
    className: `relative overflow-hidden bg-navy py-20 md:py-28`,
    children: [
      (0, T.jsx)(`div`, {
        className: `pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-teal/10 blur-3xl`,
        "aria-hidden": `true`,
      }),
      (0, T.jsxs)(`div`, {
        className: `relative mx-auto max-w-6xl px-5 md:px-8`,
        children: [
          (0, T.jsxs)(`div`, {
            className: `grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16`,
            children: [
              (0, T.jsxs)($, {
                children: [
                  (0, T.jsx)(Kl, {
                    tone: `dark`,
                    eyebrow: `Criminal Defense`,
                    title: `Criminal defense that starts the day you call`,
                    intro: `A charge is not a conviction, and the first decisions in a case often decide the rest.`,
                  }),
                  (0, T.jsx)(`p`, {
                    className: `mt-5 text-[16px] leading-relaxed text-sand/70`,
                    children: `James Burns defends clients throughout Baldwin County against DUI charges, simple marijuana possession, drug charges and trafficking allegations, battery charges, domestic violence accusations and the preliminary hearings that follow an arrest.`,
                  }),
                  (0, T.jsx)(`ul`, {
                    className: `mt-7 flex flex-wrap gap-2`,
                    children: Ql.map((e) =>
                      (0, T.jsx)(
                        `li`,
                        {
                          className: `rounded-full border border-sand/20 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.12em] text-sand/75`,
                          children: e,
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
              (0, T.jsx)($, {
                delay: 0.08,
                children: (0, T.jsx)(E, {
                  src: S,
                  alt: `A warm Southern courtroom with an oak bench, law books and a brass desk lamp`,
                  fittingType: `fill`,
                  loading: `lazy`,
                  className: `h-[320px] w-full rounded-2xl border border-sand/10 md:h-[420px]`,
                }),
              }),
            ],
          }),
          (0, T.jsx)($, {
            delay: 0.1,
            children: (0, T.jsxs)(`div`, {
              className: `mt-14 grid gap-8 rounded-2xl border border-brass/30 bg-sand p-7 md:grid-cols-[1.4fr_1fr] md:items-center md:p-10`,
              children: [
                (0, T.jsxs)(`div`, {
                  children: [
                    (0, T.jsxs)(`div`, {
                      className: `flex items-center gap-3`,
                      children: [
                        (0, T.jsx)(`span`, {
                          className: `flex h-9 w-9 items-center justify-center rounded-full bg-brass/20 text-brass-deep`,
                          children: (0, T.jsx)(m, {
                            className: `h-4 w-4`,
                            strokeWidth: 1.8,
                            "aria-hidden": `true`,
                          }),
                        }),
                        (0, T.jsx)(`p`, {
                          className: `text-[10px] font-semibold uppercase tracking-[0.24em] text-brass-deep`,
                          children: `Preliminary Hearings`,
                        }),
                      ],
                    }),
                    (0, T.jsx)(`h3`, {
                      className: `mt-4 font-heading text-[1.8rem] leading-tight text-navy md:text-[2.1rem]`,
                      children: `The first court date matters more than most people realize.`,
                    }),
                    (0, T.jsx)(`p`, {
                      className: `mt-3 text-[15px] leading-relaxed text-navy/70`,
                      children: `A preliminary hearing is often the first real look at the State's case. It is where probable cause is tested, where weaknesses surface, and where a defense can set the tone for everything that follows. If you have a first appearance scheduled, do not wait until the week before.`,
                    }),
                  ],
                }),
                (0, T.jsx)(`div`, {
                  className: `md:justify-self-end`,
                  children: (0, T.jsxs)(o, {
                    to: `/preliminary-hearings`,
                    className: `inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-navy px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-sand transition-colors duration-300 hover:bg-brass hover:text-navy md:w-auto`,
                    children: [
                      `Ask About Your First Court Date`,
                      (0, T.jsx)(ne, {
                        className: `h-4 w-4`,
                        "aria-hidden": `true`,
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
var eu = [
  `Interstate 65`,
  `Loxley`,
  `Robertsdale`,
  `Summerdale`,
  `Foley`,
  `The Beaches`,
];
function tu() {
  return (0, T.jsx)(`section`, {
    className: `border-y border-border/70 bg-sand-deep/50 py-20 md:py-28`,
    children: (0, T.jsxs)(`div`, {
      className: `mx-auto max-w-6xl px-5 md:px-8`,
      children: [
        (0, T.jsx)($, {
          children: (0, T.jsxs)(`div`, {
            className: `grid gap-8 lg:grid-cols-[0.95fr_1fr] lg:gap-16`,
            children: [
              (0, T.jsxs)(`div`, {
                children: [
                  (0, T.jsx)(`p`, {
                    className: `text-[11px] font-semibold uppercase tracking-[0.28em] text-brass-deep`,
                    children: `Highway 59`,
                  }),
                  (0, T.jsx)(`h2`, {
                    className: `mt-3 font-heading text-[2.05rem] leading-[1.06] text-navy text-balance md:text-[2.9rem]`,
                    children: `Stopped on Highway 59 on the Way to the Beach?`,
                  }),
                ],
              }),
              (0, T.jsxs)(`div`, {
                className: `space-y-4 text-[15.5px] leading-relaxed text-navy/75 lg:pt-2`,
                children: [
                  (0, T.jsx)(`p`, {
                    children: `Every summer, from April through September, thousands of visitors from Texas, Louisiana, Mississippi, Alabama and beyond drive down Highway 59 through Summerdale, Loxley, Robertsdale and Foley on their way to Gulf Shores, Orange Beach, the Flora-Bama and The Hangout.`,
                  }),
                  (0, T.jsx)(`p`, {
                    children: `A routine speeding stop in one of those towns can turn into a DUI, a marijuana charge or a drug possession charge before the trip is over. James Burns helps visitors and locals protect their rights from the first court date — including people who live out of state and cannot easily come back to Baldwin County.`,
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, T.jsx)($, {
          delay: 0.06,
          children: (0, T.jsx)(`figure`, {
            className: `mt-12 overflow-hidden rounded-2xl border border-navy/10`,
            children: (0, T.jsx)(E, {
              src: te,
              alt: `A patrol car with its lights on at dusk along a coastal Alabama highway lined with palm and pine trees`,
              fittingType: `fill`,
              loading: `lazy`,
              className: `h-[220px] w-full md:h-[340px]`,
            }),
          }),
        }),
        (0, T.jsx)($, {
          delay: 0.08,
          children: (0, T.jsxs)(`div`, {
            className: `mt-10 rounded-2xl border border-border bg-card p-6 md:p-8`,
            children: [
              (0, T.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [
                  (0, T.jsx)(`span`, {
                    className: `rounded-full bg-brass px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-navy`,
                    children: `Hwy 59`,
                  }),
                  (0, T.jsx)(`p`, {
                    className: `text-[10px] uppercase tracking-[0.2em] text-navy/55`,
                    children: `The route down to the water`,
                  }),
                ],
              }),
              (0, T.jsxs)(`div`, {
                className: `relative mt-8 hidden md:block`,
                children: [
                  (0, T.jsx)(`div`, {
                    className: `absolute left-[7%] right-[7%] top-[6px] h-px bg-brass/50`,
                    "aria-hidden": `true`,
                  }),
                  (0, T.jsx)(`ol`, {
                    className: `relative grid grid-cols-6 gap-2`,
                    children: eu.map((e, t) =>
                      (0, T.jsxs)(
                        `li`,
                        {
                          className: `flex flex-col items-center text-center`,
                          children: [
                            (0, T.jsx)(`span`, {
                              className: `h-3 w-3 rounded-full border-2 border-brass ${t === 0 || t === eu.length - 1 ? `bg-brass` : `bg-card`}`,
                              "aria-hidden": `true`,
                            }),
                            (0, T.jsx)(`span`, {
                              className: `mt-3 max-w-[8rem] text-[9.5px] font-semibold uppercase tracking-[0.1em] text-navy/70`,
                              children: e,
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
              (0, T.jsx)(`ol`, {
                className: `relative mt-6 space-y-3 border-l border-brass/40 pl-5 md:hidden`,
                children: eu.map((e, t) =>
                  (0, T.jsxs)(
                    `li`,
                    {
                      className: `relative text-[11px] font-semibold uppercase tracking-[0.12em] text-navy/70`,
                      children: [
                        (0, T.jsx)(`span`, {
                          className: `absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full border-2 border-brass ${t === 0 || t === eu.length - 1 ? `bg-brass` : `bg-card`}`,
                          "aria-hidden": `true`,
                        }),
                        e,
                      ],
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
        }),
        (0, T.jsx)($, {
          delay: 0.1,
          children: (0, T.jsxs)(`div`, {
            className: `mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between`,
            children: [
              (0, T.jsx)(`p`, {
                className: `max-w-xl text-[14px] leading-relaxed text-navy/60`,
                children: `Do not pay a ticket, explain the stop or assume the case will go away before you talk to an attorney.`,
              }),
              (0, T.jsxs)(`a`, {
                href: y.phoneHref,
                className: `inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-navy px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-sand transition-colors duration-300 hover:bg-brass hover:text-navy sm:w-auto`,
                children: [
                  (0, T.jsx)(_, {
                    className: `h-4 w-4`,
                    strokeWidth: 1.8,
                    "aria-hidden": `true`,
                  }),
                  `Charged While Visiting? Call Now`,
                ],
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
function nu({
  photos: e,
  city: t,
  aspect: n = `aspect-[4/3]`,
  className: r = ``,
}) {
  let [i, a] = (0, C.useState)(0),
    o = (0, C.useRef)(null),
    s = e.length,
    c = (e) => a((e + s) % s);
  return (0, T.jsxs)(`div`, {
    className: `group relative overflow-hidden bg-navy ${r}`,
    onTouchStart: (e) => {
      o.current = e.touches[0].clientX;
    },
    onTouchEnd: (e) => {
      if (o.current === null) return;
      let t = e.changedTouches[0].clientX - o.current;
      (Math.abs(t) > 40 && c(i + (t < 0 ? 1 : -1)), (o.current = null));
    },
    role: `group`,
    "aria-roledescription": `carousel`,
    "aria-label": `${t}, Alabama photos`,
    children: [
      (0, T.jsx)(`div`, {
        className: `flex transition-transform duration-500 ease-out`,
        style: { transform: `translateX(-${i * 100}%)` },
        children: e.map((e, r) =>
          (0, T.jsx)(
            `div`,
            {
              className: `relative w-full shrink-0 overflow-hidden ${n}`,
              children: (0, T.jsx)(E, {
                src: e,
                alt: `${t}, Alabama — photo ${r + 1} of ${s}`,
                fittingType: `fill`,
                loading: r === 0 ? `eager` : `lazy`,
                className: `absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105`,
              }),
            },
            e,
          ),
        ),
      }),
      (0, T.jsx)(`button`, {
        type: `button`,
        onClick: () => c(i - 1),
        "aria-label": `Previous photo of ${t}`,
        className: `absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-sand/90 text-navy opacity-100 shadow-sm transition hover:bg-sand focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100`,
        children: (0, T.jsx)(ie, {
          className: `h-4 w-4`,
          "aria-hidden": `true`,
        }),
      }),
      (0, T.jsx)(`button`, {
        type: `button`,
        onClick: () => c(i + 1),
        "aria-label": `Next photo of ${t}`,
        className: `absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-sand/90 text-navy opacity-100 shadow-sm transition hover:bg-sand focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100`,
        children: (0, T.jsx)(ae, {
          className: `h-4 w-4`,
          "aria-hidden": `true`,
        }),
      }),
      (0, T.jsx)(`div`, {
        className: `absolute inset-x-0 bottom-3 flex justify-center gap-1.5`,
        children: e.map((e, n) =>
          (0, T.jsx)(
            `button`,
            {
              type: `button`,
              onClick: () => a(n),
              "aria-label": `Go to photo ${n + 1} of ${s} for ${t}`,
              "aria-current": n === i,
              className: `h-1.5 rounded-full transition-all duration-300 ${n === i ? `w-5 bg-sand` : `w-1.5 bg-sand/55 hover:bg-sand/80`}`,
            },
            e,
          ),
        ),
      }),
    ],
  });
}
function ru({ city: e }) {
  return e.featured
    ? (0, T.jsxs)(`article`, {
        className: `grid overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_60px_-48px_rgba(27,43,58,0.9)] md:grid-cols-5`,
        children: [
          (0, T.jsx)(`div`, {
            className: `md:col-span-3`,
            children: (0, T.jsx)(nu, {
              photos: e.photos,
              city: e.name,
              aspect: `aspect-[4/3] md:aspect-[16/10]`,
              className: `h-full`,
            }),
          }),
          (0, T.jsxs)(`div`, {
            className: `flex flex-col justify-center gap-3 p-6 md:col-span-2 md:p-9`,
            children: [
              (0, T.jsx)(`p`, {
                className: `text-[9.5px] font-semibold uppercase tracking-[0.24em] text-brass-deep`,
                children: `Featured`,
              }),
              (0, T.jsx)(`h3`, {
                className: `font-heading text-[2rem] leading-none text-navy md:text-[2.4rem]`,
                children: e.name,
              }),
              (0, T.jsx)(`p`, {
                className: `text-[14px] leading-relaxed text-navy/70`,
                children: e.focus,
              }),
              (0, T.jsxs)(`p`, {
                className: `text-[12px] leading-relaxed text-navy/45`,
                children: [
                  e.photos.length,
                  ` photos · Baldwin County, Alabama`,
                ],
              }),
            ],
          }),
        ],
      })
    : (0, T.jsxs)(`article`, {
        className: `overflow-hidden rounded-2xl border border-border bg-card shadow-[0_20px_50px_-46px_rgba(27,43,58,0.9)]`,
        children: [
          (0, T.jsx)(nu, { photos: e.photos, city: e.name }),
          (0, T.jsxs)(`div`, {
            className: `p-5 md:p-6`,
            children: [
              (0, T.jsx)(`h3`, {
                className: `font-heading text-[1.6rem] leading-none text-navy`,
                children: e.name,
              }),
              (0, T.jsx)(`p`, {
                className: `mt-2 text-[13.5px] leading-relaxed text-navy/70`,
                children: e.focus,
              }),
            ],
          }),
        ],
      });
}
function iu() {
  let [e, ...t] = x;
  return (0, T.jsx)(`section`, {
    id: `areas-we-serve`,
    className: `bg-background py-20 md:py-28`,
    children: (0, T.jsxs)(`div`, {
      className: `mx-auto max-w-6xl px-5 md:px-8`,
      children: [
        (0, T.jsx)($, {
          children: (0, T.jsx)(Kl, {
            align: `center`,
            eyebrow: `Areas We Serve`,
            title: `Baldwin County, from the Eastern Shore to the beaches`,
            intro: `Fairhope, Daphne, Gulf Shores, Orange Beach, Foley and the towns along Highway 59 — the same direct representation, wherever you are.`,
          }),
        }),
        (0, T.jsxs)(`div`, {
          className: `mt-12 space-y-6`,
          children: [
            (0, T.jsx)($, { children: (0, T.jsx)(ru, { city: e }) }),
            (0, T.jsx)(`div`, {
              className: `grid gap-6 md:grid-cols-2`,
              children: t.map((e, t) =>
                (0, T.jsx)(
                  $,
                  { delay: t * 0.04, children: (0, T.jsx)(ru, { city: e }) },
                  e.name,
                ),
              ),
            }),
          ],
        }),
        (0, T.jsx)(`p`, {
          className: `mt-10 text-center text-[11px] uppercase tracking-[0.2em] text-navy/55`,
          children: `Also serving Alberta, Alabama and all of Baldwin County.`,
        }),
      ],
    }),
  });
}
var au = [
  `md:col-span-2`,
  `md:col-span-2`,
  `md:col-span-2`,
  `md:col-span-3`,
  `md:col-span-3`,
];
function ou() {
  return (0, T.jsxs)(`section`, {
    className: `relative overflow-hidden bg-navy py-20 md:py-28`,
    children: [
      (0, T.jsx)(`div`, {
        className: `pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent`,
        "aria-hidden": `true`,
      }),
      (0, T.jsx)(`div`, {
        className: `pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-teal/10 blur-3xl`,
        "aria-hidden": `true`,
      }),
      (0, T.jsxs)(`div`, {
        className: `relative mx-auto max-w-6xl px-5 md:px-8`,
        children: [
          (0, T.jsx)($, {
            children: (0, T.jsxs)(`div`, {
              className: `max-w-2xl`,
              children: [
                (0, T.jsx)(`p`, {
                  className: `text-[11px] font-semibold uppercase tracking-[0.28em] text-brass`,
                  children: `Baldwin County`,
                }),
                (0, T.jsx)(`h2`, {
                  className: `mt-3 font-heading text-[2.05rem] leading-[1.06] text-sand text-balance md:text-[2.9rem]`,
                  children: `The place he lives and works, in its own light`,
                }),
                (0, T.jsx)(`p`, {
                  className: `mt-4 text-[16px] leading-relaxed text-sand/70`,
                  children: `Longleaf pine, cornfields and Gulf sunsets. These are the places clients call home — and the reason a local attorney matters.`,
                }),
              ],
            }),
          }),
          (0, T.jsx)(`div`, {
            className: `mt-12 grid gap-5 md:grid-cols-6`,
            children: f.map((e, t) =>
              (0, T.jsx)(
                $,
                {
                  delay: t * 0.04,
                  className: au[t] ?? `md:col-span-2`,
                  children: (0, T.jsxs)(`figure`, {
                    className: `group relative overflow-hidden rounded-2xl border border-sand/10`,
                    children: [
                      (0, T.jsx)(E, {
                        src: e.image,
                        alt: e.alt,
                        fittingType: `fill`,
                        loading: `lazy`,
                        className: `h-[240px] w-full transition-transform duration-[1200ms] ease-out group-hover:scale-105 md:h-[280px]`,
                      }),
                      (0, T.jsx)(`div`, {
                        className: `absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent`,
                      }),
                      (0, T.jsxs)(`figcaption`, {
                        className: `absolute inset-x-0 bottom-0 p-5`,
                        children: [
                          (0, T.jsx)(`p`, {
                            className: `font-heading text-[1.4rem] leading-none text-sand`,
                            children: e.name,
                          }),
                          (0, T.jsx)(`p`, {
                            className: `mt-1.5 text-[12.5px] leading-relaxed text-sand/70`,
                            children: e.caption,
                          }),
                        ],
                      }),
                    ],
                  }),
                },
                e.name,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
var su = {
    name: ``,
    phone: ``,
    email: ``,
    city: ``,
    matter_type: ``,
    message: ``,
  },
  cu = `w-full rounded-lg border border-input bg-sand/40 px-3.5 py-2.5 text-[14px] text-navy placeholder:text-navy/35 transition focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/25`;
function lu() {
  let [e, t] = (0, C.useState)(su),
    [n, r] = (0, C.useState)(`idle`),
    [i, a] = (0, C.useState)(``),
    o = (e) => (n) => t((t) => ({ ...t, [e]: n.target.value }));
  async function s(n) {
    if (
      (n.preventDefault(),
      !e.name.trim() || !e.phone.trim() || !e.email.trim() || !e.message.trim())
    )
      a(`Please add your name, phone, email and a short message.`);
    else {
      (a(``), r(`sending`));
      try {
        (await c.entities.Inquiry.create({ ...e }), t(su), r(`sent`));
      } catch {
        (r(`idle`),
          a(`Your request could not be sent. Please call the office instead.`));
      }
    }
  }
  return (0, T.jsx)(`section`, {
    id: `contact`,
    className: `border-t border-border/70 bg-sand-deep/45 py-20 md:py-28`,
    children: (0, T.jsxs)(`div`, {
      className: `mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[0.9fr_1fr] lg:gap-16`,
      children: [
        (0, T.jsxs)(`div`, {
          children: [
            (0, T.jsx)(Kl, {
              eyebrow: `Contact`,
              title: `Request a free consultation`,
              intro: `Tell us what happened and where you are. We will call you back and explain your options — no pressure and no obligation.`,
            }),
            (0, T.jsxs)(`ul`, {
              className: `mt-9 space-y-5`,
              children: [
                (0, T.jsxs)(`li`, {
                  className: `flex items-start gap-3`,
                  children: [
                    (0, T.jsx)(`span`, {
                      className: `mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card text-brass-deep shadow-sm`,
                      children: (0, T.jsx)(_, {
                        className: `h-4 w-4`,
                        "aria-hidden": `true`,
                      }),
                    }),
                    (0, T.jsxs)(`div`, {
                      children: [
                        (0, T.jsx)(`p`, {
                          className: `text-[10px] uppercase tracking-[0.2em] text-navy/50`,
                          children: `Phone`,
                        }),
                        (0, T.jsx)(`a`, {
                          href: y.phoneHref,
                          className: `mt-1 block text-[16px] font-medium text-navy transition-colors hover:text-brass-deep`,
                          children: y.phone,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, T.jsxs)(`li`, {
                  className: `flex items-start gap-3`,
                  children: [
                    (0, T.jsx)(`span`, {
                      className: `mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card text-brass-deep shadow-sm`,
                      children: (0, T.jsx)(oe, {
                        className: `h-4 w-4`,
                        "aria-hidden": `true`,
                      }),
                    }),
                    (0, T.jsxs)(`div`, {
                      children: [
                        (0, T.jsx)(`p`, {
                          className: `text-[10px] uppercase tracking-[0.2em] text-navy/50`,
                          children: `Email`,
                        }),
                        (0, T.jsx)(`a`, {
                          href: `mailto:${y.email}`,
                          className: `mt-1 block text-[16px] font-medium text-navy transition-colors hover:text-brass-deep`,
                          children: y.email,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, T.jsxs)(`li`, {
                  className: `flex items-start gap-3`,
                  children: [
                    (0, T.jsx)(`span`, {
                      className: `mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card text-brass-deep shadow-sm`,
                      children: (0, T.jsx)(se, {
                        className: `h-4 w-4`,
                        "aria-hidden": `true`,
                      }),
                    }),
                    (0, T.jsxs)(`div`, {
                      children: [
                        (0, T.jsx)(`p`, {
                          className: `text-[10px] uppercase tracking-[0.2em] text-navy/50`,
                          children: `Office`,
                        }),
                        (0, T.jsx)(`address`, {
                          className: `mt-1 text-[16px] font-medium not-italic leading-relaxed text-navy`,
                          children: y.addressLines.map((e) =>
                            (0, T.jsx)(
                              `span`,
                              { className: `block`, children: e },
                              e,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, T.jsxs)(`a`, {
              href: y.phoneHref,
              className: `mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-navy px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-sand transition-colors duration-300 hover:bg-brass hover:text-navy`,
              children: [
                (0, T.jsx)(_, { className: `h-4 w-4`, "aria-hidden": `true` }),
                `Call Now`,
              ],
            }),
          ],
        }),
        (0, T.jsx)(`div`, {
          className: `rounded-2xl border border-border bg-card p-6 shadow-[0_30px_70px_-56px_rgba(27,43,58,0.9)] md:p-8`,
          children:
            n === `sent`
              ? (0, T.jsxs)(`div`, {
                  role: `status`,
                  className: `flex h-full flex-col items-center justify-center py-10 text-center`,
                  children: [
                    (0, T.jsx)(`span`, {
                      className: `flex h-12 w-12 items-center justify-center rounded-full bg-brass/20 text-brass-deep`,
                      children: (0, T.jsx)(re, {
                        className: `h-6 w-6`,
                        strokeWidth: 2.2,
                        "aria-hidden": `true`,
                      }),
                    }),
                    (0, T.jsx)(`h3`, {
                      className: `mt-5 font-heading text-[1.9rem] leading-tight text-navy`,
                      children: `Thank you — your request has been received.`,
                    }),
                    (0, T.jsxs)(`p`, {
                      className: `mt-3 max-w-sm text-[14px] leading-relaxed text-navy/65`,
                      children: [
                        `We will call you back at the number you provided. If you need to speak with someone now, call `,
                        y.phone,
                        `.`,
                      ],
                    }),
                    (0, T.jsx)(`button`, {
                      type: `button`,
                      onClick: () => r(`idle`),
                      className: `mt-6 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-brass-deep underline-offset-4 hover:underline`,
                      children: `Send another message`,
                    }),
                  ],
                })
              : (0, T.jsxs)(`form`, {
                  onSubmit: s,
                  className: `space-y-4`,
                  noValidate: !0,
                  children: [
                    (0, T.jsxs)(`div`, {
                      className: `grid gap-4 sm:grid-cols-2`,
                      children: [
                        (0, T.jsxs)(`div`, {
                          children: [
                            (0, T.jsx)(`label`, {
                              htmlFor: `name`,
                              className: `mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-navy/55`,
                              children: `Name`,
                            }),
                            (0, T.jsx)(`input`, {
                              id: `name`,
                              name: `name`,
                              type: `text`,
                              value: e.name,
                              onChange: o(`name`),
                              placeholder: `Your full name`,
                              autoComplete: `name`,
                              className: cu,
                            }),
                          ],
                        }),
                        (0, T.jsxs)(`div`, {
                          children: [
                            (0, T.jsx)(`label`, {
                              htmlFor: `phone`,
                              className: `mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-navy/55`,
                              children: `Phone`,
                            }),
                            (0, T.jsx)(`input`, {
                              id: `phone`,
                              name: `phone`,
                              type: `tel`,
                              value: e.phone,
                              onChange: o(`phone`),
                              placeholder: `(251) 000-0000`,
                              autoComplete: `tel`,
                              className: cu,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, T.jsxs)(`div`, {
                      className: `grid gap-4 sm:grid-cols-2`,
                      children: [
                        (0, T.jsxs)(`div`, {
                          children: [
                            (0, T.jsx)(`label`, {
                              htmlFor: `email`,
                              className: `mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-navy/55`,
                              children: `Email`,
                            }),
                            (0, T.jsx)(`input`, {
                              id: `email`,
                              name: `email`,
                              type: `email`,
                              value: e.email,
                              onChange: o(`email`),
                              placeholder: `you@example.com`,
                              autoComplete: `email`,
                              className: cu,
                            }),
                          ],
                        }),
                        (0, T.jsxs)(`div`, {
                          children: [
                            (0, T.jsx)(`label`, {
                              htmlFor: `city`,
                              className: `mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-navy/55`,
                              children: `City`,
                            }),
                            (0, T.jsxs)(`select`, {
                              id: `city`,
                              name: `city`,
                              value: e.city,
                              onChange: o(`city`),
                              className: cu,
                              children: [
                                (0, T.jsx)(`option`, {
                                  value: ``,
                                  children: `Select a city`,
                                }),
                                l.map((e) =>
                                  (0, T.jsx)(
                                    `option`,
                                    { value: e, children: e },
                                    e,
                                  ),
                                ),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, T.jsxs)(`div`, {
                      children: [
                        (0, T.jsx)(`label`, {
                          htmlFor: `matter_type`,
                          className: `mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-navy/55`,
                          children: `Type of Matter`,
                        }),
                        (0, T.jsxs)(`select`, {
                          id: `matter_type`,
                          name: `matter_type`,
                          value: e.matter_type,
                          onChange: o(`matter_type`),
                          className: cu,
                          children: [
                            (0, T.jsx)(`option`, {
                              value: ``,
                              children: `Select a matter`,
                            }),
                            d.map((e) =>
                              (0, T.jsx)(
                                `option`,
                                { value: e, children: e },
                                e,
                              ),
                            ),
                          ],
                        }),
                      ],
                    }),
                    (0, T.jsxs)(`div`, {
                      children: [
                        (0, T.jsx)(`label`, {
                          htmlFor: `message`,
                          className: `mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-navy/55`,
                          children: `Message`,
                        }),
                        (0, T.jsx)(`textarea`, {
                          id: `message`,
                          name: `message`,
                          rows: 4,
                          value: e.message,
                          onChange: o(`message`),
                          placeholder: `Briefly describe what happened and what you need help with.`,
                          className: `${cu} resize-y`,
                        }),
                      ],
                    }),
                    i &&
                      (0, T.jsx)(`p`, {
                        role: `alert`,
                        className: `text-[12.5px] text-destructive`,
                        children: i,
                      }),
                    (0, T.jsx)(`button`, {
                      type: `submit`,
                      disabled: n === `sending`,
                      className: `inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-brass px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy transition-colors duration-300 hover:bg-navy hover:text-sand disabled:cursor-not-allowed disabled:opacity-70`,
                      children:
                        n === `sending`
                          ? `Sending…`
                          : `Request a Free Consultation`,
                    }),
                    (0, T.jsx)(`p`, {
                      className: `text-[11px] leading-relaxed text-navy/45`,
                      children: `Contacting this firm does not create an attorney-client relationship.`,
                    }),
                  ],
                }),
        }),
      ],
    }),
  });
}
function uu() {
  return (0, T.jsxs)(`div`, {
    className: `min-h-screen bg-background`,
    children: [
      (0, T.jsx)(h, {}),
      (0, T.jsxs)(`main`, {
        children: [
          (0, T.jsx)(Te, {}),
          (0, T.jsx)(ql, {}),
          (0, T.jsx)(Yl, {}),
          (0, T.jsx)(Zl, {}),
          (0, T.jsx)($l, {}),
          (0, T.jsx)(tu, {}),
          (0, T.jsx)(iu, {}),
          (0, T.jsx)(ou, {}),
          (0, T.jsx)(lu, {}),
        ],
      }),
      (0, T.jsx)(v, {}),
      (0, T.jsx)(ee, {}),
    ],
  });
}
export { uu as component };
