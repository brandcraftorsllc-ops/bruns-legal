import { a as e, i as t, l as n, r } from "./index-ChQQ8FLQ.js";
var i = n(e(), 1),
  a = (e) => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
  o = (...e) =>
    e
      .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
      .join(` `)
      .trim(),
  s = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
  },
  c = (0, i.forwardRef)(
    (
      {
        color: e = `currentColor`,
        size: t = 24,
        strokeWidth: n = 2,
        absoluteStrokeWidth: r,
        className: a = ``,
        children: c,
        iconNode: l,
        ...u
      },
      d,
    ) =>
      (0, i.createElement)(
        `svg`,
        {
          ref: d,
          ...s,
          width: t,
          height: t,
          stroke: e,
          strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
          className: o(`lucide`, a),
          ...u,
        },
        [
          ...l.map(([e, t]) => (0, i.createElement)(e, t)),
          ...(Array.isArray(c) ? c : [c]),
        ],
      ),
  ),
  l = (e, t) => {
    let n = (0, i.forwardRef)(({ className: n, ...r }, s) =>
      (0, i.createElement)(c, {
        ref: s,
        iconNode: t,
        className: o(`lucide-${a(e)}`, n),
        ...r,
      }),
    );
    return ((n.displayName = `${e}`), n);
  },
  u = l(`Car`, [
    [
      `path`,
      {
        d: `M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2`,
        key: `5owen`,
      },
    ],
    [`circle`, { cx: `7`, cy: `17`, r: `2`, key: `u2ysq9` }],
    [`path`, { d: `M9 17h6`, key: `r8uit2` }],
    [`circle`, { cx: `17`, cy: `17`, r: `2`, key: `axvx0g` }],
  ]),
  d = l(`Gavel`, [
    [`path`, { d: `m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8`, key: `15492f` }],
    [`path`, { d: `m16 16 6-6`, key: `vzrcl6` }],
    [`path`, { d: `m8 8 6-6`, key: `18bi4p` }],
    [`path`, { d: `m9 7 8 8`, key: `5jnvq1` }],
    [`path`, { d: `m21 11-8-8`, key: `z4y7zo` }],
  ]),
  f = l(`Heart`, [
    [
      `path`,
      {
        d: `M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`,
        key: `c3ymky`,
      },
    ],
  ]),
  p = l(`Leaf`, [
    [
      `path`,
      {
        d: `M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z`,
        key: `nnexq3`,
      },
    ],
    [
      `path`,
      { d: `M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12`, key: `mt58a7` },
    ],
  ]),
  m = l(`Menu`, [
    [`line`, { x1: `4`, x2: `20`, y1: `12`, y2: `12`, key: `1e0a9i` }],
    [`line`, { x1: `4`, x2: `20`, y1: `6`, y2: `6`, key: `1owob3` }],
    [`line`, { x1: `4`, x2: `20`, y1: `18`, y2: `18`, key: `yk5zj1` }],
  ]),
  h = l(`Phone`, [
    [
      `path`,
      {
        d: `M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z`,
        key: `foiqr5`,
      },
    ],
  ]),
  g = l(`ShieldAlert`, [
    [
      `path`,
      {
        d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
        key: `oel41y`,
      },
    ],
    [`path`, { d: `M12 8v4`, key: `1got3b` }],
    [`path`, { d: `M12 16h.01`, key: `1drbdi` }],
  ]),
  _ = l(`Shield`, [
    [
      `path`,
      {
        d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
        key: `oel41y`,
      },
    ],
  ]),
  v = l(`Users`, [
    [`path`, { d: `M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`, key: `1yyitq` }],
    [`circle`, { cx: `9`, cy: `7`, r: `4`, key: `nufk8` }],
    [`path`, { d: `M22 21v-2a4 4 0 0 0-3-3.87`, key: `kshegd` }],
    [`path`, { d: `M16 3.13a4 4 0 0 1 0 7.75`, key: `1da9ce` }],
  ]),
  y = l(`X`, [
    [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
    [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
  ]),
  b = {
    phone: `(251) 000-0000`,
    phoneHref: `tel:+12510000000`,
    email: `email@example.com`,
    addressLines: [`Office address`, `Baldwin County, AL`],
  },
  x = [
    { label: `Home`, to: `/` },
    { label: `About James Burns`, to: `/about` },
    { label: `Family Law`, to: `/family-law` },
    { label: `Divorce`, to: `/divorce` },
    { label: `Criminal Defense`, to: `/criminal-defense` },
    { label: `DUI Defense`, to: `/dui-defense` },
    { label: `Drug Charges`, to: `/drug-charges` },
    { label: `Battery & Domestic Violence`, to: `/battery-domestic-violence` },
    { label: `Preliminary Hearings`, to: `/preliminary-hearings` },
    { label: `Areas We Serve`, href: `#areas-we-serve` },
    { label: `Contact`, href: `#contact` },
  ],
  S = [
    {
      title: `Divorce`,
      description: `Uncontested and contested divorces, with clear guidance on property, support and the decisions that follow.`,
      icon: f,
      to: `/divorce`,
    },
    {
      title: `Family Law Matters`,
      description: `Custody, visitation, child support, modifications and the day-to-day legal questions families face.`,
      icon: v,
      to: `/family-law`,
    },
    {
      title: `DUI Defense`,
      description: `DUI charges, license issues and the traffic stops that lead to them, reviewed line by line.`,
      icon: u,
      to: `/dui-defense`,
    },
    {
      title: `Drug Charges`,
      description: `Marijuana possession, drug charges and trafficking allegations, defended from the first appearance.`,
      icon: p,
      to: `/drug-charges`,
    },
    {
      title: `Battery`,
      description: `Battery and assault charges, including cases that begin with a single phone call.`,
      icon: _,
      to: `/battery-domestic-violence`,
    },
    {
      title: `Domestic Violence`,
      description: `Domestic violence accusations, protective orders and the consequences that come with them.`,
      icon: g,
      to: `/battery-domestic-violence`,
    },
    {
      title: `Preliminary Hearings`,
      description: `The first court date in a criminal case, and often the most important one.`,
      icon: d,
      to: `/preliminary-hearings`,
      featured: !0,
    },
  ],
  C = [
    `Divorce`,
    `Family Law`,
    `DUI`,
    `Drug Charges`,
    `Battery or Domestic Violence`,
    `Preliminary Hearing`,
    `Other`,
  ],
  w = [
    `Fairhope`,
    `Daphne`,
    `Gulf Shores`,
    `Orange Beach`,
    `Foley`,
    `Summerdale`,
    `Robertsdale`,
    `Loxley`,
    `Other`,
  ],
  T = `https://media.base44.com/images/public/6b11f78e3519398b137a9f98/0f9bbcb20136051daedc034e3b0d1070_generated_image.png`,
  E = `https://media.base44.com/images/public/6b11f78e3519398b137a9f98/6e854f7f1b86bce4036f93fe948c34f2_generated_image.png`,
  D = `https://media.base44.com/images/public/6b11f78e3519398b137a9f98/40053e6deb1eb53cb8f877647690e107_generated_image.png`,
  O = `https://media.base44.com/images/public/6b11f78e3519398b137a9f98/723b8476fcc3d0afcc0fa940247e97af_generated_image.png`,
  k = [
    {
      name: `Fairhope Pier`,
      caption: `The pier at golden hour, when the bay turns to brass.`,
      image: `https://media.base44.com/images/public/6b11f78e3519398b137a9f98/93f7276a3f1bb358387b5ddbaecde923_generated_image.png`,
      alt: `The Fairhope Pier stretching into Mobile Bay at sunset`,
    },
    {
      name: `Mobile Bay`,
      caption: `Sailboats and slow water along the Eastern Shore.`,
      image: `https://media.base44.com/images/public/6b11f78e3519398b137a9f98/b99a8c990853ac53ebf9f5cd2e8f1277_generated_image.png`,
      alt: `Sailboats moored on Mobile Bay at golden hour`,
    },
    {
      name: `Flora-Bama`,
      caption: `A Gulf Coast institution right on the state line.`,
      image: `https://media.base44.com/images/public/6b11f78e3519398b137a9f98/9cb8497293dd738b2c1272d86d93006d_generated_image.png`,
      alt: `A weathered beachside roadhouse lounge glowing at sunset`,
    },
    {
      name: `The Hangout`,
      caption: `Gulf Shores sand, string lights and summer nights.`,
      image: `https://media.base44.com/images/public/6b11f78e3519398b137a9f98/917d98e80e2e12fa5918bc035c9c09f0_generated_image.png`,
      alt: `A beachfront restaurant courtyard with string lights in Gulf Shores`,
    },
    {
      name: `OWA`,
      caption: `Foley's lakeside boardwalk after dark.`,
      image: `https://media.base44.com/images/public/6b11f78e3519398b137a9f98/02155d6f1517feba191d233f6402a567_generated_image.png`,
      alt: `A lakeside boardwalk and lit Ferris wheel at dusk in Foley`,
    },
  ],
  A = t();
function j() {
  let [e, t] = (0, i.useState)(!1);
  return (0, A.jsxs)(`header`, {
    className: `relative z-40 border-b border-border/80 bg-sand`,
    children: [
      (0, A.jsx)(`div`, {
        className: `h-[3px] w-full bg-brass`,
        "aria-hidden": `true`,
      }),
      (0, A.jsxs)(`div`, {
        className: `mx-auto flex w-full max-w-[1500px] items-center justify-between gap-3 px-5 py-4 md:px-6`,
        children: [
          (0, A.jsxs)(r, {
            to: `/`,
            suppressHydrationWarning: !0,
            className: `flex shrink-0 flex-col leading-none`,
            "aria-label": `James Burns, Attorney at Law — home`,
            children: [
              (0, A.jsx)(`span`, {
                className: `font-heading text-[23px] leading-none tracking-[0.01em] text-navy`,
                children: `James Burns`,
              }),
              (0, A.jsx)(`span`, {
                className: `mt-1.5 text-[8.5px] uppercase tracking-[0.32em] text-brass-deep`,
                children: `Attorney at Law`,
              }),
            ],
          }),
          (0, A.jsx)(`nav`, {
            "aria-label": `Primary`,
            className: `hidden min-w-0 items-center gap-x-2 xl:flex 2xl:gap-x-3.5`,
            children: x.map((e) =>
              e.to
                ? (0, A.jsx)(
                    r,
                    {
                      to: e.to,
                      suppressHydrationWarning: !0,
                      className: `whitespace-nowrap text-[8.5px] uppercase tracking-[0.05em] text-navy/70 transition-colors duration-200 hover:text-brass-deep`,
                      children: e.label,
                    },
                    e.label,
                  )
                : (0, A.jsx)(
                    `a`,
                    {
                      href: e.href,
                      className: `whitespace-nowrap text-[8.5px] uppercase tracking-[0.05em] text-navy/70 transition-colors duration-200 hover:text-brass-deep`,
                      children: e.label,
                    },
                    e.label,
                  ),
            ),
          }),
          (0, A.jsxs)(`a`, {
            href: b.phoneHref,
            className: `hidden shrink-0 items-center gap-1.5 rounded-full bg-navy px-3 py-2 text-[8.5px] font-semibold uppercase tracking-[0.1em] text-sand transition-colors duration-300 hover:bg-brass hover:text-navy xl:inline-flex`,
            children: [
              (0, A.jsx)(h, {
                className: `h-3.5 w-3.5`,
                strokeWidth: 1.8,
                "aria-hidden": `true`,
              }),
              `Free Consultation`,
            ],
          }),
          (0, A.jsx)(`button`, {
            type: `button`,
            onClick: () => t((e) => !e),
            "aria-label": e ? `Close menu` : `Open menu`,
            "aria-expanded": e,
            className: `inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-navy transition-colors hover:border-brass hover:text-brass-deep xl:hidden`,
            children: e
              ? (0, A.jsx)(y, { className: `h-5 w-5` })
              : (0, A.jsx)(m, { className: `h-5 w-5` }),
          }),
        ],
      }),
      e &&
        (0, A.jsxs)(`div`, {
          className: `border-t border-border bg-sand px-5 pb-6 pt-4 xl:hidden`,
          children: [
            (0, A.jsx)(`nav`, {
              "aria-label": `Mobile`,
              className: `grid gap-1`,
              children: x.map((e) =>
                e.to
                  ? (0, A.jsx)(
                      r,
                      {
                        to: e.to,
                        suppressHydrationWarning: !0,
                        onClick: () => t(!1),
                        className: `rounded-lg px-2 py-2.5 text-[12px] uppercase tracking-[0.14em] text-navy/80 transition-colors hover:bg-sand-deep hover:text-navy`,
                        children: e.label,
                      },
                      e.label,
                    )
                  : (0, A.jsx)(
                      `a`,
                      {
                        href: e.href,
                        onClick: () => t(!1),
                        className: `rounded-lg px-2 py-2.5 text-[12px] uppercase tracking-[0.14em] text-navy/80 transition-colors hover:bg-sand-deep hover:text-navy`,
                        children: e.label,
                      },
                      e.label,
                    ),
              ),
            }),
            (0, A.jsxs)(`a`, {
              href: b.phoneHref,
              className: `mt-4 flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-sand`,
              children: [
                (0, A.jsx)(h, { className: `h-4 w-4`, "aria-hidden": `true` }),
                `Free Consultation`,
              ],
            }),
          ],
        }),
    ],
  });
}
var M = [
    {
      name: `Fairhope`,
      focus: `Higher-value divorces and criminal defense`,
      featured: !0,
      photos: [
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/eee70ea6bc7c5c21ec4315096f88d03b_fairhope-1.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/bb11d11e814cabbc9619be4993d3ee12_fairhope-2.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/bfe29a043cec7a3cc6aabcad2943a08a_fairhope-3.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/6d5f28e2c36ccf0931938dfff6361bba_fairhope-4.jpeg`,
      ],
    },
    {
      name: `Daphne`,
      focus: `Family law, divorce, domestic violence and criminal defense`,
      photos: [
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/2ce1dbfd03043d33fcf081a515ccab2b_daphne-1.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/dff9024c47bbb62ea35b7bdf61f35b5b_daphne-2.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/1d342d15f05a22a319c001bd2145a884_daphne-3.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/0806e2f6db37ccfdab93b76b89234ef0_daphne-4.jpeg`,
      ],
    },
    {
      name: `Gulf Shores`,
      focus: `Divorce and criminal defense`,
      photos: [
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/1caa868f11fe7da30de74d4919b6e5e3_gulf-shores-1.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/b8cc8de7a9668f971851a21ba439d4ff_gulf-shores-2.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/c95b83a5f73d68d69895ac13f5d2214d_gulf-shores-3.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/98506b13d28c586ff97f1cadb3645839_gulf-shores-4.jpeg`,
      ],
    },
    {
      name: `Orange Beach`,
      focus: `Divorce and criminal defense`,
      photos: [
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/c3bd255574d79b98c5a85cea2aa7a193_orange-beach-1.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/242e77d274854838aff8aa26b77c9e08_orange-beach-2.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/812969a0d432c1766fc54d39d44b0bdb_orange-beach-3.jpeg`,
      ],
    },
    {
      name: `Foley`,
      focus: `DUI, drug charges, battery and criminal defense`,
      photos: [
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/ec0e35916ebf816b5171dd0668cdff87_foley-1.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/df9d75385e3c796f09a31e9b933490f2_foley-2.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/1e10240001944077926ecb587f1ae64b_foley-3.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/4d460b87d0d9407d19e8f7ac00e596ea_foley-4.jpeg`,
      ],
    },
    {
      name: `Summerdale`,
      focus: `DUI and drug charges`,
      photos: [
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/7555d5a8b9bde62a798c2c18c525b44a_summerdale-1.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/9ed1c3c42942c12543c04a504607d883_summerdale-2.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/6d91aa95c8a73caa58015729558c6fa8_summerdale-3.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/315abe33a9f3555692c8fc312f7024ad_summerdale-4.jpeg`,
      ],
    },
    {
      name: `Robertsdale`,
      focus: `DUI and drug charges`,
      photos: [
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/4c6ac8cc214241cbab317744becde2d7_robertsdale-1.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/d69076fecbf203f32244e1739ac8411d_robertsdale-2.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/123f693519b77be6362319c257e6bfae_robertsdale-3.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/823a4f411d89ed0de090c16b7ac536f5_robertsdale-4.jpeg`,
      ],
    },
    {
      name: `Loxley`,
      focus: `DUI and drug charges`,
      photos: [
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/95625bd19b2b44e0a2b620b042cb34e1_loxley-1.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/3c6cbb93302fe87b2078ea30cd2eb7b9_loxley-2.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/574869eb87267d6510bba6d7b63ccd63_loxley-3.jpeg`,
        `https://base44.app/api/apps/6b11f78e3519398b137a9f98/files/mp/public/6b11f78e3519398b137a9f98/3bfa3114dca393315d310c78b860e450_loxley-4.jpeg`,
      ],
    },
  ],
  N = [
    { label: `Home`, to: `/` },
    { label: `About James Burns`, to: `/about` },
    { label: `Areas We Serve`, href: `#areas-we-serve` },
    { label: `Contact`, href: `#contact` },
  ],
  P = [
    { label: `Family Law`, to: `/family-law` },
    { label: `Divorce`, to: `/divorce` },
    { label: `Criminal Defense`, to: `/criminal-defense` },
    { label: `DUI Defense`, to: `/dui-defense` },
    { label: `Drug Charges`, to: `/drug-charges` },
    { label: `Battery & Domestic Violence`, to: `/battery-domestic-violence` },
    { label: `Preliminary Hearings`, to: `/preliminary-hearings` },
  ];
function F() {
  return (0, A.jsx)(`footer`, {
    className: `bg-navy pb-20 pt-16 text-sand md:pb-12`,
    children: (0, A.jsxs)(`div`, {
      className: `mx-auto max-w-6xl px-5 md:px-8`,
      children: [
        (0, A.jsxs)(`div`, {
          className: `grid gap-10 md:grid-cols-2 lg:grid-cols-4`,
          children: [
            (0, A.jsxs)(`div`, {
              children: [
                (0, A.jsx)(`p`, {
                  className: `font-heading text-[28px] leading-none text-sand`,
                  children: `James Burns`,
                }),
                (0, A.jsx)(`p`, {
                  className: `mt-2 text-[9px] uppercase tracking-[0.34em] text-brass`,
                  children: `Attorney at Law`,
                }),
                (0, A.jsx)(`p`, {
                  className: `mt-5 max-w-xs text-[13px] leading-relaxed text-sand/60`,
                  children: `Family law and criminal defense for Baldwin County, Alabama — from the Eastern Shore to the beaches.`,
                }),
                (0, A.jsxs)(`div`, {
                  className: `mt-5 space-y-1.5 text-[13px]`,
                  children: [
                    (0, A.jsx)(`a`, {
                      href: b.phoneHref,
                      className: `block text-sand/85 transition-colors hover:text-brass`,
                      children: b.phone,
                    }),
                    (0, A.jsx)(`a`, {
                      href: `mailto:${b.email}`,
                      className: `block text-sand/70 transition-colors hover:text-brass`,
                      children: b.email,
                    }),
                  ],
                }),
              ],
            }),
            (0, A.jsxs)(`div`, {
              children: [
                (0, A.jsx)(`p`, {
                  className: `text-[10px] font-semibold uppercase tracking-[0.22em] text-brass`,
                  children: `Explore`,
                }),
                (0, A.jsx)(`ul`, {
                  className: `mt-4 space-y-2.5`,
                  children: N.map((e) =>
                    (0, A.jsx)(
                      `li`,
                      {
                        children: e.to
                          ? (0, A.jsx)(r, {
                              to: e.to,
                              suppressHydrationWarning: !0,
                              className: `text-[13px] text-sand/70 transition-colors hover:text-brass`,
                              children: e.label,
                            })
                          : (0, A.jsx)(`a`, {
                              href: e.href,
                              className: `text-[13px] text-sand/70 transition-colors hover:text-brass`,
                              children: e.label,
                            }),
                      },
                      e.label,
                    ),
                  ),
                }),
              ],
            }),
            (0, A.jsxs)(`div`, {
              children: [
                (0, A.jsx)(`p`, {
                  className: `text-[10px] font-semibold uppercase tracking-[0.22em] text-brass`,
                  children: `Practice Areas`,
                }),
                (0, A.jsx)(`ul`, {
                  className: `mt-4 space-y-2.5`,
                  children: P.map((e) =>
                    (0, A.jsx)(
                      `li`,
                      {
                        children: (0, A.jsx)(r, {
                          to: e.to,
                          suppressHydrationWarning: !0,
                          className: `text-[13px] text-sand/70 transition-colors hover:text-brass`,
                          children: e.label,
                        }),
                      },
                      e.label,
                    ),
                  ),
                }),
              ],
            }),
            (0, A.jsxs)(`div`, {
              children: [
                (0, A.jsx)(`p`, {
                  className: `text-[10px] font-semibold uppercase tracking-[0.22em] text-brass`,
                  children: `Service Cities`,
                }),
                (0, A.jsx)(`ul`, {
                  className: `mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5`,
                  children: M.map((e) =>
                    (0, A.jsx)(
                      `li`,
                      {
                        children: (0, A.jsx)(`a`, {
                          href: `#areas-we-serve`,
                          className: `text-[13px] text-sand/70 transition-colors hover:text-brass`,
                          children: e.name,
                        }),
                      },
                      e.name,
                    ),
                  ),
                }),
                (0, A.jsx)(`p`, {
                  className: `mt-4 text-[12px] text-sand/45`,
                  children: `Alberta and all of Baldwin County`,
                }),
              ],
            }),
          ],
        }),
        (0, A.jsxs)(`div`, {
          className: `mt-12 border-t border-sand/15 pt-6`,
          children: [
            (0, A.jsx)(`p`, {
              className: `max-w-3xl text-[11px] leading-relaxed text-sand/45`,
              children: `Attorney advertising. Prior results do not guarantee a similar outcome. Contacting this firm does not create an attorney-client relationship.`,
            }),
            (0, A.jsx)(`p`, {
              className: `mt-3 text-[11px] text-sand/35`,
              children: `Copyright James Burns, Attorney at Law.`,
            }),
          ],
        }),
      ],
    }),
  });
}
function I() {
  return (0, A.jsx)(`div`, {
    className: `fixed inset-x-0 bottom-0 z-40 border-t border-brass/40 bg-navy/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden`,
    children: (0, A.jsxs)(`a`, {
      href: b.phoneHref,
      className: `flex min-h-[56px] items-center justify-center gap-2 px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-sand`,
      children: [
        (0, A.jsx)(h, {
          className: `h-4 w-4 text-brass`,
          strokeWidth: 2,
          "aria-hidden": `true`,
        }),
        `Call for a Free Consultation`,
      ],
    }),
  });
}
export {
  w as a,
  E as c,
  C as d,
  k as f,
  l as g,
  d as h,
  j as i,
  T as l,
  h as m,
  F as n,
  b as o,
  S as p,
  M as r,
  D as s,
  I as t,
  O as u,
};
