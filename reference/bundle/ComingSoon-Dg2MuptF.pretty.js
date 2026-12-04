import { i as e, r as t } from "./index-ChQQ8FLQ.js";
import {
  g as n,
  i as r,
  m as i,
  n as a,
  o,
  t as s,
} from "./MobileCallBar-Dshuu7Xn.js";
var c = n(`ArrowLeft`, [
    [`path`, { d: `m12 19-7-7 7-7`, key: `1l729n` }],
    [`path`, { d: `M19 12H5`, key: `x3x0zl` }],
  ]),
  l = e();
function u({ title: e, description: n }) {
  return (0, l.jsxs)(`div`, {
    className: `min-h-screen bg-background`,
    children: [
      (0, l.jsx)(r, {}),
      (0, l.jsxs)(`main`, {
        className: `mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center md:py-32`,
        children: [
          (0, l.jsx)(`p`, {
            className: `text-[10.5px] font-semibold uppercase tracking-[0.3em] text-brass-deep`,
            children: `James Burns, Attorney at Law`,
          }),
          (0, l.jsx)(`h1`, {
            className: `mt-4 font-heading text-[2.4rem] leading-[1.05] text-navy text-balance md:text-[3.2rem]`,
            children: e,
          }),
          (0, l.jsx)(`p`, {
            className: `mt-5 max-w-xl text-[16px] leading-relaxed text-navy/70`,
            children: n,
          }),
          (0, l.jsx)(`p`, {
            className: `mt-6 text-[13px] text-navy/45`,
            children: `This page is being prepared. Call for a free consultation in the meantime.`,
          }),
          (0, l.jsxs)(`div`, {
            className: `mt-8 flex flex-col gap-3 sm:flex-row`,
            children: [
              (0, l.jsxs)(`a`, {
                href: o.phoneHref,
                className: `inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-brass px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:bg-navy hover:text-sand`,
                children: [
                  (0, l.jsx)(i, {
                    className: `h-4 w-4`,
                    "aria-hidden": `true`,
                  }),
                  o.phone,
                ],
              }),
              (0, l.jsxs)(t, {
                to: `/`,
                className: `inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-navy/20 px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-brass hover:text-brass-deep`,
                children: [
                  (0, l.jsx)(c, {
                    className: `h-4 w-4`,
                    "aria-hidden": `true`,
                  }),
                  `Back to Home`,
                ],
              }),
            ],
          }),
        ],
      }),
      (0, l.jsx)(a, {}),
      (0, l.jsx)(s, {}),
    ],
  });
}
export { u as t };
