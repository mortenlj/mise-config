export const COMPOSITIONS = ['default', 'editorial', 'statement', 'spotlight', 'cards', 'process', 'data'];
export const MOTIONS = ['none', 'reveal', 'rise', 'focus', 'draw'];
export const TRANSITIONS = ['cut', 'fade', 'push', 'wipe'];

export function validatePresentation(deck) {
  if (deck.html !== undefined && (!deck.html || typeof deck.html !== 'object' || Array.isArray(deck.html))) throw new Error('deck.html must be an object.');
  if (deck.html?.motion !== undefined && !MOTIONS.includes(deck.html.motion)) throw new Error('Unknown deck motion preset.');
  if (deck.html?.transition !== undefined && !TRANSITIONS.includes(deck.html.transition)) throw new Error('Unknown deck transition.');
  for (const [index, slide] of deck.slides.entries()) {
    const h = slide.html || {};
    if (slide.html !== undefined && (typeof slide.html !== 'object' || Array.isArray(slide.html) || slide.html === null)) throw new Error(`Slide ${index + 1}: html must be an object.`);
    if (h.composition !== undefined && !COMPOSITIONS.includes(h.composition)) throw new Error(`Slide ${index + 1}: unknown composition.`);
    if (h.motion !== undefined && !MOTIONS.includes(h.motion)) throw new Error(`Slide ${index + 1}: unknown motion preset.`);
    if (h.transition !== undefined && !TRANSITIONS.includes(h.transition)) throw new Error(`Slide ${index + 1}: unknown transition.`);
    if (h.build !== undefined && typeof h.build !== 'boolean') throw new Error(`Slide ${index + 1}: build must be boolean.`);
    if (['cards', 'process'].includes(h.composition) && (!Array.isArray(slide.items) || slide.items.length < 2 || slide.items.length > 5)) throw new Error(`Slide ${index + 1}: ${h.composition} requires 2–5 items.`);
    if (slide.items !== undefined && (!Array.isArray(slide.items) || slide.items.some((item) => !item || typeof item.title !== 'string' || (item.body !== undefined && typeof item.body !== 'string')))) throw new Error(`Slide ${index + 1}: items require title and optional body strings.`);
    if (h.composition === 'data' && (!Array.isArray(slide.series) || slide.series.length < 1 || slide.series.length > 6)) throw new Error(`Slide ${index + 1}: data requires 1–6 series entries.`);
    if (slide.series !== undefined && (!Array.isArray(slide.series) || slide.series.some((item) => !item || typeof item.label !== 'string' || typeof item.value !== 'number' || !Number.isFinite(item.value) || item.value < 0))) throw new Error(`Slide ${index + 1}: series require labels and finite, non-negative values.`);
    if (h.composition && h.composition !== 'default' && (slide.animatedLogo || ['quote', 'closing'].includes(slide.layout))) throw new Error(`Slide ${index + 1}: use the default composition for quotes, closing slides, and animated logos.`);
    if (['editorial', 'spotlight'].includes(h.composition) && !slide.media && !slide.illustration) throw new Error(`Slide ${index + 1}: ${h.composition} requires media or an illustration.`);
  }
}

export function compose(slide, media, rich, bodyHtml, bulletList) {
  const composition = slide.html?.composition || 'default';
  if (composition === 'default') return null;
  const heading = `${slide.eyebrow ? `<div class="eyebrow">${rich(slide.eyebrow)}</div>` : ''}<h1>${rich(slide.title || '')}</h1>`;
  const copy = `${slide.subtitle ? `<p class="subtitle">${rich(slide.subtitle)}</p>` : ''}${slide.body ? `<div class="body">${bodyHtml(slide.body)}</div>` : ''}${slide.bullets ? bulletList(slide.bullets) : ''}`;
  if (['editorial', 'spotlight'].includes(composition)) return `<div class="composition c-${composition}"><div class="text">${heading}${copy}</div><div class="media">${media}</div></div>`;
  if (composition === 'statement') return `<div class="composition c-statement">${heading}${copy}</div>`;
  if (['cards', 'process'].includes(composition)) return `<div class="composition c-${composition}">${heading}${copy}<ol class="visual-items">${slide.items.map((item, index) => `<li class="visual-item"><span class="item-no">${String(index + 1).padStart(2, '0')}</span><h3>${rich(item.title)}</h3>${item.body ? `<p>${rich(item.body)}</p>` : ''}</li>`).join('')}</ol></div>`;
  if (composition === 'data') {
    const max = Math.max(1, ...slide.series.map((item) => item.value));
    return `<div class="composition c-data">${heading}${copy}<div class="chart" role="group" aria-label="Data comparison">${slide.series.map((item) => `<div class="chart-row"><span class="chart-label">${rich(item.label)}</span><div class="chart-track" aria-hidden="true"><div class="chart-bar" style="width:${100 * item.value / max}%"></div></div><strong>${item.value}</strong></div>`).join('')}</div></div>`;
  }
}

