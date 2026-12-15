# DESIGN — CPG Ipoh Travel Kit (Option C "Postcard")

## Colour tokens
- Ground `--bg #F3F5EF`, card `#FFFFFF`, ink `#1E2B26`, muted `#55635C` / `#6B7A72`, lines `#DDE4DE`
- Sage `#3E6653` (dark `#2F5244`, light `#E3ECE6`), sunset `#E9783E` (text `#C2551F`, light `#FBE0CD`, ink `#8A3D14`), sky `#FBE6D2`, seal red `#C8372D`, rain `#2F6E9E`
- Hills: `#B9CDBF` (far), `#9DB8A8` (middle), `#4F7A65` (near); sun `#F3A56F`

## Type
- Display: Bricolage Grotesque 700/800 (h1 32px, h2 18–22px, numbers 24–26px)
- Body/UI: Inter 400–700, body 13–15px, labels 11–12px
- Seal: Noto Serif SC 900 (怡保)

## Shape & space
- Radius: cards 18px, boxes 16px, chips 999px, seg/tab pills 10–14px
- Spacing on a 4px grid; page gutter 16px; tap targets ≥ 44px (tabs 52px)
- Shadows: cards `0 4px 16px rgba(30,43,38,.08)`, Next up `0 6px 20px rgba(30,43,38,.12)`

## Components
Postcard header (full on Plan, compact elsewhere) · Next up ticket card with perforated stub · Weekend weather card with hourly strip · timeline rows with meal chips and wait boxes · map cards with Google/Offline toggle · spot cards · car cards · room boxes · fixed bottom tab bar with sliding indicator · install hint.

## Motion tokens
- RISE: `cubic-bezier(.16,1,.3,1)`, 600–1100 ms, 18–100 px, back layer first, 60 ms stagger (max 8)
- STAMP: `cubic-bezier(.3,1.5,.5,1)`, 380–450 ms, scale 1.7–2.4 → 1, rotate −10…−32° → resting angle, ink ring 600 ms
- Tab switch: 140 ms fade out, header morph 400 ms, indicator slide 450 ms
- Opening: full ≈2 s on the first open of each day, 0.5 s settle afterwards, skip on tap
- Reduced motion: everything static

## Deliberate choices (approved; detector waivers recorded)
- **bounce-easing**: the STAMP overshoot is reference 4 ("stamps land with a thunk"), approved at checkpoint 1 (15 Dec).
- **overused-font (Inter)**: Inter body type was approved with Option C (14 Dec); the display face is Bricolage Grotesque.
- **Reveal on scroll**: below-the-fold content rises in as it is reached (approved motion spec). Hardened: anything above the bottom of the screen is revealed immediately (fast flings, jumps, print), and without JS or with reduced motion nothing is hidden.
