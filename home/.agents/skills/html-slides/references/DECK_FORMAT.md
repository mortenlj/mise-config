# The Gjensidige deck format (`deck.json`)

## Contents
- Architecture and layout intents
- Field reference
- Brand rules
- HTML presentation layer
- Deck-local asset registry

## Architecture

A presentation at Gjensidige is three separable layers:

1. **Brand truth** — colours, fonts, logos, illustrations and their usage rules.
   Lives next to this spec as data: `../assets/registry.json` (colours, logos, fonts,
   illustrations — all in one machine-readable manifest).
2. **Content** — what the deck says: an ordered list of slides, each with an
   *intent* layout and text fields. That is `deck.json`, specified here. Nothing in
   it is HTML- or PowerPoint-specific.
3. **Renderer** — the format-specific part. Today there are two:
   - **HTML**: `../scripts/slides.mjs` renders `deck.json` directly.
   - **PowerPoint**: the sibling `powerpoint-gjensidige` skill in this repository
     builds the same content on the official template. Its layouts are matched to
     the intents below by auditing the template, never by hardcoded index.

Any new output format (Google Slides, PDF-first, …) should be a new renderer over
this same model — not a new content format.

Machine-readable schema: [`deck.schema.json`](deck.schema.json).

## Layout intents

| intent | meaning | HTML renderer | PowerPoint mapping (by audit) |
|---|---|---|---|
| `title` | deck opener: title, subtitle, author, date | title layout | Cover page layout |
| `section` | chapter divider, auto-numbered | section layout | Section/divider layout |
| `content` | heading + bullets or paragraphs | content layout | Title-and-bullets layout |
| `two-column` | two titled columns of text/bullets | two-column layout | Two-column layout |
| `image` | illustration-led slide with short text | image layout | Picture/content layout |
| `quote` | one quotation with attribution | quote layout | Lead-text/statement layout |
| `stat` | one big number with a label | stat layout | Emphasised-number treatment |
| `closing` | thank-you/contact slide | closing layout | Closing/back-cover layout |

## Field reference

Deck level: `name` (kebab-case id), `title`, `footerText`, `lang`,
`theme.background` (one of the five primary colours: `darkBlue`, `logoBlue`,
`yellow`, `white`, `purple`), `theme.accent` (secondary colour family),
`theme.footer` (bool), `slides[]`.

Slide level (all optional except `layout`): `title`, `subtitle`, `eyebrow`, `body`,
`author`, `date`, `bullets[]`, `left-title`, `left-body`, `left-bullets[]`,
`right-title`, `right-body`, `right-bullets[]`, `quote`, `attribution`, `stat`,
`stat-label`, `illustration` (slug from `../assets/registry.json`), `image-side`
(`left`|`right`), `background` / `accent` (per-slide theme override), `logo`
(`auto`|`blue`|`yellow`|`none`), `animatedLogo` (legacy bool or variant string;
set via `--animated-logo`; see below), `notes` (speaker notes).

Text conventions, all renderers: `**bold**`, `_italic_`; `;;` separates bullets or
paragraphs when a field arrives as one string. Norwegian text keeps æ, ø, å intact.

## Brand rules that bind every renderer

- Slide backgrounds come only from the five primary colours; secondary colours are
  accents and text only.
- Logo colour follows the background: yellow on dark, blue on light (`auto`).
- Fonts: Gjensidige Display for headlines and big numbers, Type for body, Label for
  eyebrows/tags (Type for footers). In PowerPoint these are inherited from the template; in HTML
  they are embedded from `assets/fonts/`.

## HTML presentation layer

Existing decks remain static by default. `html` contains optional renderer hints;
other renderers may ignore them without losing the underlying slide content.

Deck: `html.motion` = `none|reveal|rise|focus|draw` (default `none`),
`html.transition` = `cut|fade|push|wipe` (default `cut`).

Slide: override `html.motion` and `html.transition`; choose
`html.composition` = `default|editorial|statement|spotlight|cards|process|data`;
set `html.build: true` to step through visual items, chart rows, or bullets.
Quotes, closing slides, and animated logos use the `default` composition.
Editorial/spotlight require media or an illustration. The CLI writes these fields
from `--composition`, `--motion`, `--transition`, and `--build`.

Format-independent additions:
- `items: [{title, body?}]`: content for cards/process (2–5 when used there).
- `series: [{label, value}]`: data for simple comparisons (1–6 finite,
  non-negative values when using `data`). Put units/source in normal text.
- `media: "asset-id"`: reference a deck-local entry in `assets` instead of a
  bundled `illustration` or `animatedLogo`. Choose only one visual source.

```json
{
  "layout": "content",
  "title": "From information to understanding",
  "items": [
    { "title": "Gather", "body": "Bring evidence together." },
    { "title": "Review", "body": "Keep judgement in human hands." },
    { "title": "Explain", "body": "Make the reasoning visible." }
  ],
  "html": { "composition": "process", "motion": "reveal", "build": true }
}
```

The same media id or illustration slug on adjacent slides automatically carries
its visual container across the new positions/sizes. Official SVG internals are
not modified. Motion-off suppresses movement but preserves presenter-driven builds.
The URL records slide/build as `#4.2`. Back reverses the build before leaving the
slide; arriving from the next slide shows the previous slide's complete state.
Replay resets the current slide to its first build. Print always shows all builds.

## Deck-local asset registry

Deck `assets` is an object keyed by kebab-case ids. Import via `import-media`;
files and posters live under that deck's `media/` folder, never at remote URLs.

```json
{
  "customer-context": {
    "file": "media/customer-context.jpg",
    "kind": "image",
    "alt": "A customer and adviser reviewing a document",
    "source": "Approved library export, reference 123",
    "rights": "Approved for this internal presentation",
    "themes": ["customers", "advice"],
    "credit": "Photo: approved credit",
    "cropAllowed": false,
    "focal": [50, 50]
  }
}
```

Required metadata: `file`, `kind` (`image|video`), `alt`, `source`, `rights`.
Optional: `credit`, `themes` (strings), `cropAllowed` (default false), `focal`
([x,y] percentages), `expires` (YYYY-MM-DD), `poster` (required for video).
Rights are supplied by the importer, not verified by the tool. Expired assets,
unknown ids, escaping file paths, and active/external SVG dependencies are rejected.
See `MEDIA.md` for selection and licensing, `CREATIVE_PLAYBOOK.md` for art direction.

`animatedLogo` accepts legacy booleans or `kundeutbytte|outro-short|outro-long`.
Use at most one per deck; outros require `closing`. The renderer checks structure,
not whether the topic genuinely qualifies for a customer-dividend animation.
Bullets in stored JSON are arrays; the CLI converts `;;`-separated strings.
