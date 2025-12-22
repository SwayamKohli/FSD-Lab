# Lab 4: Comprehensive jQuery DOM Events

## Objective
Demonstrate handling of **all major DOM event categories** using jQuery in a single HTML file:

- **Mouse**: `click`, `dblclick`, `mouseenter`, `mouseleave`  
- **Keyboard**: `keydown`, `keypress`, `keyup`  
- **Form**: `submit`, `change`, `focus`, `blur`  
- **Window**: `load`, `resize`, `scroll`, `beforeunload` (as modern `unload` alternative)

## Features
- Real-time **event log monitor** with timestamps
- Clean, responsive UI with **refined earth-tone palette** (no basic blue/purple)
- All CSS in `<head>`, all JS in `<body>`
- Uses **local jQuery 3.7.1** (offline compatible)
- Event throttling on `resize` for performance
- Form submission prevented to avoid page reload

## Design
- Colors: Deep teal (`#4a6b5f`), pale mint (`#e8f0ee`), soft green (`#a3c9b7`)
- Monospace log for clarity
- Visual feedback on all interactions

## Usage
1. Copy `jquery-3.7.1.min.js` into this folder
2. Open `index.html` in a browser
3. Interact with elements or window to trigger events
4. Observe real-time logs