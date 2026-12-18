# Run after each deploy: python3 -I scripts/seo-audit.py https://scituate-electrical.vercel.app
# Re-implementation of citeworthyio/seo-agent's deterministic rules (rules.ts, aeo.ts)
# as a one-shot audit of a live site. Usage: python3 -I seo_audit.py https://site
import re, sys, json, urllib.request, urllib.error
from html import unescape

BASE = sys.argv[1].rstrip('/')
SUFFIX = ' | Scituate Electrical'
ANSWER_BOTS = ['OAI-SearchBot','ChatGPT-User','Claude-SearchBot','Claude-User','PerplexityBot','Perplexity-User',
               'Googlebot','Bingbot','Meta-WebIndexer','DuckAssistBot','MistralAI-User','Amazonbot','Applebot']
TRAINING_BOTS = ['GPTBot','ClaudeBot','CCBot','Google-Extended','Applebot-Extended','meta-externalagent','Bytespider']
findings = []
def add(path, rule, sev, detail): findings.append((sev, path, rule, detail))

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None
opener = urllib.request.build_opener(NoRedirect)
def get(url, ua='Mozilla/5.0 (seo-audit)'):
    try:
        r = opener.open(urllib.request.Request(url, headers={'User-Agent': ua}), timeout=15)
        return r.status, r.headers.get('content-type',''), r.read().decode('utf-8','replace')
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get('content-type',''), ''

# sitemap
st, ct, idx = get(BASE + '/sitemap-index.xml')
locs = []
for sm in re.findall(r'<loc>([^<]+)</loc>', idx):
    locs += re.findall(r'<loc>([^<]+)</loc>', get(sm)[2])
if not locs: add('/', 'sitemap_missing', 'high', 'no sitemap URLs')

titles = {}
pages = []
for url in locs:
    path = url.replace(BASE, '') or '/'
    s, ct, h = get(url)
    if s in (301,302,307,308): add(path,'sitemap_url_redirects','medium',f'HTTP {s}'); continue
    if s != 200: add(path,'sitemap_url_error','high',f'HTTP {s}'); continue
    pages.append((path, h))
    head = h.split('</head>')[0]
    m = re.search(r'<title>(.*?)</title>', head, re.S)
    if not m: add(path,'missing_title','critical','');
    else:
        t = unescape(m.group(1)).strip(); titles.setdefault(t, []).append(path)
        core = t[:-len(SUFFIX)] if t.endswith(SUFFIX) else t
        if len(core) > 60 or len(t) > 80: add(path,'long_title','low',f'core {len(core)}, total {len(t)}: {t}')
        if t.count(SUFFIX.strip(' |')) > 1: add(path,'doubled_title_suffix','high',t)
    m = re.search(r'<meta name="description" content="([^"]*)"', head)
    if not m: add(path,'missing_description','high','')
    else:
        d = unescape(m.group(1))
        if d.endswith('…') or d.endswith('...'): add(path,'truncated_description','medium',d)
        if len(d) < 70: add(path,'short_description','medium',f'{len(d)}: {d}')
        if len(d) > 160: add(path,'long_description','medium',f'{len(d)}')
    m = re.search(r'<link rel="canonical" href="([^"]+)"', head)
    if not m: add(path,'missing_canonical','medium','')
    elif m.group(1) != url: add(path,'canonical_mismatch','high',f'{m.group(1)} != {url}')
    if 'property="og:image"' not in head: add(path,'missing_og_image','medium','')
    if re.search(r'name="robots" content="[^"]*noindex', head): add(path,'noindex_in_sitemap','high','')
    types = re.findall(r'"@type":"([^"]+)"', h)
    print(f'{path:24} {len(m.group(1)) if m else 0:3} schema={sorted(set(types))}')
for t, ps in titles.items():
    if len(ps) > 1:
        for p in ps: add(p,'duplicate_title','medium',f'same as {ps}')

# robots.txt
s, ct, robots = get(BASE + '/robots.txt')
if s != 200 or 'html' in ct: add('/robots.txt','robots_txt_unreachable','medium',f'HTTP {s} {ct}')
else:
    groups, cur, rules_seen = {}, [], False
    for line in robots.splitlines():
        line = line.split('#')[0].strip()
        if not line: continue
        k, _, v = line.partition(':'); k = k.strip().lower(); v = v.strip()
        if k == 'user-agent':
            if rules_seen: cur, rules_seen = [], False
            cur.append(v.lower()); groups.setdefault(v.lower(), [])
        elif k in ('allow','disallow'):
            rules_seen = True
            for ua in cur: groups[ua].append((k, v))
    def blocked(bot):
        g = groups.get(bot.lower(), groups.get('*', []))
        return any(k=='disallow' and v=='/' for k,v in g) and not any(k=='allow' and v=='/' for k,v in g)
    b = [x for x in ANSWER_BOTS if blocked(x)]
    if b: add('/robots.txt','robots_blocks_ai_bot','high',', '.join(b))
    named = [x for x in ANSWER_BOTS + TRAINING_BOTS if x.lower() in groups]
    if not named: add('/robots.txt','robots_no_ai_policy','info','')
    missing_named = [x for x in ANSWER_BOTS if x.lower() not in groups]
    print('robots names', len(named), 'bots; answer bots not named explicitly:', missing_named)

# llms.txt
for f, rule in [('/llms.txt','llms_txt_missing'), ('/llms-full.txt','llms_full_txt_missing')]:
    s, ct, body = get(BASE + f)
    if s == 404: add(f, rule, 'medium' if f=='/llms.txt' else 'info', 'missing')
    elif 'html' in ct or body.lstrip().lower().startswith('<!doctype'): add(f,'llms_txt_soft_404','high',f'HTTP {s} {ct}')

# AI user-agent deliverability on 3 pages
for path, _ in pages[:3]:
    for bot in ['OAI-SearchBot/1.0', 'Claude-User/1.0', 'PerplexityBot/1.0']:
        s, ct, h = get(BASE + path, ua=f'Mozilla/5.0 (compatible; {bot})')
        if s != 200: add(path,'ai_page_blocked','high',f'{bot} HTTP {s}'); continue
        body = re.sub(r'<(script|style)[^>]*>.*?</\1>', '', h, flags=re.S)
        body = re.search(r'<body.*?</body>', body, re.S).group(0)
        txt = re.sub(r'\s+',' ', unescape(re.sub(r'<[^>]+>',' ', body))).strip()
        if len(txt) < 200: add(path,'ai_empty_page','high',f'{bot}: {len(txt)} chars')

print(f'\n{len(pages)} pages crawled, {len(findings)} findings')
order = {'critical':0,'high':1,'medium':2,'low':3,'info':4}
for f in sorted(findings, key=lambda x: order[x[0]]): print(' ', *f)
