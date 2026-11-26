```markdown
# Etch-a-Sketch

A browser-based **Etch-a-Sketch** drawing pad built with vanilla JavaScript, HTML, and CSS as part of [The Odin Project](https://www.theodinproject.com/) Foundations curriculum.

Draw across a dynamic square grid by hovering over cells, switch between classic black and random light RGB colors, resize the grid on the fly, and reset the canvas anytime.

---

## Live Demo

You can view and use the live project on GitHub Pages:  
**[Etch-a-Sketch Live Preview](https://herculesmar.github.io/odin-etch-a-sketch/)**

---

## Features

- **Hover-to-Draw Grid:** Dynamically generates a `16x16` grid of square cells that change background color on `mouseenter`.
- **Classic & Rainbow Modes:** Toggle between classic black drawing and random light RGB color generation (`getLightRandomRGB`).
- **Custom Grid Resizing (`2` to `100`):** Enter a grid size between `2` and `100` and click resize to rebuild the canvas cleanly without stacking old cells.
- **One-Click Canvas Reset:** Restores all active cells back to their default light-gray fill (`rgb(196, 196, 196)`).
- **Flexbox CSS Variable Layout:** Uses Flexbox wrapping and a `--grid-size` custom property (`calc(100% / var(--grid-size))`) to scale rows and columns dynamically.

---

## How to Play

1. Visit the **[Live Demo](https://herculesmar.github.io/odin-etch-a-sketch/)** (or open `index.html` locally).
2. Move your cursor across the drawing box to sketch on the squares.
3. Click the **Color** button to switch to random light RGB colors, or the **No Color** button to switch back to black.
4. Type an integer from `2` to `100` into the size input and click **Resize** to generate a new grid.
5. Click the **Reset** button to clear the drawing back to default gray.

---

## Concepts Learned & Skills Applied

Building this project provided hands-on practice with dynamic DOM generation, state tracking, and CSS-JavaScript integration:

- **DOM Manipulation & Element Generation:**
  - Selecting UI controls and the grid container via `document.querySelector` and `box.querySelectorAll`.
  - Creating `div` squares dynamically with `document.createElement`, assigning classes via `.classList.add`, and clearing old grids with `box.innerHTML = ""`.
  - Updating inline styles (`.style.backgroundColor`) and CSS custom properties (`box.style.setProperty("--grid-size", size)`).
- **Event-Driven Programming:**
  - Attaching `mouseenter` listeners to dynamically created squares and `click` listeners to the resize, reset, and color mode buttons.
  - Reading and trimming user input with `.value.trim()` and validating integer bounds (`2` to `100`).
- **State Management & Layout:**
  - Tracking active drawing mode (`current_color`) dynamically so mode switches take effect immediately on hover.
  - Pairing Flexbox (`flex-wrap: wrap`, `box-sizing: border-box`, and `aspect-ratio: 1 / 1`) with a CSS variable for responsive square sizing.

---

## File Structure

```text
├── index.html           # HTML document structure, controls, and grid container
├── index.js            # Grid generation, resizing, color modes, and reset logic
├── style.css            # Flexbox layout, styling, and --grid-size rules
├── LICENSE              # Project license file
└── README.md            # Project documentation

```

```

```