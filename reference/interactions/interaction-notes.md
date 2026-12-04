# Interaction notes (reference behaviour)

## Header
- Not sticky (`position: relative`). 3px brass rule on top.
- ≥1280px: inline nav (8.5px uppercase, navy/70 → brass-deep on hover, 200ms) + navy pill "Free Consultation" (hover brass).
- <1280px: 44px round menu button (Menu / X icon). Toggles a panel below the bar with 11 links (12px uppercase,
  hover sand-deep background) and a full-width navy "Free Consultation" pill. Clicking a link closes the panel.
  No animation on open/close. `aria-expanded` and label switch "Open menu"/"Close menu".
- "Areas We Serve" / "Contact" are `#hash` links (on inner pages the reference only changes the hash; the rebuild
  routes to `/#section` so the link works — see project README).

## Scroll reveals
framer-motion `whileInView`: opacity 0→1, y 20px→0, duration 1.05s, ease cubic-bezier(0.16, 1, 0.3, 1),
once, 15% visible. Stagger delays: cards 0.04s × index; second column 0.08s; later blocks 0.06–0.1s.
Hero and contact section are not animated. Disabled for `prefers-reduced-motion`. `html { scroll-behavior: smooth }`.

## Practice cards
Hover: translateY(-4px), shadow 0 28px 60px -36px, border brass/50, icon circle sand→navy and icon →brass,
arrow translateX(4px). All 300ms.

## City photo carousels (8)
Track translateX(-i×100%) 500ms ease-out. Prev/next 36px sand circles; visible always on mobile, fade in on
card hover ≥768px. Dots: active 20px wide sand, others 6px sand/55. Wraps around at both ends. Touch swipe
>40px horizontal changes slide. Image scales to 1.05 on hover (900ms). Screenshots: `carousel-hover.png`,
`carousel-next.png`.

## Gallery
Tile image scales 1.05 on hover over 1200ms ease-out.

## Buttons
Brass ↔ navy / navy ↔ brass color swaps, 300ms. Hero brass button hover → sand. Outline hero button hover → brass
border/text + sand/10 background.

## Contact form
`noValidate`. On submit, if name/phone/email/message are blank after trim → red alert
"Please add your name, phone, email and a short message." (`contact-error.png`). Otherwise button text
"Sending…" (disabled, 70% opacity) → success panel: check icon, "Thank you — your request has been received.",
callback text with phone number, "Send another message" link resets. Failure → "Your request could not be sent.
Please call the office instead." Inputs: focus border brass + 2px brass/25 ring.

## Mobile call bar
<768px: fixed bottom bar, navy/95 + backdrop blur, brass top border, "Call for a Free Consultation" (tel).
Footer has extra bottom padding (80px) on mobile so content clears it.

## 404
Unknown routes render a bare centered "404 / The page you are looking for does not exist." with "Go back"
(history.back) and "Start over" (→ /) buttons, no header/footer, HTTP 404.
