# Inner pages (all 8 share one template)

`/about`, `/family-law`, `/divorce`, `/criminal-defense`, `/dui-defense`, `/drug-charges`,
`/battery-domestic-violence`, `/preliminary-hearings`.

Shell: Header → `<main>` → Footer → MobileCallBar.

`<main>` (max-width 48rem, centered, padding 96px / 128px on md+):
- Eyebrow "James Burns, Attorney at Law" (10.5px, brass-deep, tracking .3em)
- H1 = page heading (Cormorant 2.4rem / 3.2rem md+)
- Intro paragraph (page-specific, see `content/extracted-content.json` → `innerPages`)
- Note "This page is being prepared. Call for a free consultation in the meantime."
- Buttons: phone number (brass, tel link) and "Back to Home" (outline, ← icon)

Measured page heights match exactly between reference and rebuild at all four viewports
(e.g. 1127/1101 px at 1440, 1895/1869/1909 px at 390 depending on intro length).
