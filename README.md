# The Golden Spoon — Restaurant Homepage

**Intern:** Dua M. Arif  
**Date:** 31 December 2026  
**Project:** Day 9 — Code Review & Refactoring  
**Internship:** Front-End Web Development

---

## Project Overview

The Golden Spoon is a fictional neighbourhood restaurant homepage developed as part of my Front-End Web Development Internship.

The website features a clean, responsive layout with an elegant restaurant-inspired design. It includes a navigation header, hero section, about section, interactive menu, opening hours, table booking form, and contact footer.

Throughout the project, I progressively implemented new features and improvements:

- **Day 6:** Interactive menu filtering using JavaScript.
- **Day 7:** Table booking form with JavaScript validation and booking confirmation.
- **Day 8:** Accessibility and performance improvements to make the website more usable, accessible, and efficient.
- **Day 9:** Code review and refactoring to improve maintainability without changing how the page looks or behaves.

The booking form is a practice demonstration. No actual booking information is sent or stored.

## Features

- **Responsive Navigation:** Navigation links for Home, About, Menu, Hours, Booking, and Contact.
- **Hero Section:** Restaurant introduction with a Reserve a Table call-to-action.
- **About Section:** Short introduction to the restaurant.
- **Interactive Menu:** Six menu items with food images and PKR pricing.
- **Category Filtering:** Four filter buttons — All, Starters, Mains, and Desserts.
- **Active Button State:** The selected category is visually highlighted and announced via `aria-pressed`.
- **Instant Filtering:** Menu items update without page reloads.
- **Opening Hours:** Weekly restaurant schedule.
- **Table Booking Form:** Fields for full name, phone number, booking date, number of guests, and an optional special note.
- **JavaScript Validation:** Validates required fields, phone number format, booking date, and guest limits.
- **Inline Error Messages:** Field-specific error messages appear next to invalid fields.
- **Booking Confirmation:** Displays a summary of booking details after successful validation.
- **Responsive Layout:** Optimised for mobile, tablet, and desktop screens.
- **Keyboard Accessible:** Full keyboard navigation with skip link and visible focus indicators.

---

## Day 9 — Code Review & Refactoring

### 1. Code Review Findings

After reading the HTML, CSS, and JavaScript top to bottom, the following
areas were identified as needing cleanup:

1. **Duplicate focus rules** — `button:focus-visible`, `a:focus-visible`,
   and `.filter-btn:focus-visible` were written separately. Consolidated
   into one global `:focus-visible` block plus a dark-background override.
2. **Hardcoded colours** — `#ffffff`, `#b42318`, and `#5f5a50` were repeated
   in several rules. Replaced with `--surface`, `--error`, and
   `--placeholder` variables.
3. **Hardcoded sizing values** — `2px` border-radius, `44px` minimum tap
   target, and `180ms ease` transition were repeated. Replaced with
   `--radius`, `--tap-target`, and `--transition` variables.
4. **`!important` on `#booking` padding** — used twice to override the
   generic section rule. Removed and replaced with `var(--space-section)`
   so specificity works naturally.
5. **Outdated comment** — a comment mentioning `opacity 0.85` remained
   even though the rule had already been removed in Day 8. Deleted.
6. **Messy error-selector logic in JS** — `showError()` used
   `input.id.replace(...)` plus a long ternary chain. Replaced with a
   single `ERROR_IDS` map shared by `showError()` and `clearError()`.
7. **Unclear variable names in JS** — `btn`, `card`, `errorElement` were
   renamed to `filterButton`, `menuCard`, `errorNode`.
8. **Missing comments** — filter logic and validation rules had no
   explanatory comments. Short comments were added above each
   non-obvious block.

### 2. CSS Refactoring Summary

