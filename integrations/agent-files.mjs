// Build-time AEO files, following citeworthyio/seo-agent's guidance for static sites:
//   /llms.txt        index of every indexable page for AI answer engines
//   /llms-full.txt   the full text of every page, as markdown
//   /<page>.md       a markdown twin of each page ("/" -> /index.md, "/x/" -> /x.md)
// Everything is derived from the built HTML, so no entry can point at a page that
// doesn't exist. Pages listed in SKIP are left out (noindex or not real content).
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SKIP = new Set(['/404/', '/privacy/']);
const SUFFIX = ' | Scituate Electrical';

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: ' ' };
const unescape = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) =>
    e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : ENT[e] ?? m);

export const twinPath = (p) => (p === '/' ? '/index.md' : p.replace(/\/$/, '') + '.md');

function toMarkdown(html, origin) {
  let s = html
    .replace(/<(script|style|svg|form|noscript|template)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<img\b[^>]*>/gi, '')
    .replace(/<span[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/span>/gi, '');
  const inline = (t) =>
    t
      .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, txt) => {
        const label = txt.replace(/<[^>]+>/g, '').trim();
        if (!label) return '';
        const url = href.startsWith('/') ? origin + href : href;
        return href.startsWith('#') ? label : `[${label}](${url})`;
      })
      .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, '**$2**')
      .replace(/<br\s*\/?>/gi, ' ');
  s = inline(s)
    .replace(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi, '\n\n# $1\n\n')
    .replace(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi, '\n\n## $1\n\n')
    .replace(/<(h3|summary)\b[^>]*>([\s\S]*?)<\/\1>/gi, '\n\n### $2\n\n')
    .replace(/<h4\b[^>]*>([\s\S]*?)<\/h4>/gi, '\n\n#### $1\n\n')
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, '\n- $1')
    .replace(/<(p|dd|figcaption|time)\b[^>]*>([\s\S]*?)<\/\1>/gi, '\n\n$2\n\n')
    .replace(/<\/(ul|ol|dl|div|section|details|figure)>/gi, '\n\n')
    .replace(/<[^>]+>/g, ' ');
  s = unescape(s)
    .split('\n')
    .map((l) => l.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/^(#+|-) +/gm, '$1 ')
    .replace(/ ·$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return s;
}

async function walk(dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else if (e.name === 'index.html') out.push(p);
  }
  return out;
}

export default function agentFiles({ order = [] } = {}) {
  return {
    name: 'agent-files',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = await walk(root);
        const pages = [];
        for (const f of files) {
          const rel = '/' + path.relative(root, path.dirname(f)).split(path.sep).join('/');
          const p = rel === '/' ? '/' : rel + '/';
          if (SKIP.has(p)) continue;
          const html = await readFile(f, 'utf8');
          if (/name="robots" content="[^"]*noindex/.test(html)) continue;
          const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
          const origin = new URL(canonical).origin;
          const title = unescape(html.match(/<title>([\s\S]*?)<\/title>/)[1]).replace(SUFFIX, '').trim();
          const description = unescape(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
          const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? '';
          const body = toMarkdown(main, origin);
          pages.push({ p, canonical, origin, title, description, body });
        }
        const rank = (p) => (order.indexOf(p) === -1 ? order.length : order.indexOf(p));
        pages.sort((a, b) => rank(a.p) - rank(b.p) || a.p.localeCompare(b.p));

        for (const pg of pages) {
          const md = `---\ntitle: ${pg.title}\ndescription: ${pg.description}\nurl: ${pg.canonical}\n---\n\n${pg.body}\n`;
          await writeFile(path.join(root, twinPath(pg.p).slice(1)), md);
        }

        const home = pages.find((x) => x.p === '/');
        const origin = home.origin;
        const services = pages.filter((x) => x.p !== '/' && x.p !== '/service-area/');
        const line = (x) => `- [${x.title}](${x.canonical}): ${x.description} Markdown: ${origin}${twinPath(x.p)}`;
        const llms = [
          '# Scituate Electrical',
          '',
          `> ${home.description}`,
          '',
          'Residential electrician based in Scituate, Massachusetts (Plymouth County, ZIP 02066). Homes only: no commercial or industrial work. Serves every Scituate village and nearby South Shore towns. Every page below is also available as markdown at the URL given.',
          '',
          '## Services',
          '',
          ...services.map(line),
          '',
          '## Company',
          '',
          ...pages.filter((x) => x.p === '/' || x.p === '/service-area/').map(line),
          '',
          '## Optional',
          '',
          `- [Full text of every page](${origin}/llms-full.txt): all pages above in one markdown file`,
          `- [Sitemap](${origin}/sitemap-index.xml)`,
          '',
        ].join('\n');
        await writeFile(path.join(root, 'llms.txt'), llms);

        const full = [
          '# Scituate Electrical: full site text',
          '',
          `> ${home.description}`,
          '',
          ...pages.map((x) => `---\n\nSource: ${x.canonical}\n\n${x.body}\n`),
        ].join('\n');
        await writeFile(path.join(root, 'llms-full.txt'), full);
        logger.info(`wrote llms.txt, llms-full.txt and ${pages.length} markdown twins`);
      },
    },
  };
}
