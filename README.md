# The Golden Spoon — Restaurant Homepage

**Intern:** Dua M. Arif  
**Date:** 28 December 2026  
**Project:** Day 7 — Forms & Validation: Table Booking Form  
**Internship:** Front-End Web Development

---

## Project Overview

The Golden Spoon is a fictional neighbourhood restaurant homepage developed as part of my Front-End Web Development Internship.

The website features a clean, responsive layout with an elegant restaurant-inspired design. It includes a navigation header, hero section, about section, interactive menu, opening hours, table booking form, and contact footer.

For Day 6, I implemented an interactive menu filtering feature using JavaScript, allowing visitors to explore menu items by category without reloading the page.

For Day 7, I added a table booking form with JavaScript validation, field-specific error messages, and a booking confirmation summary.

The booking form is a practice demonstration. No actual booking information is sent or stored.

## Features

- **Responsive Navigation:** Navigation links for Home, About, Menu, Hours, Booking, and Contact.
- **Hero Section:** Restaurant introduction with a Reserve a Table call-to-action.
- **About Section:** Short introduction to the restaurant.
- **Interactive Menu:** Six menu items with PKR pricing.
- **Category Filtering:** Four filter buttons — All, Starters, Mains, and Desserts.
- **Active Button State:** The selected category is visually highlighted.
- **Instant Filtering:** Menu items update without page reloads.
- **Opening Hours:** Weekly restaurant schedule.
- **Table Booking Form:** Fields for full name, phone number, booking date, number of guests, and an optional special note.
- **Correct Input Types:** Uses appropriate HTML input types including `text`, `tel`, `date`, and `number`.
- **JavaScript Validation:** Checks required name, phone number format, booking date, and guest limits.
- **Inline Error Messages:** Friendly, field-specific error messages appear next to invalid fields.
- **Booking Confirmation:** Displays a summary of booking details after successful validation.
- **Responsive Layout:** Optimised for mobile, tablet, and desktop screens.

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

### Booking Form — Error State

![Booking Error](images/booking-error.png)

### Booking Form — Success State

![Booking Success](images/booking-success.png)

## How to View

1. Download or clone the project.
2. Open the project folder.
3. Open `index.html` in any modern web browser.
4. Navigate to the Menu section to test category filters.
5. Navigate to the Booking section to test form validation.
6. Enter valid details to view the booking confirmation summary.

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
│   ├── desktop.png
│   ├── mobile.png
│   ├── booking-error.png
│   └── booking-success.png
│
├── index.html
└── README.md
```

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- CSS Flexbox
- CSS