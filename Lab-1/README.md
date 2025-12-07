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
  - **Primary Colors**:
    - Deep Blue: `#1e5aa8`, `#2b73d1` (aligned with Amity’s brand identity)
    - Golden Yellow: `#ffc107`, `#ffd54f` (complementary to the university logo)
  - **Background**:
    - Gradient base: `linear-gradient(135deg, #e3f2fd 0%, #ffffff 50%, #fff9e6 100%)`
    - Light tones: `#f5f7fa`, `#e3f2fd`
  - **Text**:
    - Primary: `#1a2332` (deep charcoal)
    - Secondary: `#4a5568` (medium gray)
  - **Accent Effects**:
    - Glassmorphic surfaces using `rgba(255, 255, 255, 0.75)` with backdrop blur
    - No purple or neon tones—strict blue–yellow palette

- **Typography**:
  - Google Fonts – *Inter*  
    - Weights: 400, 500, 600, 700, 800  
  - Clean, modern, highly readable with weight-based hierarchy
  - Headers use bold blue-to-blue gradient transitions for enhanced visual impact

- **Layout & Structure**:
  - Semantic HTML with modular design (each section in its own standalone file)
  - Modern iframe-based navigation for seamless content transitions
  - Fully responsive, mobile-first layout strategy

- **Visual Effects & Animations**:
  - Glassmorphism throughout using `backdrop-filter: blur(12px)`
  - Animated backgrounds with floating gradient shapes using pulse and float keyframes
  - Micro-interactions:
    - Smooth hover transitions using scale, translate, and color shifts
    - Sequential fade-in animations for staggered content reveal
    - Icon rotations and button gradient transitions

- **Enhanced UI Elements**:
  - Cards with shimmer effects and colored accent bars
  - Gradient borders with animated color transitions
  - Elevated hover shadows with blue/yellow tints
  - Rounded corners (12px–24px) for a contemporary look
  - Focus states with glowing blue outlines and uplift effects

- **Interactive Components**:
  - Sidebar navigation with sliding color bars and icon animations
  - Buttons featuring gradient backgrounds with blue→yellow hover inversion
  - Form fields with floating labels, focus glow, and lift-on-interaction behavior
  - Gallery with auto-playing slideshow, progress dots, and glassmorphic controls
  - Statistics cards with pop-in animations, hover scaling, and gradient numeric styles

- **Accessibility & UX**:
  - Clear visual hierarchy across headers, text blocks, and interactive UI
  - Uniform hover feedback for consistent interaction cues
  - Staggered loading animations to avoid overwhelming the user
  - Color contrast meets WCAG compliance for readability and accessibility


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
