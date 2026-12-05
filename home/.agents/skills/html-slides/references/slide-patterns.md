# Slide Patterns

Full CSS/JS code for each recurring slide pattern. Load this when building slides that match these types.

## Title Slide (Gjensidige)

- Large title in `GjensidigeDisplay` using `var(--font-title-1)` or `var(--font-title-2)`, line-height 100–120%
- Subtitle in `GjensidigeSans` using `var(--font-text-lead)`, line-height 130%
- Speaker name in `GjensidigeSans` Medium (500)
- Background: CSS-animated morphing shape in blue/yellow gradient, centered behind the text
- No label chip

```css
@keyframes morphBlob {
  0%, 100% { border-radius: 60% 40% 70% 30% / 50% 60% 40% 50%; }
  33% { border-radius: 40% 60% 30% 70% / 60% 40% 50% 50%; }
  66% { border-radius: 70% 30% 50% 50% / 40% 60% 60% 40%; }
}
.title-blob {
  position: absolute;
  width: clamp(300px, 55vw, 700px);
  height: clamp(200px, 40vh, 500px);
  background: linear-gradient(135deg, var(--builders-color-blue-100) 0%, var(--builders-color-yellow-100) 50%, var(--builders-color-blue-100) 100%);
  opacity: 0.5;
  animation: morphBlob 8s var(--ease-soft) infinite;
}
```

## Statement Slide (large centered statement)

- No label, lots of breathing room, large type in `GjensidigeDisplay`
- Font size: `var(--font-title-2)` or `var(--font-title-3)`, line-height: 120%
- Text colour: `var(--builders-color-blue-700)`
- Optional: `subtlePulse` animation on the text

```css
@keyframes subtlePulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.85; transform: scale(0.99); }
}
```

## Card Grid (3 cards side by side)

- Staggered reveal on first appearance of the slide
- Cards always have an **explicit heading** as a separate element (not just bold inline text)
- Cards with `display: flex; flex-direction: column` so they stay equal height in the grid
- If cards have a colored header area: set `min-height` on the header so all headers are equal height even when titles differ in length
- Border radius: `8px` (medium interactive element, Gjensidige rule: 60-200px height)
- Card border: `1px solid rgba(9, 12, 51, 0.1)`

```css
.card {
  opacity: 0; transform: translateY(16px);
  display: flex; flex-direction: column;
  border-radius: 8px;
  border: 1px solid rgba(9, 12, 51, 0.1);
}
.card.visible { animation: fadeInUp 500ms var(--ease-soft) forwards; }
.card:nth-child(1) { animation-delay: 0.08s; }
.card:nth-child(2) { animation-delay: 0.22s; }
.card:nth-child(3) { animation-delay: 0.36s; }
@keyframes fadeInUp { to { opacity: 1; transform: translateY(0); } }
```

Trigger staggered reveal on slide transition:
```javascript
// When activating a slide with cards:
slide.querySelectorAll('.card').forEach(c => {
  c.classList.remove('visible');
  void c.offsetWidth;
  c.classList.add('visible');
});
```

## Comparison Slide (two states with arrow)

For slides showing a change (before → after, old → new):
- Two boxes side by side with a **yellow arrow** between them
- Left box: dimmed (grey border, light background, struck-through or muted text)
- Right box: emphasized (blue-700 border, `var(--builders-color-blue-100)` background)
- The callout text below should **ask the reader a question**, not just inform
- Border radius: `8px`

```html
<div class="shift-layout">
  <div class="shift-box shift-box-dim">...</div>
  <div class="shift-arrow">
    <div style="display:flex;align-items:center">
      <div class="shift-arrow-line"></div>
      <div class="shift-arrow-head"></div>
    </div>
  </div>
  <div class="shift-box shift-box-grow">...</div>
</div>
```

```css
.shift-box { border-radius: 8px; }
.shift-box-dim { background: #F2F2F7; border: 1px solid #C8C8D8; }
.shift-box-grow { background: var(--builders-color-blue-100); border: 2px solid var(--builders-color-blue-700); }
.shift-arrow-line { width: clamp(40px,5vw,70px); height: 4px; background: var(--builders-color-yellow-300); border-radius: 2px; }
.shift-arrow-head { width:0; height:0; border-top:10px solid transparent; border-bottom:10px solid transparent; border-left:16px solid var(--builders-color-yellow-300); margin-top:-2px; }
```

## Sticker Overlay (content revealed on click)

For slides where additional content is dramatically revealed — appears on the first click **instead of** navigating to the next slide:

```css
.sticker {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  z-index: 80; opacity: 0;
  transition: opacity 400ms var(--ease-soft);
  pointer-events: none;
}
.sticker.visible { opacity: 1; pointer-events: all; }
.sticker-card {
  background: var(--builders-color-blue-700);
  color: #fff;
  border-radius: 12px;
  transform: rotate(-4deg);
  box-shadow: 0 12px 48px rgba(9, 12, 51, 0.35);
}
```

