// Original synthetic UI: no customer data, stock imagery, or external resources.
export const DEMO_SCREEN = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
<rect width="1200" height="900" rx="24" fill="#FFFFFF"/>
<rect width="1200" height="90" rx="24" fill="#090C33"/>
<circle cx="44" cy="44" r="9" fill="#F4FFAF"/><circle cx="76" cy="44" r="9" fill="#87ECF5"/>
<g font-family="Arial,sans-serif" fill="#090C33">
<text x="54" y="166" font-size="36" font-weight="bold">A clearer path to resolution</text>
<text x="54" y="214" font-size="22">Synthetic interface · demonstration only</text>
<rect x="54" y="265" width="1092" height="132" rx="16" fill="#F2F4FA"/>
<text x="85" y="310" font-size="20">CLAIM OVERVIEW</text>
<text x="85" y="360" font-size="32">Documents ready for review</text>
<rect x="54" y="433" width="520" height="340" rx="16" fill="#F2EEF7"/>
<text x="85" y="485" font-size="24">Relevant information</text>
<g fill="#BEC0D7"><rect x="85" y="525" width="385" height="14" rx="7"/><rect x="85" y="564" width="320" height="14" rx="7"/><rect x="85" y="603" width="365" height="14" rx="7"/></g>
<rect x="85" y="667" width="270" height="54" rx="10" fill="#6545BF"/>
<text x="114" y="702" font-size="20" fill="white">Review evidence</text>
<rect x="610" y="433" width="536" height="340" rx="16" fill="#090C33"/>
<text x="645" y="485" font-size="24" fill="white">Human judgement stays central</text>
<path d="M660 690 L765 610 L865 650 L1095 540" fill="none" stroke="#F4FFAF" stroke-width="8" stroke-linecap="round"/>
<g fill="#87ECF5"><circle cx="660" cy="690" r="10"/><circle cx="765" cy="610" r="10"/><circle cx="865" cy="650" r="10"/><circle cx="1095" cy="540" r="10"/></g>
<text x="54" y="840" font-size="19">Illustrative content, not a production application or measured outcome.</text>
</g></svg>`;

export function showcaseDeck(name) {
  return {
    name, title: 'Illuminate what matters', lang: 'en',
    footerText: 'HTML slides · creative showcase · illustrative content',
    theme: { background: 'darkBlue', accent: 'yellow', footer: true },
    html: { motion: 'rise', transition: 'fade' },
    slides: [
      { layout: 'title', title: 'Less noise.\nMore meaning.', eyebrow: 'A new presentation vocabulary', subtitle: 'A showcase of composition, purposeful motion, and visual storytelling.', illustration: 'ai', html: { composition: 'editorial', motion: 'reveal' } },
      { layout: 'content', title: 'Do not decorate the story.\nReveal it.', body: 'Make the important thing impossible to miss.', background: 'yellow', html: { composition: 'statement', motion: 'focus' } },
      { layout: 'content', title: 'Three ingredients.\nOne clear idea.', items: [
        { title: 'Human context', body: 'Choose imagery that connects the subject to everyday life.' },
        { title: 'Visual clarity', body: 'Turn complexity into a structure the audience can see.' },
        { title: 'Purposeful motion', body: 'Let each reveal answer the next natural question.' },
      ], html: { composition: 'cards', build: true } },
      { layout: 'content', title: 'Build the explanation,\nnot the bullet list.', subtitle: 'Advance to reveal each step. Go back to revisit the reasoning.', items: [
        { title: 'Understand', body: 'Start with the customer and the question.' },
        { title: 'Connect', body: 'Bring the relevant information together.' },
        { title: 'Clarify', body: 'Make evidence and uncertainty visible.' },
        { title: 'Decide', body: 'Keep human judgement in control.' },
      ], html: { composition: 'process', motion: 'reveal', build: true } },
      { layout: 'content', title: 'Make the comparison visible.', body: 'Illustrative values only — not measured performance.', series: [
        { label: 'Starting point', value: 32 }, { label: 'Clearer structure', value: 58 }, { label: 'Connected story', value: 86 },
      ], background: 'white', accent: 'purple', html: { composition: 'data', motion: 'draw', build: true } },
      { layout: 'image', title: 'Let the product\ntake the stage.', body: 'Use your own screenshots, diagrams, photos, and recordings. Keep them local, credited, and portable.', media: 'demo-interface', html: { composition: 'spotlight', motion: 'focus' } },
      { layout: 'image', title: 'Keep the\nvisual thread.', body: 'The same image carries across slides, connecting one thought to the next without losing context.', media: 'demo-interface', html: { composition: 'editorial', motion: 'rise' } },
      { layout: 'image', title: 'Choose the visual\nfor its meaning.', body: 'Use an official illustration when its subject fits. Use an approved photo when human context is more important.', illustration: 'secure-lives', background: 'purple', html: { composition: 'editorial', motion: 'reveal' } },
      { layout: 'quote', quote: 'The best effect is understanding.', attribution: 'Creative principle for this tool — not an official brand quotation', html: { motion: 'focus' } },
      { layout: 'content', title: 'Keep the ambition.\nLose the friction.', bullets: ['Offline HTML, with fonts and media included.', 'Keyboard controls, touch swipes, and replay.', 'Reduced-motion and complete print states.'], html: { build: true, motion: 'rise' } },
      { layout: 'closing', title: 'Make it matter.', body: 'Start with a story. Choose a visual concept. Choreograph the reveal.', background: 'yellow', html: { motion: 'reveal' } },
    ],
  };
}
