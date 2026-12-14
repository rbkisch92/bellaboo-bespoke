// Gathers every journal post in content/posts into posts.json for the website.
// Netlify runs this automatically on each publish (see netlify.toml).
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const { marked } = require('marked');
marked.setOptions({ gfm: true, breaks: true });
// Turn site-absolute paths (/images/...) into relative ones so they work everywhere
const rel = h => h.replace(/(src|href)="\/(?!\/)/g, '$1="');

const dir = path.join(__dirname, 'content', 'posts');
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.md')) : [];

function parse(text) {
  const m = text.replace(/\r/g, '').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { body: text };
  const data = yaml.load(m[1]) || {};
  data.body = m[2].trim();
  return data;
}

const asDate = d => (d instanceof Date ? d.toISOString() : String(d || '')).slice(0, 10);

const posts = files
  .map(f => ({ slug: f.replace(/\.md$/, ''), ...parse(fs.readFileSync(path.join(dir, f), 'utf8')) }))
  .filter(p => !p.draft && p.title)
  .map(p => ({
    ...p,
    date: asDate(p.date),
    pages: (Array.isArray(p.pages) ? p.pages : []).map(x => (typeof x === 'object' && x ? x.page || x.image : x)).filter(Boolean),
    canva: p.canva ? String(p.canva).trim() : '',
    html: p.body ? rel(marked.parse(String(p.body))) : ''
  }))
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

fs.writeFileSync(path.join(__dirname, 'posts.json'), JSON.stringify({ posts }, null, 2));
console.log(`posts.json written with ${posts.length} post(s)`);