```javascript
let stickerShown = false;
function next() {
  if (current === SLIDE_INDEX && !stickerShown) {
    stickerShown = true;
    document.getElementById('my-sticker').classList.add('visible');
    return; // do not navigate forward
  }
  if (current < total - 1) goTo(current + 1);
}
// In goTo(): reset sticker state when leaving the slide
```

**Important:** Integrate sticker reset into `goTo()`, NOT as a separate function — duplicate `function` declarations break JavaScript silently.

## Skill Boxes (horizontal list with name + description)

For lists where each entry has a **title** and an **explanation** — not as bullet points but as individual boxes:

```css
.skill-boxes { width: 100%; display: flex; flex-direction: column; gap: var(--unit-10); }
.skill-box {
  display: flex; align-items: baseline; gap: var(--unit-20);
  background: var(--builders-color-blue-100);
  border-left: 3px solid var(--builders-color-blue-700);
  border-radius: 0 4px 4px 0;
  padding: var(--unit-10) var(--unit-20);
}
.skill-box-name {
  font-family: 'GjensidigeSans', system-ui, sans-serif;
  font-weight: 700; color: var(--builders-color-blue-700);
  min-width: clamp(160px, 17vw, 220px); flex-shrink: 0;
  font-size: var(--font-text-body);
}
.skill-box-desc { color: var(--muted); font-size: var(--font-text-body); }
```

## Framework Slide (tiered categories)

For frameworks with 3 levels/categories — as stacked horizontal bands:
- Level 1 (low): grey border + grey background
- Level 2 (medium): blue-100 border + blue-100 background
- Level 3 (high/important): blue-700 border + blue-100 background, bold text
- Each level has a colored dot as a visual marker
- Border radius: `0` (non-interactive display elements)

```css
.band { display: flex; align-items: center; gap: var(--unit-30); padding: var(--unit-20) var(--unit-30); }
.band-low    { background: #F2F2F7; border-left: 5px solid #C8C8D8; }
.band-medium { background: var(--builders-color-blue-100); border-left: 5px solid var(--builders-color-blue-600); }
.band-high   { background: var(--builders-color-blue-100); border-left: 5px solid var(--builders-color-blue-700); font-weight: 700; }
```

## Deep Dive Slide (left first, right revealed on click)

For slides with a left/right split where the right side appears only on click:

```css
.dv-right {
  opacity: 0; transform: translateX(24px);
  transition: opacity 450ms var(--ease-soft), transform 450ms var(--ease-soft);
  pointer-events: none;
}
.dv-right.revealed { opacity: 1; transform: translateX(0); pointer-events: all; }
```

```javascript
const dvRevealed = {}; // { 'slide-id': false }
// On click: first reveal the right side, then on second click advance
document.addEventListener('click', () => {
  const id = slides[current].id;
  if (id in dvRevealed && !dvRevealed[id]) {
    dvRevealed[id] = true;
    document.querySelector(`#${id} .dv-right`).classList.add('revealed');
    return; // do not navigate forward
  }
  goNext();
});
```

## Interaction Slide (audience question)

- No label chip
- Large centered question in `GjensidigeDisplay`, font size `var(--font-title-3)`, line-height 120%
- Small italic speaker note below in `GjensidigeSans`, font size `var(--font-text-small)`
- Text colour: `var(--builders-color-blue-700)`
- No quotation marks (these are questions to the audience, not quotes)
- Optional: subtlePulse animation

## iframe Embed Slide (e.g. interactive canvas)

- Label chip at top as a narrow bar
- iframe fills the rest of the slide
- Click-to-advance disabled when slide is active (iframe captures clicks)
- Instead: "Next" button outside the iframe

```html
<div class="slide" id="slide-canvas">
  <div class="canvas-topbar">
    <span class="label-chip">CANVAS</span>
  </div>
  <iframe src="..." sandbox="allow-scripts allow-same-origin"></iframe>
  <button class="canvas-next-btn" onclick="goNext()">Next &rarr;</button>
</div>
```

```css
.canvas-next-btn {
  font-family: 'GjensidigeSans', system-ui, sans-serif;
  font-weight: 500;
  font-size: var(--font-text-body);
  background: var(--builders-color-blue-700); color: var(--white);
  border: none; border-radius: 4px;
  padding: var(--unit-10) var(--unit-20); cursor: pointer;
  transition: background 150ms var(--ease-snappy);
}
.canvas-next-btn:hover { background: var(--builders-color-blue-600); }
```

```javascript
// Disable click-to-advance on iframe slide:
document.addEventListener('click', (e) => {
  if (slides[current].id === 'slide-canvas') return;
  goNext();
});
```

## Ghost Numbers (decorative background numbers)

For numbering that doubles as a visual element:

```css
.ghost-num {
  position: absolute;
  font-family: 'GjensidigeDisplay', system-ui, sans-serif;
  font-size: clamp(8rem, 18vw, 16rem);
  color: var(--builders-color-blue-700);
  opacity: 0.04;
  pointer-events: none;
  user-select: none;
  line-height: 1;
}
```
