import { copyFileSync, existsSync, mkdirSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { basename, extname, isAbsolute, join, relative, resolve, sep } from 'node:path';

const MIME = {
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.gif': 'image/gif', '.mp4': 'video/mp4', '.webm': 'video/webm',
};

function validDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

export function mediaKind(file) {
  const mime = MIME[extname(file).toLowerCase()];
  if (!mime) throw new Error(`Unsupported media format: ${basename(file)}`);
  return mime.startsWith('video/') ? 'video' : 'image';
}

function inspectFile(file) {
  if (!existsSync(file) || !statSync(file).isFile()) throw new Error(`Media file not found: ${file}`);
  const kind = mediaKind(file);
  // User SVGs are embedded as images, never injected into the document. Also
  // reject active content and external dependencies so exports remain offline.
  if (extname(file).toLowerCase() === '.svg') {
    const svg = readFileSync(file, 'utf8');
    if (!/<svg[\s>]/i.test(svg) || /<(?:script|foreignObject|iframe|object|embed)\b|\bon[a-z]+\s*=|<!ENTITY|<!DOCTYPE|@import|<\?xml-stylesheet/i.test(svg)
      || /(?:href|src)\s*=\s*["']\s*(?!#)[^"']+/i.test(svg)
      || /url\(\s*["']?\s*(?!#)[^)]*\)/i.test(svg)) {
      throw new Error('SVG must be a self-contained, inactive image (no scripts, external references, or foreignObject).');
    }
  }
  return kind;
}

export function localMediaPath(directory, file) {
  if (typeof file !== 'string' || isAbsolute(file) || file.includes('\\')) throw new Error('Media paths must be deck-relative.');
  const absolute = resolve(directory, file);
  const rel = relative(resolve(directory, 'media'), absolute);
  if (rel === '..' || rel.startsWith(`..${sep}`) || isAbsolute(rel) || !rel) throw new Error('Media must live inside the deck media/ folder.');
  if (existsSync(absolute)) {
    const realRelative = relative(realpathSync(directory), realpathSync(absolute));
    if (!realRelative.startsWith(`media${sep}`)) throw new Error('Media symlinks may not escape the deck media/ folder.');
  } else if (existsSync(join(directory, 'media')) && realpathSync(join(directory, 'media')) !== join(realpathSync(directory), 'media')) throw new Error('The deck media/ folder may not be a symlink.');
  return absolute;
}

export function importMedia(deck, directory, opts) {
  const id = opts.id;
  if (typeof id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error('--id must be a kebab-case asset id.');
  if (Object.hasOwn(deck.assets || {}, id)) throw new Error(`Asset already exists: ${id}. Use a new id to preserve the original.`);
  for (const field of ['file', 'alt', 'source', 'rights']) {
    if (typeof opts[field] !== 'string' || !opts[field].trim()) throw new Error(`import-media requires --${field}.`);
  }
  const source = resolve(opts.file);
  const kind = inspectFile(source);
  const focal = String(opts.focal || '50,50').split(',').map(Number);
  if (focal.length !== 2 || focal.some((n) => !Number.isFinite(n) || n < 0 || n > 100)) throw new Error('--focal must be x,y percentages in 0..100.');
  if (opts.expires && (!validDate(opts.expires) || opts.expires < new Date().toISOString().slice(0, 10))) throw new Error('--expires must be a non-expired YYYY-MM-DD date.');
  if (kind === 'video' && !opts.poster) throw new Error('Video imports require --poster <image> for reduced-motion and print fallbacks.');
  if (opts.poster && inspectFile(resolve(opts.poster)) !== 'image') throw new Error('--poster must be an image.');
  const file = `media/${id}${extname(source).toLowerCase()}`;
  const poster = opts.poster ? `media/${id}-poster${extname(opts.poster).toLowerCase()}` : undefined;
  for (const target of [file, poster].filter(Boolean)) {
    if (existsSync(localMediaPath(directory, target))) throw new Error(`Refusing to overwrite ${target}.`);
  }
  mkdirSync(join(directory, 'media'), { recursive: true });
  copyFileSync(source, join(directory, file));
  if (poster) copyFileSync(resolve(opts.poster), join(directory, poster));
  const asset = {
    file, kind, alt: opts.alt, source: opts.source, rights: opts.rights,
    credit: opts.credit || undefined, expires: opts.expires || undefined,
    themes: String(opts.tags || '').split(',').map((s) => s.trim()).filter(Boolean),
    focal, cropAllowed: opts['allow-crop'] === true, poster,
  };
  deck.assets ||= {};
  deck.assets[id] = asset;
  return asset;
}

export function validateMedia(deck, directory) {
  if (deck.assets !== undefined && (!deck.assets || typeof deck.assets !== 'object' || Array.isArray(deck.assets))) throw new Error('assets must be an object.');
  for (const [id, asset] of Object.entries(deck.assets || {})) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || !asset || typeof asset !== 'object') throw new Error(`Invalid asset: ${id}`);
    for (const field of ['alt', 'source', 'rights']) {
      if (typeof asset[field] !== 'string' || !asset[field].trim()) throw new Error(`Asset ${id} requires ${field}.`);
    }
    if (asset.themes !== undefined && (!Array.isArray(asset.themes) || asset.themes.some((tag) => typeof tag !== 'string'))) throw new Error(`Asset ${id}: themes must be an array of strings.`);
    const kind = inspectFile(localMediaPath(directory, asset.file));
    if (kind !== asset.kind) throw new Error(`Asset ${id}: kind does not match file.`);
    if (asset.cropAllowed !== undefined && typeof asset.cropAllowed !== 'boolean') throw new Error(`Asset ${id}: cropAllowed must be boolean.`);
    if (asset.focal && (!Array.isArray(asset.focal) || asset.focal.length !== 2 || asset.focal.some((n) => typeof n !== 'number' || !Number.isFinite(n) || n < 0 || n > 100))) throw new Error(`Asset ${id}: invalid focal point.`);
    if (asset.expires && (!validDate(asset.expires) || asset.expires < new Date().toISOString().slice(0, 10))) throw new Error(`Asset ${id}: invalid or expired usage rights (${asset.expires}).`);
    if (kind === 'video' && !asset.poster) throw new Error(`Video ${id} requires a poster.`);
    if (asset.poster && inspectFile(localMediaPath(directory, asset.poster)) !== 'image') throw new Error(`Asset ${id}: poster must be an image.`);
  }
}

export function mediaHref(directory, file, embed) {
  const absolute = localMediaPath(directory, file);
  if (!embed) return file.split('/').map(encodeURIComponent).join('/');
  return `data:${MIME[extname(file).toLowerCase()]};base64,${readFileSync(absolute).toString('base64')}`;
}

export function renderMedia(deck, directory, id, embed, esc, cover = false) {
  const asset = deck.assets?.[id];
  if (!asset) throw new Error(`Unknown deck media: ${id}`);
  const href = mediaHref(directory, asset.file, embed);
  const fit = cover && asset.cropAllowed ? 'cover' : 'contain';
  const style = `object-fit:${fit};object-position:${(asset.focal || [50, 50]).join('% ')}%`;
  const image = (src, cls) => `<img class="${cls}" src="${src}" alt="${esc(asset.alt)}" style="${style}">`;
  const content = asset.kind === 'video'
    ? `<video class="deck-media" src="${href}" poster="${mediaHref(directory, asset.poster, embed)}" muted playsinline controls preload="none" aria-label="${esc(asset.alt)}" style="${style}"></video>${image(mediaHref(directory, asset.poster, embed), 'video-poster')}`
    : image(href, 'deck-media');
  return `<figure class="media-figure">${content}${asset.credit ? `<figcaption>${esc(asset.credit)}</figcaption>` : ''}</figure>`;
}
