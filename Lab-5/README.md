# Lab 5: jQuery Animation, Chaining & Event Delegation

## Objective
Demonstrate advanced jQuery techniques in a single interactive file:
- **`.animate()`**: Custom property transitions (position, size, opacity)
- **`.stop()`**: Interrupt and reset animations
- **Method Chaining**: Execute multiple jQuery methods sequentially
- **`.on()`**: Event delegation for dynamically inserted elements

## Design
- **Color Palette**: Muted plum (`#5d4a66`), warm taupe (`#a79277`), dusty rose (`#d0b8a8`), sage (`#7a9e7e`)
- **Zero basic colors** (no blue, purple, red)
- Clean layout with visual feedback and responsive controls

## Interactions
1. Animate the main box using directional buttons
2. Click the box to trigger a chained size + color + shape animation
3. Add new squares dynamically — they respond to clicks via `.on()` delegation
4. Use "Stop" to cancel any ongoing animation

## Dependencies
- Local `jquery-3.7.1.min.js` (offline compatible)
- No external libraries or CDNs

## File
- Single-file implementation: `index.html`