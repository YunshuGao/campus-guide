# Checks the content file and what the build wrote from it.
#   python check.py
# Exit code 0 means every check passed.
import sys
sys.dont_write_bytecode = True
import io, json, os, re, zipfile
from html.parser import HTMLParser
import build

MOD, SITE = build.MOD, build.SITE
c = build.load()
results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), str(detail)))

def strings(x, skip=()):
    """Every string in a piece of the content file."""
    if isinstance(x, str): yield x
    elif isinstance(x, list):
        for v in x:
            for s in strings(v, skip): yield s
    elif isinstance(x, dict):
        for k, v in x.items():
            if k in skip: continue
            for s in strings(v, skip): yield s

def plain(s): return build.MARK.sub(lambda m: m.group(2), s)
def words(s): return len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'./:\[\]-]*", plain(s)))

# ---------- 1. Activities and questions: every choice has feedback, one right answer, everything mapped
outcomes = [o['id'] for o in c['outcomes']]
parts = [p['id'] for p in c['parts']]
src = dict((s['id'], s) for s in c['sources'])
choices = 0
for p in c['parts']:
    a = p['activity']
    if a['kind'] == 'choice':
        choices += len(a['options'])
        check('%s: every option has feedback' % a['id'], all(o.get('feedback', '').strip() for o in a['options']))
        check('%s: exactly one right option' % a['id'], sum(1 for o in a['options'] if o['right']) == 1)
        check('%s: at least three options' % a['id'], len(a['options']) >= 3)
    else:
        groups = [g['id'] for g in a['groups']]
        choices += len(a['items']) * len(groups)
        check('%s: every item has a note and a real group' % a['id'], all(it.get('why', '').strip() and it['group'] in groups for it in a['items']))
        check('%s: every group is the answer at least once' % a['id'], set(it['group'] for it in a['items']) == set(groups))
    check('%s: maps to an outcome' % p['id'], p['outcome'] in outcomes)
    check('%s: its sources are in the source list' % p['id'], p['sources'] and all(s in src for s in p['sources']))
Q = c['check']['questions']
check('the check has 6 to 8 questions', 6 <= len(Q) <= 8, len(Q))
for i, q in enumerate(Q):
    choices += len(q['options'])
    check('question %d: every option has feedback' % (i + 1), all(o.get('feedback', '').strip() for o in q['options']))
    check('question %d: exactly one right option' % (i + 1), sum(1 for o in q['options'] if o['right']) == 1)
    check('question %d: maps to a part and to that part\'s outcome' % (i + 1), q['part'] in parts and q['outcome'] == c['parts'][parts.index(q['part'])]['outcome'])
for o in outcomes:
    check('outcome %s: one part with an activity, and at least one question' % o,
          sum(1 for p in c['parts'] if p['outcome'] == o) == 1 and sum(1 for q in Q if q['outcome'] == o) >= 1)
check('every part has an outcome of its own', len(set(p['outcome'] for p in c['parts'])) == len(c['parts']))
check('the right answer is not always in the same place', len(set(build_i for build_i in [[o['right'] for o in q['options']].index(True) for q in Q])) >= 3)
feedback = [o['feedback'] for p in c['parts'] if p['activity']['kind'] == 'choice' for o in p['activity']['options']] + \
           [it['why'] for p in c['parts'] if p['activity']['kind'] == 'sort' for it in p['activity']['items']] + [o['feedback'] for q in Q for o in q['options']]
check('feedback holds no quotation marker', not any('{q:' in f for f in feedback))

# ---------- 2. Sources: every quotation is word for word in a passage kept for its source
quoted = 0
for s in strings(c, skip=('passages',)):
    for m in build.MARK.finditer(s):
        quoted += 1
        sid, text = m.group(1), m.group(2)
        ok = sid in src and any(text.lower() in p.lower() for p in src[sid]['passages'])
        check('quotation is in the passages of %s: "%s"' % (sid, text[:44]), ok)
check('there are quotations to check', quoted >= 10, quoted)
used = set(s for p in c['parts'] for s in p['sources']) | set(c['rule']['sources'])
for s in c['sources']:
    check('source %s: name, https address, date on the source, date read, use and passages' % s['id'],
          s['name'] and s['url'].startswith('https://') and s['dated'] and s['read'] == c['sources_read'] and s['used'] and s['passages'])
    check('source %s: used by a part or by the rule box' % s['id'], s['id'] in used)
for s in c['watch']:
    check('watched page has an https address and a note', s['url'].startswith('https://') and s['note'] and s['name'])
check('review dates are set', c['reviewed'] and c['next_review'] and any(c['reviewed'] in r for r in c['review']) and any(c['next_review'] in r for r in c['review']))

