# The Golden Spoon — Restaurant Homepage

## Project Structure
- `index.html` — homepage skeleton
- `css/style.css` — linked stylesheet
- `images/` — image assets folder

## Semantic Tag Choices
- `header` — site title and primary navigation
- `nav` — main navigation links
- `main` — primary page content
- `section` — hero, about, menu highlights, and opening hours
- `footer` — copyright and address

## Responsive Design (Mobile First)

### Breakpoints
- **Small phone (<=480px):** Hero min-height reduced to 380px, button becomes
  full-width for a comfortable tap target, nav links wrap with row spacing so
  nothing overlaps.
- **Tablet (481px–768px):** Menu grid → 2 columns, header padding increases,
  opening hours `dl` becomes a 2-column grid (`1fr minmax(120px, auto)`).
- **Desktop (769px+):** Menu grid → 3 columns, header becomes a single row
  with nav pushed right, hero grows to 570px min-height.

### Mobile Usability
- All tap targets ≥44px (`nav a` 44px, `button` 52px).
- Base font size 1.05rem for readability.
- Hero headline uses `clamp(2.5rem, 7vw, 5rem)` so it scales down smoothly.

### Overflow Prevention at 360px
- `box-sizing: border-box` globally.
- `min-width: 0` on grid/flex children.
- `overflow-wrap: anywhere` + `word-break: break-word` on footer.
- `max-width: 100%` on button.

Tested at 360px width: no horizontal scrolling, no overlap anywhere.

## Note
A fictional restaurant homepage built with semantic HTML5. HTML validated with
no unclosed tags. Fully responsive with mobile-first CSS.