export const PRESENTATION_CSS = `
.composition{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:22px}
.composition h1{font-size:58px;max-width:1000px}
.slide h1,.slide h2{white-space:pre-line}
.composition .subtitle{font-size:26px;font-weight:300;line-height:1.4;color:var(--muted)}
.composition .eyebrow{margin-bottom:0}
.composition .body p{margin-bottom:0}
.c-editorial,.c-spotlight{display:grid;grid-template-columns:1fr 1fr;gap:46px;align-items:center}
.c-editorial .text,.c-spotlight .text{display:flex;flex-direction:column;gap:24px;min-width:0}
.c-editorial h1{font-size:64px}
.c-editorial .media{height:470px;min-width:0}
.c-spotlight{grid-template-columns:0.8fr 1.4fr;gap:36px}
.c-spotlight h1{font-size:48px}
.c-spotlight .media{height:470px;min-width:0}
.c-statement h1{font-size:94px;line-height:1.03;max-width:1040px;letter-spacing:-.025em}
.c-statement .body{max-width:780px}
.visual-items{list-style:none;display:grid;grid-template-columns:repeat(var(--item-count),1fr);gap:22px;margin-top:12px}
.visual-item{position:relative;padding:26px 22px;border:1px solid var(--muted);border-radius:16px;min-width:0}
.item-no{display:block;color:var(--accent);font-family:'Gjensidige Display',serif;font-size:52px;margin-bottom:24px}
.visual-item h3{font-size:25px;line-height:1.15;margin-bottom:14px;overflow-wrap:anywhere}
.visual-item p{font-size:19px;line-height:1.4;font-weight:300}
.c-process .visual-item{border:0;border-top:4px solid var(--accent);border-radius:0;padding-left:0;padding-right:14px}
.c-process .visual-item:not(:last-child)::after{content:'→';position:absolute;right:-12px;top:24px;color:var(--accent);font-size:28px}
.chart{display:flex;flex-direction:column;gap:25px;margin-top:20px}
.chart-row{display:grid;grid-template-columns:180px 1fr 90px;gap:24px;align-items:center;font-size:24px}
.chart-row strong{text-align:right;font-variant-numeric:tabular-nums}
.chart-track{height:32px;background:color-mix(in srgb,var(--ink) 10%,transparent);border-radius:4px;overflow:hidden}
.chart-bar{height:100%;background:var(--accent);transform-origin:left center;border-radius:4px}
.rule{transform-origin:left center}
.media-figure{width:100%;height:100%;min-height:0;display:flex;flex-direction:column;align-items:center;gap:10px}
.deck-media{width:100%;height:100%;min-height:0;flex:1;border-radius:16px}
.media-figure figcaption{font-size:12px;color:var(--muted);flex:none}
.video-poster{display:none;width:100%;height:100%;min-height:0;object-fit:contain;border-radius:16px}
.build-pending{visibility:hidden!important;pointer-events:none!important}
.player{position:fixed;bottom:12px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;z-index:20;padding:6px;border-radius:12px;background:#090c33;color:white;font:13px 'Gjensidige Type',sans-serif;box-shadow:0 2px 12px #0005}
.player button{font:inherit;color:inherit;background:transparent;border:1px solid #ffffff66;padding:6px 10px;border-radius:6px;cursor:pointer}
.player button:focus-visible{outline:3px solid #f4ffaf;outline-offset:2px}
.player button:disabled{opacity:.35;cursor:default}
.player-status{min-width:85px;text-align:center}
.deck-progress{position:fixed;left:0;bottom:0;height:3px;background:#f4ffaf;z-index:21;transform-origin:left;width:100%}
body.motion-off video{display:none}
body.motion-off .video-poster{display:block}
@media(prefers-reduced-motion:reduce){body:not(.motion-enabled) video{display:none}body:not(.motion-enabled) .video-poster{display:block}}
@media print{
 .player,.deck-progress{display:none!important}
 .slide .build-pending{visibility:visible!important}
 .slide [data-animate]{opacity:1!important;transform:none!important;clip-path:none!important;filter:none!important}
 video{display:none!important}.video-poster{display:block!important}
}
`;

