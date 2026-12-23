# The Golden Spoon — Restaurant Homepage

**Intern:** DUa M.Arif
**Date:** 24 December 2026
**Project:** Week 1 Demo — Front-End Web Development Internship

## Delivery Note

This delivery contains the completed homepage for The Golden Spoon, a fictional
neighbourhood restaurant. The page includes a header with five-item navigation
(Home, About, Menu, Hours, Contact), a full-width hero with a gold "Reserve a
table" call-to-action that scrolls to the contact details, an "About us"
section, a six-item menu highlights grid with PKR pricing, an opening-hours
schedule, and a working footer with fictional contact details and hours.

Design choices were driven by the brand's warm, classic character: a deep green
(#183d32) and gold (#d6a84f) palette on an off-white neutral (#faf7f0), a
single serif typeface (Georgia) for a traditional restaurant feel, and a fluid
type scale using clamp() so headings stay readable from small phones to desktop.

The layout is mobile-first: the menu grid moves from one column to two at 481px
and three at 769px, the header switches from stacked to horizontal at 769px,
and all interactive targets meet a 44px minimum height with visible
:focus-visible outlines for keyboard users. Smooth scrolling is enabled
globally so all anchor links feel intentional.

One honest weakness: the "Reserve a table" CTA scrolls to the footer contact
block rather than opening a booking form — a real client would want a modal or
a dedicated reservation page, which I would build next, along with real food
photography and moving the stylesheet into a build step.

## Screenshots

## Screenshots

<table>
  <tr>
    <td align="center" width="70%">
      <img src="images/desktop.png" alt="Desktop view" width="100%">
      <br><sub><b>Desktop View (1440px)</b></sub>
    </td>
    <td align="center" width="30%">
      <img src="images/mobile.png" alt="Mobile view" width="100%">
      <br><sub><b>Mobile View (375px)</b></sub>
    </td>
  </tr>
</table>


## 1-Minute Walkthrough

1. **Desktop hero (>=769px):** Full-height green hero, centered display
   headline, gold "Reserve a table" button, horizontal nav with gold hover
   states.
2. **Desktop menu grid:** Three-column card grid; prices bottom-aligned across
   cards via margin-top: auto.
3. **Mobile (<=480px):** Stacked header, wrapping nav, single-column menu,
   full-width CTA button.
4. **Footer + contact:** Three-column footer grid collapsing to two then one
   column; the CTA and nav Contact link both land here.

## How to View

Open `index.html` in any modern browser. No build step is required.

## Project Structure

THE-GOLDEN-SPOON/
│
├── css/
│   └── style.css
│
├── images/
│   ├── desktop.png
│   └── mobile.png
│
├── index.html
└── README.md