# Lab 6: jQuery DOM Manipulation, Traversing & Content Methods

## Objective
Demonstrate key jQuery APIs in an interactive UI:

### DOM Manipulation
- `.append()` – insert content at end
- `.before()` / `.after()` – insert adjacent to element
- `.attr()` – set attributes (e.g., favicon)

### Traversing
- `.children()`, `.parent()`, `.siblings()`, `.closest()`
- `.first()`, `.next()`
- `.filter()` – condition-based selection
- `.each()` – iterate over matched elements

### Get Content
- `.html()` – retrieve inner HTML (with tags)
- `.text()` – retrieve text content only

## Design
- **Color Palette**: Espresso (`#5a4a42`), stone (`#b8a99a`), linen (`#d4c8b5`), moss green (`#8a9b68`)
- **No basic colors** used
- Real-time visual feedback with highlighting and output logs

## Dependencies
- jQuery 1.12.4 via official CDN (ensures full method support)

## Usage
1. Open `index.html` in a browser
2. Use buttons to trigger methods
3. Click items to inspect `.html()` vs `.text()`