// No network dependencies. The final state is readable even when JS is disabled.
export const PLAYER_JS = `
const slides=[...document.querySelectorAll('.slide')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let motionOverride=null,cur=0,step=0,running=[];
const player=document.querySelector('.player'),status=document.querySelector('.player-status');
const previous=document.querySelector('[data-action="previous"]'),next=document.querySelector('[data-action="next"]');
const motionButton=document.querySelector('[data-action="motion"]');
const groups=slides.map(s=>{
 const selector=s.querySelector('.visual-items')?'.visual-item':s.querySelector('.chart')?'.chart-row':'.bullets li';
 return s.dataset.build==='true'?[...s.querySelectorAll(selector)]:[];
});
function motionOff(){return motionOverride===null?reduce.matches:!motionOverride}
function cancel(){running.forEach(a=>a.cancel());running=[]}
function animate(elements,preset){
 if(motionOff()||preset==='none'||!Element.prototype.animate)return;
 elements.forEach((el,i)=>{
  let frames=preset==='reveal'?[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0 0% 0 0)'}]
   :preset==='focus'?[{opacity:0,transform:'scale(.96)'},{opacity:1,transform:'scale(1)'}]
   :[{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}];
  if(preset==='draw'&&el.matches('.chart-bar,.rule'))frames=[{transform:'scaleX(0)'},{transform:'scaleX(1)'}];
  el.dataset.animate='';
  running.push(el.animate(frames,{duration:preset==='focus'?700:550,delay:Math.min(i*85,340),fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'}));
 });
}
function state(){
 groups.forEach((items,i)=>items.forEach((el,j)=>{const pending=i===cur&&j>=step;el.classList.toggle('build-pending',pending);el.setAttribute('aria-hidden',String(pending));el.inert=pending}));
 const count=groups[cur].length;
 status.textContent=(cur+1)+' / '+slides.length+(count?' · '+step+'/'+count:'');
 previous.disabled=cur===0&&step===0;next.disabled=cur===slides.length-1&&step===count;
 history.replaceState(null,'','#'+(cur+1)+(step?'.'+step:''));
 document.querySelector('.deck-progress').style.transform='scaleX('+((cur+1)/slides.length)+')';
}
function syncMotion(){
 const off=motionOff();document.body.classList.toggle('motion-off',off);
 document.body.classList.toggle('motion-enabled',!off);
 motionButton.setAttribute('aria-pressed',String(!off));motionButton.textContent=off?'Motion off':'Motion on';
 if(off){cancel();document.querySelectorAll('video').forEach(v=>v.pause())}
 else if(!document.hidden)slides[cur].querySelectorAll('video[data-autoplay]').forEach(v=>{const p=v.play();if(p)p.catch(()=>{})});
}
function visualBounds(media){
 const image=media.querySelector('img.illu,img.deck-media');
 if(!image||!image.naturalWidth)return media.getBoundingClientRect();
 const rect=image.getBoundingClientRect(),style=getComputedStyle(image);
 if(style.objectFit!=='contain')return rect;
 const fit=Math.min(rect.width/image.naturalWidth,rect.height/image.naturalHeight);
 const width=image.naturalWidth*fit,height=image.naturalHeight*fit;
 const position=style.objectPosition.split(' ').map(parseFloat);
 return {left:rect.left+(rect.width-width)*(position[0]||0)/100,top:rect.top+(rect.height-height)*(position[1]||0)/100,width,height};
}
function show(n,build=0){
 const old=slides[cur],oldMedia=old.querySelector('.media'),oldRect=old.classList.contains('active')&&oldMedia?oldMedia.getBoundingClientRect():null;
 const oldVisual=oldRect?visualBounds(oldMedia):null;
 const oldIndex=cur;
 cancel();cur=Math.max(0,Math.min(slides.length-1,n));step=Math.max(0,Math.min(groups[cur].length,build));
 slides.forEach((s,i)=>{s.classList.toggle('active',i===cur);s.setAttribute('aria-hidden',String(i!==cur));s.inert=i!==cur;
  s.querySelectorAll('video').forEach(v=>{v.pause();try{v.currentTime=0}catch{}});
 });
 state();syncMotion();
 const s=slides[cur],preset=s.dataset.motion;
 const shared=oldIndex!==cur&&oldRect&&old.dataset.mediaKey&&old.dataset.mediaKey===s.dataset.mediaKey?s.querySelector('.media'):null;
 const elements=[...s.querySelectorAll('h1,h2,.eyebrow,.subtitle,.body p,.media,.rule,.visual-item,.chart-row,.stat,blockquote,.bullets li')]
  .filter(el=>!el.closest('.build-pending')&&!el.closest('.media'));
 // Media wrappers, not artwork internals, may animate.
 elements.push(...[...s.querySelectorAll('.media')].filter(el=>el!==shared));
 animate(elements,preset);
 if(!motionOff()&&Element.prototype.animate&&oldIndex!==cur){
  if(shared){
   const rect=shared.getBoundingClientRect(),scale=document.getElementById('deck').getBoundingClientRect().width/1280;
   const visual=visualBounds(shared),ratio=oldVisual.width/visual.width;
   const origin=((visual.left+visual.width/2-rect.left)/scale)+'px '+((visual.top+visual.height/2-rect.top)/scale)+'px';
   if(rect.width&&rect.height&&Number.isFinite(ratio))running.push(shared.animate([
    {transformOrigin:origin,transform:'translate('+((oldVisual.left+oldVisual.width/2-visual.left-visual.width/2)/scale)+'px,'+((oldVisual.top+oldVisual.height/2-visual.top-visual.height/2)/scale)+'px) scale('+ratio+')'},
    {transformOrigin:origin,transform:'none'}
   ],{duration:750,easing:'cubic-bezier(.22,1,.36,1)'}));
  }else{
   const transition=s.dataset.transition,direction=cur>oldIndex?1:-1;
   const frames=transition==='fade'?[{opacity:0},{opacity:1}]:transition==='push'?[{opacity:0,transform:'translateX('+(direction*65)+'px)'},{opacity:1,transform:'translateX(0)'}]:transition==='wipe'?[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}]:null;
   if(frames)running.push(s.animate(frames,{duration:550,easing:'cubic-bezier(.22,1,.36,1)'}));
  }
 }
 if(preset==='draw')animate([...s.querySelectorAll('.chart-bar')].filter(el=>!el.closest('.build-pending')),'draw');
}
function forward(){if(step<groups[cur].length){cancel();const el=groups[cur][step++];state();animate([el],slides[cur].dataset.motion);if(slides[cur].dataset.motion==='draw')animate([...el.querySelectorAll('.chart-bar')],'draw')}else if(cur<slides.length-1)show(cur+1)}
function back(){if(step>0){cancel();step--;state()}else if(cur>0)show(cur-1,groups[cur-1].length)}
function fit(){document.getElementById('deck').style.transform='translate(-50%,-50%) scale('+Math.min(innerWidth/1280,innerHeight/720)+')'}
function interactive(target){return target instanceof Element&&!!target.closest('a,button,input,textarea,select,video,[contenteditable="true"]')}
player.addEventListener('click',e=>{const action=e.target.closest('button')?.dataset.action;if(action==='next')forward();if(action==='previous')back();if(action==='replay')show(cur);if(action==='motion'){motionOverride=motionOff();syncMotion()}});
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||(interactive(e.target)&&!player.contains(e.target)))return;
 if(player.contains(e.target)&&[' ','Enter'].includes(e.key))return;
 if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();forward()}
 else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(e.key)){e.preventDefault();back()}
 else if(e.key==='Home'){e.preventDefault();show(0)}else if(e.key==='End'){e.preventDefault();show(slides.length-1,groups.at(-1).length)}
 else if(e.key.toLowerCase()==='r')show(cur);
 else if(e.key.toLowerCase()==='m'){motionOverride=motionOff();syncMotion()}
});
let touch=null;
addEventListener('touchstart',e=>{if(!interactive(e.target))touch={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}},{passive:true});
addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;touch=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){if(dx<0)forward();else back()}},{passive:true});
addEventListener('resize',fit);reduce.addEventListener('change',syncMotion);
addEventListener('beforeprint',()=>{cancel();document.querySelectorAll('video').forEach(v=>v.pause())});
addEventListener('hashchange',()=>{const [n,b]=location.hash.slice(1).split('.').map(Number);show((n||1)-1,b||0)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('video').forEach(v=>v.pause())});
fit();const [start,build]=location.hash.slice(1).split('.').map(Number);show((start||1)-1,build||0);
`;

export const PLAYER_HTML = `<nav class="player" aria-label="Presentation controls">
<button type="button" data-action="previous" aria-label="Previous build or slide">←</button>
<span class="player-status" role="status" aria-live="polite"></span>
<button type="button" data-action="next" aria-label="Next build or slide">→</button>
<button type="button" data-action="replay" title="Replay slide (R)">Replay</button>
<button type="button" data-action="motion" aria-pressed="true" title="Toggle motion (M)">Motion on</button>
</nav><div class="deck-progress" aria-hidden="true"></div>`;
