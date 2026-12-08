# Art direction and motion

## Contents
- Concept and rhythm
- Composition vocabulary
- Motion vocabulary
- Worked choreography
- Quality gate

## Concept and rhythm

Design a sequence, not a stack of templates. State the deck's promise in one
sentence. Choose a visual metaphor only when it clarifies the subject: a path for
a journey, connected steps for a process, a changing scale for a broader view.

Use three levels of intensity:
- **Quiet:** clear typography, useful imagery, cuts or subtle entrances. Prefer for
  operational updates, sensitive subjects, and dense explanations.
- **Expressive:** alternate editorial imagery, statements, flows, and data. Use
  staged reveals when they support the presenter.
- **Showcase:** design 2–3 memorable sequences; use shared imagery across slides,
  confident typography, and deliberate transitions. Let other slides breathe.

Do not force all three levels into every deck. Do not use the same composition
three times in succession unless repetition is part of the argument. Choose
contrast in scale, whitespace, image/text balance, and pacing—not random colours.

The public identity case study describes bold editorial layouts, warm imagery,
functional illustration, and “Illuminate what matters” (Neue). The public motion
case study describes light and a calm Scandinavian cinematic character (Join
Forces). Treat those as inspiration, not a complete or current brand manual:
- https://neue.no/work/gjensidige/
- https://joinforces.tv/works/gjensidige/

The recipes and timings below are this tool's creative conventions, **not official
Gjensidige motion rules**. Consult current approved guidance when available.

## Composition vocabulary

| Composition | Use for | Content budget |
|---|---|---|
| `editorial` | Human context, topic opener, explanatory image | Short headline, one paragraph, meaningful image |
| `statement` | A turning point or takeaway | Roughly 6–14 words, optional short supporting line |
| `spotlight` | Product screenshot, diagram, detailed visual | Short heading and 1–2 sentences; image is the hero |
| `cards` | Pillars, options, principles | 2–5 items; prefer 3; short titles and one sentence each |
| `process` | Journey, pipeline, progression | 2–5 steps; action-oriented titles |
| `data` | Comparing a small set of values | 1–6 non-negative bars; explain units and data source |
| `default` | Standard title, quote, stat, two-column, closing | Use the semantic layout's existing structure |

These are compositional primitives, not a mandate to exhaust all choices. Use
newlines in headings for deliberate line breaks. Avoid shrinking text to fit.
Split an overloaded argument into a sequence. Cards and process steps become
hard to read when every description is a paragraph.

For bespoke sequences, combine these primitives through `deck.json`. Keep
content in normal text, `items`, and `series`; put rendering choices in `html`.
Use original SVG diagrams as local media when a specialised visual is needed.
Do not bypass the renderer with arbitrary injected HTML/CSS/JavaScript. Extend
the source skill through a reviewed change if a genuinely new primitive is needed.

## Motion vocabulary

Choose the **reason** before choosing the effect:
- **Reveal:** uncover the answer or key phrase (`reveal`).
- **Build:** explain one step, relationship, or chart comparison at a time
  (`build: true`). Let the presenter advance; never time important text away.
- **Connect:** reuse the same media id on consecutive slides. Its container moves
  and scales between compositions, maintaining the visual thread.
- **Reframe:** move a visual between `editorial` and `spotlight`; shift emphasis
  from narrative context to the image without altering official artwork.
- **Emphasise:** use `focus` on one important statement or statistic.
- **Draw:** grow bars from the baseline (`draw`); do not imply values are changing.

`rise` gives a restrained upward entrance; `reveal` unmasks content; `focus`
combines opacity and a small scale change; `draw` grows chart bars/rules and uses
a restrained entrance elsewhere. The runtime sequences entrances at approximately
550 ms (700 ms for focus), with a short capped stagger. Shared-media moves use
750 ms. Use a single dominant motion idea per slide.

Transitions: `cut` is the neutral default; `fade` connects related scenes gently;
`push` gives a sense of progression; `wipe` is a stronger chapter-level reveal.
Avoid assigning a different transition to each slide. Element motion and slide
transition are independent: set both to `none`/`cut` for a completely static deck.

Avoid spinning objects, bouncing text, repeated logo stings, endless ambient
movement, excessive stagger, or kinetic effects on long passages. Do not simulate
evidence: label illustrative numbers, interfaces, testimonials, and scenarios.

## Worked choreography

**“A clearer claims journey”**
1. Establish the customer context with an approved photo in `editorial`.
2. Cut to a concise `statement`: the problem the team is solving.
3. Build a `process` with 3–4 meaningful steps, one click per step.
4. Show the real interface in `spotlight`; keep explanations outside the screenshot.
5. Reuse the same media id in `editorial` on the next slide. Let its movement
   preserve context while explaining the result.
6. Build a `data` comparison with a cited source and honest units, or explicitly
   label the figures as illustrative. Finish with a quiet takeaway.

Run `showcase <name> --embed` for an executable reference. Its synthetic interface
and illustrative values are demonstrations, not company facts. Replace the story,
not just the headline, when adapting it to a user's content.

## Quality gate

- Can the audience identify the main point in three seconds?
- Does each image serve a specific idea? Are rights and any required credits clear?
- Does the final frame work as a still? Are all labels and sources legible?
- Does every build appear in a sensible order? Can back/replay recover the state?
- Is the pace controlled by the presenter rather than text auto-advance?
- Does the slide work with reduced motion, touch controls, and print?
- Are there two or three memorable moments rather than effects everywhere?
- Have you actually opened every slide, not just inspected its JSON?
