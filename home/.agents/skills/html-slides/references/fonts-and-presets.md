# Fonts and Design Presets

Detailed font setup and design preset configuration for HTML slides.

## Font-face Declarations

### Option A: Base64-embedded (fully self-contained)

Convert each `.woff2` file to base64 and embed directly in the HTML:

```html
<style>
@font-face {
  font-family: 'GjensidigeDisplay';
  src: url(data:font/woff2;base64,/* paste base64 here */) format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'GjensidigeSans';
  src: url(data:font/woff2;base64,/* paste base64 here */) format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'GjensidigeSans';
  src: url(data:font/woff2;base64,/* paste base64 here */) format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'GjensidigeSans';
  src: url(data:font/woff2;base64,/* paste base64 here */) format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
</style>
```

To convert a `.woff2` file to base64, run:
```bash
base64 -i GjensidigeDisplay-Regular.woff2 | tr -d '\n'
```

### Option B: Relative file path

Place `.woff2` files next to the HTML file and reference them:

```css
@font-face {
  font-family: 'GjensidigeDisplay';
  src: url('./fonts/GjensidigeDisplay-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
/* ... same pattern for GjensidigeSans Regular/Medium/Bold */
```

### Fallback

Always declare fallback fonts in case Gjensidige fonts are unavailable:

```css
body {
  font-family: 'GjensidigeSans', system-ui, -apple-system, sans-serif;
}
h1, h2, h3, .title {
  font-family: 'GjensidigeDisplay', system-ui, -apple-system, sans-serif;
}
```

## Gjensidige Preset — Full CSS

```css
:root {
  /* Primary: Knowledgeable Blue — foundational, fills, typography */
  --builders-color-blue-700: #090C33;
  --builders-color-blue-600: #1B1F4B;
  --builders-color-blue-100: #E8E9F5;

  /* CTA: Visionary Purple — call to action, sparingly */
  --builders-color-purple-700: #6200EE;
  --builders-color-purple-600: #4B00B5;

  /* Active: Optimistic Yellow — highlights, active elements */
  --builders-color-yellow-300: #FFC800;
  --builders-color-yellow-200: #FFD54F;
  --builders-color-yellow-100: #FFF3C4;

  /* Neutral */
  --white: #FFFFFF;
  --muted: #555555;
  --text: var(--builders-color-blue-700);
}
```

Fonts:
```css
body {
  font-family: 'GjensidigeSans', system-ui, -apple-system, sans-serif;
  font-size: var(--font-text-body);
  line-height: 1.5;
}
h1, h2, h3, .title {
  font-family: 'GjensidigeDisplay', system-ui, -apple-system, sans-serif;
  line-height: 1.2;
}
```
