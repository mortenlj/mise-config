# Visual assets and photography

## Find the right visual

Start with `gallery` to inspect the bundled illustrations. Use
`gallery --deck <name>` to include the deck's own images and video posters.
Filter with `--search <text>` and `--type illustration|image|video`. Galleries
contain image previews and metadata, not just filenames; they are generated
artifacts in the output directory, never new files in the installed skill.

Choose an illustration by subject. Choose a photo by **subject, emotional tone,
composition, and relevance to the audience**. Prefer authentic everyday contexts
to generic handshake/robot imagery. Do not use a beautiful but misleading image.
Mix photography, typography, diagrams, and data deliberately; extra illustrations
alone will not fix repetitive composition.

Use the official Brand Center when access is available. The public Builders page
links to libraries for photos, illustrations, symbols, and infographics:
https://www.gjensidige.builders/brand-identity

If authentication blocks access, tell the user and request an approved export or
user-supplied media. Do not scrape another user's session, guess private asset
URLs, or substitute web-search images with unknown rights. Do not claim assets
have been brand-approved just because they were imported successfully.

## Import deck-local media

```sh
node <skill>/scripts/slides.mjs import-media my-deck \
  --id customer-context --file /path/to/approved-photo.jpg \
  --alt "A customer and adviser reviewing a document" \
  --source "Approved brand-library export, asset reference 123" \
  --rights "Approved for this internal presentation" \
  --credit "Photo: approved credit" --tags customers,people,advice

node <skill>/scripts/slides.mjs update-slide my-deck 1 \
  --media customer-context --composition editorial --motion reveal
```

Supported: SVG, PNG, JPEG, WebP, AVIF, GIF, MP4, WebM. Prefer static raster images
or SVGs for predictable accessibility; avoid animated GIFs because the player
cannot pause their internal animation. Local SVGs must be inactive and
self-contained. Scripts, foreign objects, and external dependencies are rejected.
The renderer treats SVGs as images, not injected DOM.

`import-media` copies the file into `decks/<name>/media/` and registers it in the
deck's `assets` object. It never modifies the shared registry or overwrites an
existing id/file. Keep reusable official assets in the shared skill only through
the contribution workflow; keep one-off screenshots and photos with the deck.

## Rights, framing, and metadata

Supply meaningful `--alt`, `--source`, and `--rights` on every import. These are
your declarations, not a licence validation service. Preserve required
`--credit`; it is rendered below the image. Use `--expires YYYY-MM-DD` for
time-limited material; expired assets block rendering. Confirm permission before
including personal, confidential, customer, or restricted material in a shared deck.

Default framing preserves the entire image. Only supply `--allow-crop` if the
asset's usage rules allow cropping. `--focal 65,40` records the subject position
as x/y percentages. The editorial composition uses cover-fit for crop-permitted
media; spotlight and standard layouts keep the complete image. Official bundled
illustrations remain proportionally contained and are never cropped or recoloured.
The tool does not add photo overlays or full-bleed treatments without approved rules.

For a more useful collection, supply `--tags` for subject and mood. The registry
also supports `focal`, `cropAllowed`, `credit`, `source`, `rights`, and `expires`.
Inspect the gallery rather than assuming a text tag guarantees a suitable crop.

## Video and sharing

Import video with `--poster /path/to/still.png`. The poster is copied with it and
used for print and motion-off states. Content video uses native controls and does
not auto-play. Navigation pauses and resets videos; hidden tabs pause playback.
Only the existing optional official logo animations autoplay on their active slide.
Their still fallback is the static logo, not a newly invented brand animation.

Run `render <deck> --embed` for one offline HTML file including fonts, images,
posters, and video. Large video creates large HTML; the CLI warns above 15 MiB.
For a folder export, preserve all referenced files and their relative positions:
the deck's JSON/media folder alone does not include shared brand fonts/assets.
Rights must permit redistribution in either format. No runtime network access is
needed and no authenticated Brand Center links are used in rendered slides.