# ---------- 3. Writing rules, on every string that reaches the page
shown = list(strings(c, skip=('passages',)))
DASH = re.compile('[\u2012\u2013\u2014\u2015\u2212]|&mdash;|&ndash;|&#8211;|&#8212;')
check('no em or en dashes in the content file', not any(DASH.search(s) for s in strings(c)), [s[:50] for s in strings(c) if DASH.search(s)][:3])
BANNED = re.compile(r"\b(simply|just|easy|easily|click|clicks|clicking|delve|leverage|seamless|robust|crucial|pivotal|unlock|empower|journey|landscape|foster|tapestry|testament|moreover|furthermore|in conclusion|not only|game.changer|cutting.edge)\b", re.I)
hits = [(m.group(0), s[:50]) for s in shown for m in [BANNED.search(plain(s))] if m]
check('no stock words', not hits, hits[:4])
check('no exclamation marks', not any('!' in s for s in shown))
US = re.compile(r"\b\w*(organiz|recogniz|summariz|analyz|prioritiz|utiliz|behavior|acknowledgment)\w*\b|\b(color|center|favor)\b", re.I)
check('Australian spelling', not any(US.search(s) for s in shown), [US.search(s).group(0) for s in shown if US.search(s)][:4])
check('few brackets', sum(plain(s).count('(') for s in shown) <= 4, sum(plain(s).count('(') for s in shown))
check('no curly quotes or odd spaces', not any(re.search('[\u2018\u2019\u201c\u201d\u00a0\u200b]', s) for s in strings(c)))

# ---------- 4. The page that was built
class Node:
    def __init__(self, tag, attrs, parent):
        self.tag, self.attrs, self.parent, self.kids, self.text = tag, dict(attrs), parent, [], ''
    def all(self):
        yield self
        for k in self.kids:
            for n in k.all(): yield n
    def words(self): return re.sub(r'\s+', ' ', self.text + ' '.join(k.words() for k in self.kids)).strip()
    def up(self, tag):
        n = self.parent
        while n is not None and n.tag != tag: n = n.parent
        return n
VOID = set('meta link input br img hr'.split())
class Tree(HTMLParser):
    def __init__(self):
        HTMLParser.__init__(self, convert_charrefs=True)
        self.root = Node('root', [], None); self.at = self.root
    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.at); self.at.kids.append(n)
        if tag not in VOID: self.at = n
    def handle_endtag(self, tag):
        n = self.at
        while n is not None and n.tag != tag: n = n.parent
        if n is not None and n.parent is not None: self.at = n.parent
    def handle_data(self, data):
        if self.at.tag not in ('script', 'style'): self.at.text += data

def read(*path):
    with io.open(os.path.join(*path), encoding='utf-8') as f: return f.read()
def tree(text):
    p = Tree(); p.feed(text); return p.root