| Before | After |
|---|---|
| `#ffffff` repeated in `.menu-card`, `#booking-form` | `var(--surface)` |
| `border-radius: 2px` in inputs | `var(--radius)` |
| `transition: border-color 180ms ease` | `var(--transition)` |
| `#b42318` error colour in 2 places | `var(--error)` |
| `#5f5a50` placeholder colour | `var(--placeholder)` |
| `Arial, sans-serif` error font | `var(--font-ui)` |
| `min-height: 44px` in nav + filter | `var(--tap-target)` |
| `#booking` padding `5rem 1.5rem !important` | `var(--space-section) 1.5rem` |
| `@media (max-width: 600px)` booking padding `!important` | no `!important` |
| 3 separate focus-rule blocks | 1 global + 1 dark override |
| Outdated `opacity 0.85` comment | removed |
| `#hero p { font-size: 1.05rem }` | `var(--fs-body)` |

**Layout selectors were intentionally kept unchanged** so the page
renders exactly the same as before the cleanup.

### 3. JavaScript Refactoring Summary

| Before | After |
|---|---|
| `input.id.replace("customer-name", "name") + (input.id === "phone" ? "-error" : ...)` | `ERROR_IDS[input.id]` map |
| Duplicated error-id logic in `showError` / `clearError` | single `ERROR_IDS` constant |
| Variables `btn`, `card`, `errorElement` | `filterButton`, `menuCard`, `errorNode` |
| No comments on filter/validation logic | short comments added |

### 4. Verification — Page Looks and Behaves Exactly as Before

#### Visual regression check

- Header, hero, about, menu grid, opening hours, booking form, and footer
  are visually identical to the pre-refactor version.
- Colour palette, spacing, typography, and responsive breakpoints are
  unchanged.
- Focus ring remains visible on both light and dark backgrounds.

#### Behavioural regression check

| Feature | Before | After | Status |
|---|---|---|---|
| Filter "All" → 6 cards | 6 visible | 6 visible | ✅ |
| Filter "Starters" → 1 card | 1 visible | 1 visible | ✅ |
| Filter "Mains" → 4 cards | 4 visible | 4 visible | ✅ |
| Filter "Desserts" → 1 card | 1 visible | 1 visible | ✅ |
| Active filter state + `aria-pressed` | Correct | Correct | ✅ |
| Empty form submit → 4 errors + focus first invalid | Correct | Correct | ✅ |
| Invalid phone → error message | Correct | Correct | ✅ |
| Past date → error message | Correct | Correct | ✅ |
| Guests outside 1–12 → error message | Correct | Correct | ✅ |
| Valid submit → success summary + focus | Correct | Correct | ✅ |
| Skip link → focus main | Correct | Correct | ✅ |
| Tab through all controls | All focusable, ring visible | Same | ✅ |

#### Responsive check

- 375px mobile: 1-column menu + form, wrapped nav ✅
- 600px: 1-column form ✅
- 768px tablet: 2-column menu + footer + hours ✅
- 1440px desktop: 3-column menu + footer, row header ✅

#### Console / network check

- No JavaScript errors in DevTools console.
- No 404s in Network tab; all 7 local images load from `images/`.

---

## Accessibility Improvements — Day 8

Accessibility improvements were implemented to make the website easier to navigate and use.

- **Meaningful Alt Text:** Added descriptive alt attributes to all food images so screen readers can understand their content.
- **Skip Navigation Link:** Added a Skip to Main Content link to help keyboard users bypass repetitive navigation.
- **Keyboard Navigation:** Navigation links, menu filters, and booking form controls can be accessed using the keyboard.
- **Visible Focus Indicators:** Added visible focus outlines to interactive elements using CSS `:focus-visible`.
- **Accessible Navigation:** Used descriptive navigation labels with semantic HTML.
- **Accessible Form Labels:** Connected form labels with their respective input fields.
- **Error Announcements:** Used `aria-live` to help assistive technologies announce validation messages.
- **Status Announcements:** Used `role="status"` and `aria-live="polite"` for booking confirmation feedback.
- **Semantic HTML:** Used meaningful HTML5 elements to improve page structure and accessibility.

## Performance Improvements — Day 8

Several improvements were introduced to support better loading performance.

- **WebP Images:** Used WebP image format for food images to support efficient image delivery.
- **Image Dimensions:** Added explicit width and height attributes to images to help prevent layout shifts.
- **Lazy Loading:** Applied `loading="lazy"` to menu images that do not need to load immediately.
- **Hero Image Priority:** Used `fetchpriority="high"` and `loading="eager"` for the main hero image.
- **Image Optimization:** Images are prepared for web delivery, with a target size of approximately 200 KB or less per image.

