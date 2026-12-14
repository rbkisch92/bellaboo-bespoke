// Gathers every journal post in content/posts into posts.json for the website.
// Netlify runs this automatically on each publish (see netlify.toml). No packages needed.
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'content', 'posts');
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.md')) : [];

function parse(text) {
  const m = text.replace(/\r/g, '').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { body: text };
  const data = {};
  const lines = m[1].split('\n');
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!kv) continue;
    let [, key, val] = kv;
    if (val === '>-' || val === '|' || val === '>' || val === '|-') {
      const block = [];
      while (i + 1 < lines.length && /^\s+/.test(lines[i + 1])) block.push(lines[++i].trim());
      val = block.join(val.startsWith('>') ? ' ' : '\n');
    }
    val = val.trim().replace(/^(['"])([\s\S]*)\1$/, '$2');
    if (val === 'true' || val === 'false') val = val === 'true';
    data[key] = val;
  }
  data.body = m[2].trim();
  return data;
}

const posts = files
  .map(f => ({ slug: f.replace(/\.md$/, ''), ...parse(fs.readFileSync(path.join(dir, f), 'utf8')) }))
  .filter(p => !p.draft && p.title)
  .map(p => ({ ...p, date: String(p.date || '').slice(0, 10) }))
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

fs.writeFileSync(path.join(__dirname, 'posts.json'), JSON.stringify({ posts }, null, 2));
console.log(`posts.json written with ${posts.length} post(s)`);