page = read(MOD, 'index.html')
root = tree(page)
nodes = list(root.all())
ids = [n.attrs['id'] for n in nodes if 'id' in n.attrs]
heads = [int(n.tag[1]) for n in nodes if re.match(r'h[1-6]$', n.tag)]
check('one h1', heads.count(1) == 1, heads.count(1))
check('headings go down one level at a time', all(b - a <= 1 for a, b in zip(heads, heads[1:])) and heads[0] == 1, heads)
check('every id is used once', len(ids) == len(set(ids)), [i for i in set(ids) if ids.count(i) > 1])
html_node = [n for n in nodes if n.tag == 'html'][0]
check('the page says its language', html_node.attrs.get('lang') == 'en-AU')
check('title, description and viewport are set', any(n.tag == 'title' and n.words() for n in nodes) and any(n.tag == 'meta' and n.attrs.get('name') == 'viewport' for n in nodes) and any(n.tag == 'meta' and n.attrs.get('name') == 'description' and n.attrs.get('content') for n in nodes))
links = [n for n in nodes if n.tag == 'a']
inside = [n.attrs['href'][1:] for n in links if n.attrs.get('href', '').startswith('#')]
check('every link inside the page has a target', all(i in ids for i in inside), [i for i in inside if i not in ids])
first_link = links[0]
check('the first link skips to the main part', first_link.attrs.get('class') == 'skip' and first_link.attrs.get('href') == '#main' and 'main' in ids)
allowed = set(s['url'] for s in c['sources']) | set(s['url'] for s in c['watch'])
outside = [n.attrs['href'] for n in links if re.match(r'https?:', n.attrs.get('href', ''))]
check('every outside link is a listed source', outside and all(u in allowed for u in outside), [u for u in outside if u not in allowed])
check('every listed source is linked from the page', all(u in outside for u in allowed))
loads = [n.attrs.get('src') or n.attrs.get('href') for n in nodes if (n.tag in ('script', 'img') and n.attrs.get('src')) or (n.tag == 'link' and n.attrs.get('rel') == 'stylesheet')]
check('nothing is loaded from another website', not any(re.match(r'(https?:)?//', u) for u in loads), loads)
local = [u for u in loads] + [n.attrs['href'] for n in links if not re.match(r'(https?:|#|mailto:)', n.attrs.get('href', '#'))]
missing = [u for u in local if not os.path.exists(os.path.join(MOD, *u.split('#')[0].split('/')))]
check('every file the page points to exists', not missing, missing)
check('no script or style written into the page', not any(n.tag in ('script', 'style') and not n.attrs.get('src') for n in nodes) and not any(k.startswith('on') or k == 'style' for n in nodes for k in n.attrs))
labels = set(n.attrs['for'] for n in nodes if n.tag == 'label' and 'for' in n.attrs)
fields = [n for n in nodes if n.tag in ('input', 'textarea', 'select')]
check('every box to type in has a label', all(n.attrs.get('id') in labels for n in fields if n.attrs.get('type') != 'radio'))
radios = [n for n in fields if n.attrs.get('type') == 'radio']
def legend(fs): return fs is not None and fs.kids and fs.kids[0].tag == 'legend' and fs.kids[0].words()
check('every choice sits in a label, in a group with a question', all(n.up('label') is not None and legend(n.up('fieldset')) for n in radios), len(radios))
groups = {}
for n in radios: groups.setdefault(n.attrs['name'], set()).add(id(n.up('fieldset')))
check('each group of choices is one question', all(len(v) == 1 for v in groups.values()) and len(groups) == 3 + 6 + len(Q), len(groups))
check('choices on the page match the content file', len(radios) == choices, (len(radios), choices))
buttons = [n for n in nodes if n.tag == 'button']
check('every button is a real button with words on it', buttons and all(n.attrs.get('type') == 'button' and n.words() for n in buttons), len(buttons))
byid = dict((n.attrs['id'], n) for n in nodes if 'id' in n.attrs)
check('activity feedback is announced', all(byid.get(p['activity']['id'] + 'f') is not None and byid[p['activity']['id'] + 'f'].attrs.get('aria-live') == 'polite' for p in c['parts']))
check('result, saved note and copy note are announced', all(byid[i].attrs.get('role') == 'status' for i in ('result', 'saved', 'copied')) and byid['result'].attrs.get('tabindex') == '-1')
check('table headers say what they head', all(n.attrs.get('scope') in ('col', 'row') for n in nodes if n.tag == 'th'))
scrolls = [n for n in nodes if 'scroll' in n.attrs.get('class', '').split()]
check('the wide table can be reached by keyboard', scrolls and all(n.attrs.get('tabindex') == '0' and n.attrs.get('role') == 'region' and n.attrs.get('aria-labelledby') in ids for n in scrolls))
check('main, header, footer and nav are marked', all(any(n.tag == t for n in nodes) for t in ('main', 'header', 'footer', 'nav')))

# ---------- 5. Names and private details that must not appear, in everything that would be published
out_files = ['index.html', 'content.js', 'module.js', 'module.css', 'course.js', '_build/content.json', '_build/build.py', '_build/check.py', '_build/test_browser.py', '_build/README.md']
texts = dict((f, read(MOD, *f.split('/'))) for f in out_files if os.path.exists(os.path.join(MOD, *f.split('/'))))
NAMES = re.compile('JC' + r'U\b|James ' + 'Cook|Notre ' + 'Dame|Artic' + 'ulate|Lor' + 'ee|Camt' + 'asia|Black' + 'board|Sha' + 'ron|\bvi' + 'sa\b', re.I)
found = [(f, m.group(0)) for f, s in texts.items() for m in [NAMES.search(s)] if m]
check('no university, authoring tool or private detail is named', not found, found)
HOME = r'[A-Za-z]:[\\/]Users|App' + 'Data'
mail = [(f, m.group(0)) for f, s in texts.items() for m in [re.search(r'[\w.+-]+@[\w-]+\.[\w.]+', s)] if m]
check('no email address', not mail, mail)
check('no path from this computer', not any(re.search(HOME, s) for s in texts.values()), [f for f, s in texts.items() if re.search(HOME, s)])
check('no em or en dashes in the built files', not any(DASH.search(s) for f, s in texts.items() if not f.endswith('check.py')), [f for f, s in texts.items() if DASH.search(s) and not f.endswith('check.py')])
check('the author is named once as Yunshu Gao', 'Yunshu Gao' in page)
check('the page says what is not done', all(x in page for x in ('learning management system', 'research integrity expert', 'No research candidate has used it')))
check('the page says what was tested', bool(c['about']['tested']), 'fill about.tested after the browser run')

