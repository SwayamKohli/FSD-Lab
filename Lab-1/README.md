# Lab 1: University Admission Portal Layout Using HTML iframes

## Objective
Design a responsive and visually structured homepage for **Amity University Noida**’s online admission portal using **HTML iframes** to simulate a frame-based layout (as a modern alternative to deprecated `<frameset>`). The portal includes:

- A horizontal header with university name and logo
- A vertical navigation menu (Home, Programs, Admission Form, Gallery, Contact)
- Dynamic main content area loaded via `<iframe>`
- A dedicated admission form with validation-ready fields
- An image gallery in auto-rotating slideshow format
- A comprehensive footer with program links, campus info, contact details, and social media icons
- External CSS for consistent, professional styling

## Technologies Used
- **HTML5** (semantic structure + `<iframe>` for content isolation)
- **CSS3** (custom properties, Flexbox, responsive padding, refined color palette)
- **Vanilla JavaScript** (lightweight slideshow logic)
- **Local asset management** (`Media/` folder for images and logo)

## Design Highlights
- **Color Scheme**:  
  - Primary: `#e31b23` (Amity red)  
  - Background: `#f8f9fa` (off-white)  
  - Text: `#2c3e50` (dark charcoal)  
  → Avoids basic colors like blue, purple, or neon tones.
- **Typography**: Google Fonts – *Inter* (clean, modern, highly readable)
- **Layout**: Semantic, accessible, and modular—each section is a standalone HTML file
- **UI Elements**: Subtle shadows, rounded corners, focus states, and visual hierarchy

## File Structure
```

Lab-1/
├── index.html                 . Main portal layout containing header, sidebar menu, and iframe
├── style.css                  . Global stylesheet for layout and theme
├── pages/
│   ├── home.html
│   ├── programs.html
│   └── contact.html
├── forms/
│   └── admission_form.html    . Admission form page
├── gallery/
│   └── slideshow.html         . Image slideshow for gallery section
└── Media/
    ├── logo.png
    ├── slider1.jpg
    ├── slider2.jpg
    ├── slider3.jpg
    ├── event1.jpg
    ├── event2.jpg
    └── event3.jpg
```

## Instructions to Run
1. Place all files in a local directory.
2. Ensure `Media/` contains:
   - `logo.png`
   - `slider1.jpg`, `slider2.jpg`, `slider3.jpg`
   - `event1.jpg`, `event2.jpg`, `event3.jpg`
3. Open `index.html` in any modern browser.
