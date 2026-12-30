# The Golden Spoon — Restaurant Homepage

**Intern:** Dua M. Arif  
**Date:** 30 December 2026  
**Project:** Day 8 — Accessibility & Performance Basics  
**Internship:** Front-End Web Development

---

## Project Overview

The Golden Spoon is a fictional neighbourhood restaurant homepage developed as part of my Front-End Web Development Internship.

The website features a clean, responsive layout with an elegant restaurant-inspired design. It includes a navigation header, hero section, about section, interactive menu, opening hours, table booking form, and contact footer.

Throughout the project, I progressively implemented new features and improvements:

- **Day 6:** Interactive menu filtering using JavaScript.
- **Day 7:** Table booking form with JavaScript validation and booking confirmation.
- **Day 8:** Accessibility and performance improvements to make the website more usable, accessible, and efficient.

The booking form is a practice demonstration. No actual booking information is sent or stored.

## Features

- **Responsive Navigation:** Navigation links for Home, About, Menu, Hours, Booking, and Contact.
- **Hero Section:** Restaurant introduction with a Reserve a Table call-to-action.
- **About Section:** Short introduction to the restaurant.
- **Interactive Menu:** Six menu items with food images and PKR pricing.
- **Category Filtering:** Four filter buttons — All, Starters, Mains, and Desserts.
- **Active Button State:** The selected category is visually highlighted.
- **Instant Filtering:** Menu items update without page reloads.
- **Opening Hours:** Weekly restaurant schedule.
- **Table Booking Form:** Fields for full name, phone number, booking date, number of guests, and an optional special note.
- **JavaScript Validation:** Validates required fields, phone number format, booking date, and guest limits.
- **Inline Error Messages:** Field-specific error messages appear next to invalid fields.
- **Booking Confirmation:** Displays a summary of booking details after successful validation.
- **Responsive Layout:** Optimised for mobile, tablet, and desktop screens.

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

![Desktop View](images/desktop.png)

### Mobile View (375px)

![Mobile View](images/mobile.png)


### Booking Form