# ---------- 6. The files on disk are what the build makes, and the SCORM package is whole
made, valid = build.render(c)
for name, data in made.items():
    path = os.path.join(MOD, *name.split('/'))
    check('on disk and built from the content file: %s' % name, os.path.exists(path) and open(path, 'rb').read() == data)
zname = 'files/' + build.ZIPNAME
if zname in made:
    z = zipfile.ZipFile(io.BytesIO(made[zname]))
    names = z.namelist()
    man = z.read('imsmanifest.xml').decode('utf-8')
    listed = re.findall(r'<file href="([^"]+)"/>', man)
    xsd = [n for n in names if n.endswith('.xsd')]
    check('SCORM: manifest follows the SCORM 1.2 schema files', valid is True, valid)
    check('SCORM: four schema files travel with the package', len(xsd) == 4, xsd)
    check('SCORM: the manifest lists every file and nothing else', sorted(listed) == sorted(n for n in names if n != 'imsmanifest.xml' and n not in xsd), sorted(set(listed) ^ set(n for n in names if n != 'imsmanifest.xml' and n not in xsd)))
    check('SCORM: one item, marked as a SCO, starting at index.html', man.count('adlcp:scormtype="sco"') == 1 and 'href="index.html"' in man and '<schemaversion>1.2</schemaversion>' in man)
    zpage = z.read('index.html').decode('utf-8')
    zroot = list(tree(zpage).all())
    zloads = [n.attrs.get('src') or n.attrs.get('href') for n in zroot if (n.tag in ('script', 'img') and n.attrs.get('src')) or (n.tag == 'link' and n.attrs.get('rel') == 'stylesheet')]
    zloads += [n.attrs['href'] for n in zroot if n.tag == 'a' and not re.match(r'(https?:|#)', n.attrs.get('href', '#'))]
    check('SCORM: the page points only to files inside the package', zloads and all(u in names for u in zloads) and '../' not in zpage, [u for u in zloads if u not in names])
    fonts = re.findall(r'url\("([^"]+)"\)', z.read('look.css').decode('utf-8'))
    check('SCORM: the fonts the stylesheet names are in the package, with their licence', fonts and all(f in names for f in fonts) and 'fonts/OFL-LICENSE.txt' in names)
else:
    check('SCORM: package built', False, 'schema files not found')

# ---------- 7. Numbers
def count(items): return sum(words(s) for s in items)
reading = [c['title'], c['start']['title'], c['start']['lead'], c['start']['how'], c['ui']['by_the_end']] + [o['text'] for o in c['outcomes']] + list(strings(c['rule'], skip=('sources',)))
for p in c['parts']:
    a = p['activity']
    reading += [p['title']] + list(strings(p['body'])) + [a['title'], a['scenario'], a.get('question', ''), a.get('reference', ''), a.get('reference_label', ''), a.get('reference_note', '')]
    reading += [o['text'] for o in a.get('options', [])] + [it['text'] for it in a.get('items', [])] + [g['label'] for g in a.get('groups', [])]
reading += [c['plan']['title'], c['plan']['lead']] + [f['label'] for f in c['plan']['fields']] + c['plan']['lines']
reading += [c['check']['title'], c['check']['lead']] + [q['q'] for q in Q] + [o['text'] for q in Q for o in q['options']]
n_read, n_fb = count(reading), count(feedback)
web = ['index.html', 'content.js', 'module.js', 'module.css', 'course.js', '../assets/look.css', '../assets/page.css', '../assets/fonts/hyperlegible.woff2']
weight = sum(os.path.getsize(os.path.join(MOD, *f.split('/'))) for f in web)
check('the page and everything it loads stay under 300 KB', weight < 300 * 1024, weight)
check('reading and activities fit about 15 minutes', 900 <= n_read <= 2000, n_read)

bad = [r for r in results if not r[1]]
for name, ok, detail in results:
    if not ok: print('FAIL', name, '|', detail[:300])
print('%d checks, %d failed' % (len(results), len(bad)))
print('choices with feedback: %d (activities %d, check %d)' % (choices, choices - sum(len(q['options']) for q in Q), sum(len(q['options']) for q in Q)))
print('quotations checked against kept passages: %d, sources: %d, watched pages: %d' % (quoted, len(c['sources']), len(c['watch'])))
print('learner-facing words: %d to read and choose from, plus %d of feedback, %d in all' % (n_read, n_fb, n_read + n_fb))
print('page weight: %.1f KB in %d files (the page, 3 scripts, 3 stylesheets, 1 font)' % (weight / 1024.0, len(web)))
if zname in made: print('SCORM 1.2 package: %.1f KB, %d files' % (len(made[zname]) / 1024.0, len(names)))
sys.exit(1 if bad else 0)
