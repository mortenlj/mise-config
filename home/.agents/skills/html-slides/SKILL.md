---
name: html-slides
description: Design branded HTML presentations with expressive editorial layouts, approved images, animated diagrams and charts, progressive builds, and cinematic transitions using the bundled Gjensidige slide tool. Use ONLY when the user explicitly wants HTML slides, a web presentation, browser-viewable, animated HTML, or interactive web slides. For PowerPoint (.pptx) requests, or decks/presentations/lysbilder WITHOUT a specified format, use powerpoint-gjensidige instead — that is the default for Gjensidige decks.
---

# Gjensidige HTML slides

Act as a presentation designer, not a bullet-point formatter. Turn the user's
content into a visual narrative: choose a concept, vary composition and scale,
select meaningful imagery, and choreograph the explanation. Keep the final state
of every slide readable without motion. The renderer enforces structural rules;
verify semantic relevance, licensing, readability, and brand usage yourself.

Read `references/CREATIVE_PLAYBOOK.md` before designing an expressive or animated
deck. Read `references/MEDIA.md` when choosing or importing photos, screenshots,
symbols, diagrams, or video. Use `references/DECK_FORMAT.md` for model details.

## The tool

Everything is bundled with this skill: the CLI is `scripts/slides.mjs` next to this
SKILL.md, the brand assets are in `assets/`, and the deck format specification is in
`references/DECK_FORMAT.md` (+ `deck.schema.json`). Requires only Node >= 18, no
dependencies; identical behaviour on macOS, Windows and Linux.

All commands: `node <path-to-this-skill>/scripts/slides.mjs <command> ...`
(quote the path on Windows if it contains spaces)

**Decks are created in the CURRENT working directory** (`./decks/<name>/`), never
inside the skill folder. Run commands from the folder where the user wants their
deck. (Advanced: `GJ_SLIDES_OUT` overrides the output directory.)

## The commands

Run `help` for full flags, `list-assets` for illustration slugs and colours. Every
mutating command re-renders `decks/<name>/index.html` automatically.

- `create-deck <name> --title ... [--subtitle --author --date --eyebrow --background --accent]` — kebab-case name; creates deck + title slide
- `add-slide <deck> --layout title|section|content|two-column|image|quote|stat|closing` + content flags
- `update-slide <deck> <n> ...` / `remove-slide` / `move-slide` / `list-slides`
- `set-theme <deck> --background <primary> --accent <family>` — deck-wide colours
- `set-logo <deck> --variant auto|blue|yellow|none [--slide N]`
- `render <deck> [--embed]` — `--embed` produces a single self-contained HTML file; use it whenever the deck will be shared/moved (the default output references assets by relative path)
- `showcase [name] [--embed]` — generate the reference deck in the user's working directory; use it to inspect the available visual and motion vocabulary
- `import-media <deck> --id ... --file ... --alt ... --source ... --rights ...` — copy an approved image or video into the deck; never hotlink a login-protected library
- `gallery [--deck <name>] [--search ...]` — generate a visual contact sheet of bundled illustrations and deck-local media; open it before selecting assets
- `list-assets [--deck <name>] [--search ...]` — search descriptions and theme tags

Add these flags to `add-slide` / `update-slide`:

- `--composition default|editorial|statement|spotlight|cards|process|data` — visual treatment, independent of the semantic layout intent
- `--motion none|reveal|rise|focus|draw` — element choreography; default is none unless set on `create-deck`
- `--transition cut|fade|push|wipe` — slide entrance; also available on `create-deck`
- `--build true` — advance through cards, process steps, chart rows, or bullets before changing slides
- `--media <id>` — use a deck-local asset instead of an illustration
- `--items "Title::Description;;Title::Description"` — 2–5 cards/process steps
- `--series "Label::42;;Other::85"` — 1–6 non-negative data points

Use the same media asset on adjacent slides to carry it between compositions with
an automatic position/scale transition. Do not duplicate the file under another id.

Bullets/paragraphs are separated with `;;`. Text supports `**bold**` and `_italic_`.

## Brand rules

- Backgrounds: only the 5 primary colours — `darkBlue` (default), `logoBlue`,
  `yellow`, `white`, `purple`. Secondary colours are accents/text only.
- Logo colour is picked automatically per background (`auto`); don't override unless
  asked.
- Illustrations are chosen by theme slug (see `list-assets --type illustrations`).
  Pick one whose theme matches the slide content; if none matches, use no
  illustration.
- Preserve official illustration proportions, colours, and complete scenes. Animate
  their container, not the artwork's internals. Do not invent official symbols or
  logo animations. Use original diagrams to explain a process instead.
- Use only approved/user-authorised photography. Record its rights and source on
  import; permissions are declarations, not automatically verified. Keep photos in
  contained panels; do not assume full-bleed or overlays are brand-approved.
- `--animated-logo` embeds a video instead of an illustration. Three variants:
  - bare flag / `kundeutbytte` — the customer-dividend symbol; only for
    savings/dividend/financial-results content, at most once per deck.
  - `outro-short` / `outro-long` — the brand watchman sign-off animation.
    **Closing slide only**, any topic, purely optional; ask the user or default to
    omitting it. Pick one length, never both. Don't offer it on other layouts.

## Workflow

1. Establish audience, outcome, and delivery mode. Choose a visual concept and
   storyboard the argument. Default to restrained motion for routine updates;
   choose showcase-level choreography when the user asks for an impressive deck.
2. Plan two or three signature moments with quieter slides between. Use one main
   idea per slide. Inspect the asset gallery and import authorised local media.
3. Build with the CLI. Keep layout intents meaningful, then vary `composition`.
   For richer content, edit the generated `deck.json` and run `render`; do not
   hand-patch generated HTML or insert arbitrary JavaScript.
4. Review **every slide and every progressive build** in a browser. Check reading
   order, clipping, image quality, contrast, keyboard navigation, back, replay,
   reduced motion (M), and complete print states. Never imply verification you
   could not perform. Revise any slide that needs animation to hide a weak layout.
5. Finish with `render <deck> --embed` for sharing. Warn if video makes the HTML
   large; a folder export must include local media and referenced brand assets.

Player: arrows/space advance builds; R replays; M toggles motion; Home/End jump;
horizontal swipes navigate on touch devices. Controls remain visible. Motion-off
does not remove progressive builds; print always shows every item. Content videos
are explicitly played through their native controls, never auto-started.

## The deck model

`decks/<name>/deck.json` is the deck's content model, specified in
`references/DECK_FORMAT.md` (+ `deck.schema.json`): slides carry format-independent
layout intents (title, section, content, stat, quote, …), so a deck's structure and
formatting conventions stay consistent with Gjensidige presentations in other
formats. Consult the spec when you need field details beyond the commands above.

## Assets

Asset documentation: `assets/ASSETS.md` (human) and `assets/registry.json` (machine).
**Never modify the skill folder when building decks for a user.**

When the user wants to CONTRIBUTE an asset (e.g. "add this illustration to the slide
tool"), follow `CONTRIBUTING.md` next to this SKILL.md — it is the step-by-step
guide with a worked example. In short: clone `gjensidige/skills` (never edit an
installed copy), add the file under `assets/`, register it in `assets/registry.json`
(for illustrations: slug, path, panel colour from the SVG's background rect, theme
keywords), add the row in `assets/ASSETS.md`, verify with `list-assets` plus one
test slide, and open a PR.