## SEO Improvements — Day 8

Added essential SEO metadata inside the HTML document:

- **Page Title:** Added a descriptive page title identifying the restaurant and its location.
- **Meta Description:** Added a concise description of the restaurant and its dining experience.
- **Theme Color:** Added a theme-color meta tag matching the website's visual identity.
- **Language Attribute:** Used `lang="en"` to identify the page language.

## Menu Categories

| Category | Menu Items |
|---|---|
| Starters | Roasted Pumpkin Soup |
| Mains | Herb-crusted Salmon, Wild Mushroom Risotto, Spiced Lamb Kofta, Smoked Chicken Burger |
| Desserts | Dark Chocolate Tart |

The **All** filter displays all six menu items.

## Design Choices

The design follows a warm, classic restaurant identity using a three-colour palette:

- Deep Forest Green: `#183d32`
- Warm Gold: `#d6a84f`
- Warm Cream: `#faf7f0`

Georgia is used as the primary typeface to create a traditional restaurant feel.

The layout uses CSS Flexbox and Grid, with responsive breakpoints at 480px, 481px, and 769px to maintain usability across different screen sizes.

The booking section follows the same visual identity, with consistent spacing, clean form fields, readable labels, and clear validation feedback.

## JavaScript Functionality

The JavaScript functionality is implemented in a separate `js/main.js` file.

### Day 6 — Interactive Menu Filter

JavaScript features used:

- `querySelectorAll()` to select filter buttons and menu cards.
- `addEventListener()` to handle button clicks.
- `dataset` to identify menu categories.
- `forEach()` to iterate through buttons and cards.
- `if/else` conditions to show or hide matching menu items.
- `classList` to update the active button.
- `setAttribute()` to update the accessibility state.

The filtering works repeatedly without refreshing the page.

### Day 7 — Form Validation

JavaScript features used:

- `querySelector()` to select form elements.
- `addEventListener()` to handle form submission and input changes.
- `trim()` to remove unnecessary whitespace.
- Regular expressions to validate phone number formatting.
- `Date` to set and validate the minimum booking date.
- `Number()` and `Number.isInteger()` to validate guest counts.
- `if/else` conditions to check user input.
- `setAttribute()` to identify invalid fields.
- `createElement()` and `textContent` to generate the confirmation summary.
- `append()` to display confirmation details.
- `focus()` to direct users to invalid fields and success feedback.

### Validation Rules

| Field | Validation |
|---|---|
| Full Name | Required and must contain a valid name |
| Phone Number | Required and must match an acceptable phone number format |
| Booking Date | Required and cannot be in the past |
| Number of Guests | Required, whole number between 1 and 12 |
| Special Note | Optional |

Each invalid field displays its own friendly error message directly below the input.

When all required fields are valid, a booking confirmation summary is displayed without refreshing the page.

## Screenshots

### Desktop View (1440px)

![Desktop View](Screenshot/desktop.png)

### Mobile View (375px)

![Mobile View](Screenshot/mobile.png)


## How to View

1. Download or clone the project.
2. Open the project folder.
3. Open `index.html` in any modern web browser.
4. Navigate to the Menu section to test category filters.
5. Navigate to the Booking section to test form validation.
6. Enter valid details to view the booking confirmation summary.
7. Test keyboard navigation by pressing **Tab** through the page.

No build step or external JavaScript library is required.

## Project Structure

```text
THE-GOLDEN-SPOON/
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
├── images/
│   ├── Dark-chocolate.jpg
│   ├── hero-image.jpg
│   ├── herb-crusted.jpg
│   ├── Lamb-Koftas.webp
│   ├── mushroom-risotto.jpg
│   ├── pumpkin-soup.jpg
│   └── smoked-chicken-burger.jpg
│
├── Screenshot/
│   ├── desktop.png
│   ├── mobile.png
│   ├── booking-error.png
│   └── booking-success.png
│
├── index.html
└── README.md