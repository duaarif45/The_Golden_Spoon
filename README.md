# The Golden Spoon — Restaurant Homepage

**Intern:** Dua M. Arif  
**Date:** 26 December 2026  
**Project:** Day 6 — JavaScript Basics: Interactive Menu Filter  
**Internship:** Front-End Web Development

---

## Project Overview

The Golden Spoon is a fictional neighbourhood restaurant homepage developed as part of my Front-End Web Development Internship.

The website features a clean, responsive layout with an elegant restaurant-inspired design. It includes a navigation header, hero section, about section, interactive menu, opening hours, and a contact footer.

For Day 6, I added an interactive menu filtering feature using JavaScript, allowing visitors to explore menu items by category without reloading the page.

## Features

- **Responsive Navigation:** Navigation links for Home, About, Menu, Hours, and Contact.
- **Hero Section:** Restaurant introduction with a Reserve a Table call-to-action.
- **About Section:** Short introduction to the restaurant.
- **Interactive Menu:** Six menu items with PKR pricing.
- **Category Filtering:** Four filter buttons — All, Starters, Mains, and Desserts.
- **Active Button State:** The selected category is visually highlighted.
- **Instant Filtering:** Menu items update without page reloads.
- **Opening Hours:** Weekly restaurant schedule.
- **Contact Footer:** Fictional address, phone number, email, and opening hours.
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

## JavaScript Functionality

The interactive menu filter is implemented in a separate `js/main.js` file.

JavaScript features used:

- `querySelectorAll()` to select filter buttons and menu cards.
- `addEventListener()` to handle button clicks.
- `dataset` to identify menu categories.
- `forEach()` to iterate through buttons and cards.
- `if/else` conditions to show or hide matching menu items.
- `classList` to update the active button.
- `setAttribute()` to update the accessibility state.

The filtering works repeatedly without refreshing the page.

## Screenshots

### Desktop View (1440px)

![Desktop View](images/desktop.png)

### Mobile View (375px)

![Mobile View](images/mobile.png)

## How to View

1. Download or clone the project.
2. Open the project folder.
3. Open `index.html` in any modern web browser.
4. Navigate to the Menu section.
5. Test All, Starters, Mains, and Desserts filters.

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
│   └── mobile.png
│
├── index.html
└── README.md
```

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- CSS Flexbox
- CSS Grid
- Responsive Web Design

## Future Improvements

- Add a functional table reservation form.
- Include real restaurant and food photography.
- Add more menu categories and items.
- Improve menu interactions with subtle animations.

---

**Project:** The Golden Spoon  
**Internship Task:** Day 6 — Interactive Menu Filter  
**Developed by:** Dua M. Arif