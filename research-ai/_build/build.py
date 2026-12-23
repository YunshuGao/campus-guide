# Builds the module from one content file, content.json.
#   python build.py
# It writes ../index.html and ../content.js for the website, and ../files/<zip>, a SCORM 1.2 package.
# Needs Python 3. Checking the SCORM manifest against the schema files needs lxml.
import html, io, json, os, re, shutil, sys, tempfile, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
MOD = os.path.dirname(HERE)                      # the module's folder
SITE = os.path.dirname(MOD)                      # the site it sits in
ZIPNAME = 'using-generative-ai-in-your-research-degree-scorm12.zip'
XSD_FROM = os.path.join(SITE, 'files', 'lesson-01-make-your-first-page-scorm12.zip')   # holds the four SCORM 1.2 schema files
MARK = re.compile(r'\{q:([\w-]+)\|([^}]*)\}')    # a quotation and the source it comes from

MAN = '''<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="research_ai_module" version="1.0" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="module">
    <organization identifier="module">
      <title>%(title)s</title>
      <item identifier="item" identifierref="module_files" isvisible="true">
        <title>%(title)s</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="module_files" type="webcontent" adlcp:scormtype="sco" href="index.html">
%(files)s
    </resource>
  </resources>
</manifest>
'''
BOTH = '<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"><xs:import namespace="http://www.imsproject.org/xsd/imscp_rootv1p1p2" schemaLocation="imscp_rootv1p1p2.xsd"/><xs:import namespace="http://www.adlnet.org/xsd/adlcp_rootv1p2" schemaLocation="adlcp_rootv1p2.xsd"/></xs:schema>'


def load():
    with io.open(os.path.join(HERE, 'content.json'), encoding='utf-8') as f:
        return json.load(f)

def e(s): return html.escape(str(s), quote=False)
def at(s): return html.escape(str(s), quote=True)
def say(text, **v): return re.sub(r'\{(\w+)\}', lambda m: str(v.get(m.group(1), m.group(0))), text)

def t(s):
    """Text for the page. {q:source|words} becomes "words" in quotation marks."""
    out, pos = [], 0
    for m in MARK.finditer(s):
        out += [e(s[pos:m.start()]), '"', e(m.group(2)), '"']
        pos = m.end()
    out.append(e(s[pos:]))
    return ''.join(out)

def blocks(body):
    out = []
    for b in body:
        if 'p' in b: out.append('<p>%s</p>' % t(b['p']))
        if 'ul' in b: out.append('<ul>\n%s\n</ul>' % '\n'.join('<li>%s</li>' % t(x) for x in b['ul']))
    return '\n'.join(out)

def options(name, opts):
    return '\n'.join('<label class="opt"><input type="radio" name="%s" value="%d"><span>%s</span></label>' % (name, i, t(o['text'])) for i, o in enumerate(opts))

def activity(a, ui):
    out = ['<div class="box act">', '<h3>%s</h3>' % t(a['title']), '<p>%s</p>' % t(a['scenario'])]
    if a.get('reference'):
        out.append('<div class="key">\n<p><b>%s</b> %s</p>\n<p>%s</p>\n</div>' % (t(a['reference_label']), t(a['reference_note']), t(a['reference'])))
    if a['kind'] == 'choice':
        out.append('<fieldset id="%s">\n<legend>%s</legend>\n%s\n</fieldset>' % (a['id'], t(a['question']), options(a['id'], a['options'])))
    else:
        for i, it in enumerate(a['items']):
            radios = '\n'.join('<label class="opt"><input type="radio" name="%si%d" value="%s"><span>%s</span></label>' % (a['id'], i, at(g['id']), e(g['label'])) for g in a['groups'])
            out.append('<div class="sortitem">\n<fieldset id="%si%d">\n<legend>%d. %s</legend>\n<div class="groups">\n%s\n</div>\n</fieldset>\n<div id="%si%df" class="fbk"></div>\n</div>' % (a['id'], i, i + 1, t(it['text']), radios, a['id'], i))
    out.append('<p class="row"><button type="button" class="btn" data-check="%s">%s</button></p>' % (a['id'], e(ui['check_one'] if a['kind'] == 'choice' else ui['check_many'])))
    out.append('<div id="%sf" class="fbk" aria-live="polite"></div>' % a['id'])
    out.append('</div>')
    return '\n'.join(out)

def plan_text(c, rule='', tools='', tasks=''):
    return '\n'.join(say(l, rule=rule or c['plan']['empty'], tools=tools, tasks=tasks) for l in c['plan']['lines'])

def design_map(c):
    rows = []
    for o in c['outcomes']:
        parts = [i + 1 for i, p in enumerate(c['parts']) if p['outcome'] == o['id']]
        qs = [str(i + 1) for i, q in enumerate(c['check']['questions']) if q['outcome'] == o['id']]
        rows.append((o['text'], ', '.join(say(c['about']['map_part'], n=n) for n in parts), say(c['about']['map_questions'], list=' and '.join(qs))))
    return rows

def page(c, scorm=False, zipkb=0):
    ui, ab, ss = c['ui'], c['about'], c['sources_section']
    css = ['look.css', 'page.css', 'module.css'] if scorm else ['../assets/look.css', '../assets/page.css', 'module.css']
    src = dict((s['id'], s) for s in c['sources'])
    w = []
    w.append('<!doctype html>')
    w.append('<html lang="en-AU">')
    w.append('<head>')
    w.append('<meta charset="utf-8">')
    w.append('<meta name="viewport" content="width=device-width,initial-scale=1">')
    w.append('<title>%s | %s</title>' % (e(c['title']), e(c['title_tail'])))
    w.append('<meta name="description" content="%s">' % at(c['description']))
    w.append('<meta name="robots" content="noindex">')
    w.append('<link rel="icon" href="data:,">')
    for f in css: w.append('<link rel="stylesheet" href="%s">' % f)
    w.append('</head>')
    w.append('<body>')
    w.append('<!-- Built from _build/content.json by _build/build.py. Edit the content file, then build again. -->')
    w.append('<a class="skip" href="#main">%s</a>' % e(ui['skip']))
    w.append('<header class="top on-ink">\n<div class="wrap top-in">\n<div><h1>%s</h1></div>\n<p class="top-side">%s</p>\n</div>\n</header>' % (e(c['title']), '<br>'.join(e(x) for x in c['side'])))
    w.append('<main id="main" class="wrap" tabindex="-1">')
    w.append('<noscript><p class="fb bad"><b>%s</b> %s</p></noscript>' % (e(ui['noscript_head']), e(ui['noscript'])))

    # Before you start: who it is for, the outcomes, the progress list, the university's own rule
    steps = [('#' + p['id'], say(ui['part'], n=i + 1, title=p['title'])) for i, p in enumerate(c['parts'])] + [('#plan', c['plan']['title']), ('#check', c['check']['title'])]
    w.append('<section id="start" aria-labelledby="start-h">')
    w.append('<h2 id="start-h">%s</h2>' % e(c['start']['title']))
    w.append('<div class="two">')
    w.append('<div>')
    w.append('<p class="lead">%s</p>' % t(c['start']['lead']))
    w.append('<p>%s</p>' % e(ui['by_the_end']))
    w.append('<ul>\n%s\n</ul>' % '\n'.join('<li>%s</li>' % t(o['text']) for o in c['outcomes']))
    w.append('<p>%s</p>' % t(c['start']['how']))
    w.append('</div>')
    w.append('<nav aria-labelledby="steps-h">')
    w.append('<h3 id="steps-h">%s</h3>' % e(ui['progress_title']))
    w.append('<p id="stepsum" class="muted">%s</p>' % e(say(ui['steps_done'], n=0, total=len(steps))))
    w.append('<ol id="steps" class="plain steps">\n%s\n</ol>' % '\n'.join('<li><a href="%s">%s</a><span class="st">%s</span></li>' % (h, e(x), e(ui['todo'])) for h, x in steps))
    w.append('<p id="saved" class="saved" role="status"></p>')
    w.append('</nav>')
    w.append('</div>')
    w.append('<div class="box rule">')
    w.append('<h3>%s</h3>' % t(c['rule']['title']))
    for x in c['rule']['text']: w.append('<p>%s</p>' % t(x))
    w.append('<label class="lab" for="rule">%s</label>' % t(c['rule']['label']))
    w.append('<input type="text" id="rule" maxlength="300" autocomplete="off">')
    w.append('</div>')
    w.append('</section>')

    # The four parts
    for i, p in enumerate(c['parts']):
        w.append('<section id="%s" aria-labelledby="%s-h">' % (p['id'], p['id']))
        w.append('<h2 id="%s-h">%s</h2>' % (p['id'], e(say(ui['part'], n=i + 1, title=p['title']))))
        w.append(blocks(p['body']))
        w.append(activity(p['activity'], ui))
        w.append('<p class="srcline">%s %s.</p>' % (e(ui['sources_for_part']), ', '.join('<a href="#src-%s">%s</a>' % (s, e(src[s]['short'])) for s in p['sources'])))
        w.append('</section>')

    # The plan
    pl = c['plan']
    w.append('<section id="plan" aria-labelledby="plan-h">')
    w.append('<h2 id="plan-h">%s</h2>' % e(pl['title']))
    w.append('<p class="lead">%s</p>' % t(pl['lead']))
    w.append('<div class="fields">')
    for f in pl['fields']:
        w.append('<div><label class="lab" for="%s">%s</label><input type="text" id="%s" maxlength="%d" autocomplete="off"></div>' % (f['id'], e(f['label']), f['id'], f['max']))
    w.append('</div>')
    w.append('<label class="lab planlab" for="plantext">%s</label>' % e(ui['plan_label']))
    w.append('<textarea id="plantext" rows="16" readonly>%s</textarea>' % e(plan_text(c)))
    w.append('<p class="row"><button type="button" class="btn" id="copy">%s</button><span id="copied" role="status"></span></p>' % e(ui['copy']))
    w.append('</section>')

    # The check
    ck = c['check']
    w.append('<section id="check" aria-labelledby="check-h">')
    w.append('<h2 id="check-h">%s</h2>' % e(ck['title']))
    w.append('<p class="lead">%s</p>' % t(ck['lead']))
    w.append('<div class="quiz">')
    for i, q in enumerate(ck['questions']):
        n = i + 1
        w.append('<fieldset class="q" id="q%d">\n<legend>%d. %s</legend>\n%s\n<div id="q%df" class="fbk"></div>\n</fieldset>' % (n, n, t(q['q']), options('q%d' % n, q['options']), n))
    w.append('</div>')
    w.append('<p class="row"><button type="button" class="btn" data-check="check">%s</button></p>' % e(ui['check_many']))
    w.append('<div id="result" role="status" tabindex="-1"></div>')
    w.append('</section>')

    # Sources and review
    w.append('<section id="sources" aria-labelledby="sources-h">')
    w.append('<h2 id="sources-h">%s</h2>' % e(ss['title']))
    w.append('<p class="lead">%s</p>' % t(ss['lead']))
    w.append('<ul class="plain sources">')
    for s in c['sources']:
        w.append('<li id="src-%s"><b>%s</b><span>%s %s. %s %s.</span><span>%s %s</span><span><a href="%s">%s</a></span></li>' % (
            s['id'], e(s['name']), e(ss['dated_label']), e(s['dated']), e(ss['read_label']), e(s['read']), e(ss['used_label']), e(s['used']), at(s['url']), e(s['url'])))
    w.append('</ul>')
    w.append('<h3>%s</h3>' % e(ss['watch_title']))
    w.append('<p>%s</p>' % t(ss['watch_lead']))
    w.append('<ul class="plain sources">')
    for s in c['watch']:
        w.append('<li><b>%s</b><span>%s</span><span><a href="%s">%s</a></span></li>' % (e(s['name']), e(s['note']), at(s['url']), e(s['url'])))
    w.append('</ul>')
    w.append('<h3>%s</h3>' % e(ss['review_title']))
    w.append('<ul>\n%s\n</ul>' % '\n'.join('<li>%s</li>' % t(x) for x in c['review']))
    w.append('</section>')

    # About this sample, for a selection panel
    w.append('<section id="about" class="about" aria-labelledby="about-h">')
    w.append('<h2 id="about-h">%s</h2>' % e(ab['title']))
    for x in ab['intro']: w.append('<p>%s</p>' % t(x))
    w.append('<h3>%s</h3>' % e(ab['built_title']))
    for x in ab['built']: w.append('<p>%s</p>' % t(x))
    if not scorm:
        w.append('<ul class="plain links">\n%s\n</ul>' % '\n'.join('<li><a href="%s">%s</a></li>' % (at(say(l['href'], zip=ZIPNAME)), e(say(l['text'], zipkb=zipkb))) for l in ab['links']))
    if ab['tested']:
        w.append('<h3>%s</h3>' % e(ab['tested_title']))
        if ab['tested_lead']: w.append('<p>%s</p>' % t(ab['tested_lead']))
        w.append('<ul>\n%s\n</ul>' % '\n'.join('<li>%s</li>' % t(x) for x in ab['tested']))
    w.append('<h3>%s</h3>' % e(ab['not_title']))
    w.append('<ul>\n%s\n</ul>' % '\n'.join('<li>%s</li>' % t(x) for x in ab['not_done']))
    w.append('<h3 id="map-h">%s</h3>' % e(ab['map_title']))
    w.append('<p>%s</p>' % t(ab['map_lead']))
    w.append('<div class="scroll" role="region" aria-labelledby="map-h" tabindex="0">')
    w.append('<table class="map">\n<thead><tr>%s</tr></thead>\n<tbody>' % ''.join('<th scope="col">%s</th>' % e(x) for x in ab['map_head']))
    for row in design_map(c): w.append('<tr><th scope="row">%s</th><td>%s</td><td>%s</td></tr>' % tuple(e(x) for x in row))
    w.append('</tbody>\n</table>')
    w.append('</div>')
    w.append('<h3>%s</h3>' % e(ab['sent_title']))
    sent = [ab['sent'][0], ab['sent_in_package']] if scorm else ab['sent']
    for x in sent: w.append('<p>%s</p>' % t(x))
    w.append('<p class="row"><button type="button" class="btn quiet" id="showsent">%s</button><button type="button" class="btn quiet" id="clear">%s</button></p>' % (e(ui['show_sent']), e(ui['clear'])))
    w.append('<div id="sent" aria-live="polite"></div>')
    w.append('</section>')
    w.append('</main>')
    w.append('<footer class="wrap foot">\n<p>%s. %s.</p>\n<p>%s <a href="#sources">%s</a></p>\n</footer>' % (e(c['title']), e(c['author_line']), e(say(ui['footer'], reviewed=c['reviewed'])), e(ss['title'])))
    for f in ('course.js', 'content.js', 'module.js'): w.append('<script src="%s"></script>' % f)
    w.append('</body>')
    w.append('</html>')
    return '\n'.join(w) + '\n'

def content_js(c):
    """What the script needs from the content file: the answers, the notes and the words it shows."""
    def act(a):
        if a['kind'] == 'choice':
            return {'id': a['id'], 'kind': 'choice', 'options': [{'right': bool(o['right']), 'feedback': o['feedback']} for o in a['options']]}
        return {'id': a['id'], 'kind': 'sort', 'groups': a['groups'], 'items': [{'group': it['group'], 'why': it['why']} for it in a['items']]}
    m = {'id': c['id'], 'ui': c['ui'],
         'parts': [{'id': p['id'], 'title': p['title'], 'activity': act(p['activity'])} for p in c['parts']],
         'plan': {'lines': c['plan']['lines'], 'empty': c['plan']['empty']},
         'check': {'questions': [{'part': q['part'], 'options': [{'right': bool(o['right']), 'feedback': o['feedback']} for o in q['options']]} for q in c['check']['questions']]}}
    return '/* Built from _build/content.json by _build/build.py. Edit the content file, not this one. */\nwindow.MODULE = ' + json.dumps(m, ensure_ascii=False, indent=1).replace('</', '<\\/') + ';\n'

def read(*path):
    with open(os.path.join(*path), 'rb') as f: return f.read()

def package(c):
    """The SCORM 1.2 package as bytes, and whether its manifest follows the SCORM 1.2 schema files (None = not checked)."""
    with zipfile.ZipFile(XSD_FROM) as z:
        xsd = dict((n, z.read(n)) for n in z.namelist() if n.endswith('.xsd') and '/' not in n)
    own = [('index.html', page(c, scorm=True).encode('utf-8')), ('content.js', content_js(c).encode('utf-8')),
           ('module.js', read(MOD, 'module.js')), ('module.css', read(MOD, 'module.css')), ('course.js', read(MOD, 'course.js')),
           ('look.css', read(SITE, 'assets', 'look.css')), ('page.css', read(SITE, 'assets', 'page.css')),
           ('fonts/hyperlegible.woff2', read(SITE, 'assets', 'fonts', 'hyperlegible.woff2')),
           ('fonts/hyperlegible-mono.woff2', read(SITE, 'assets', 'fonts', 'hyperlegible-mono.woff2')),
           ('fonts/OFL-LICENSE.txt', read(SITE, 'assets', 'fonts', 'OFL-LICENSE.txt'))]
    man = MAN % {'title': e(c['title']), 'files': '\n'.join('      <file href="%s"/>' % n for n, _ in own)}
    valid = None
    try:
        from lxml import etree
    except ImportError:
        etree = None
    if etree is not None:
        tmp = tempfile.mkdtemp(prefix='scorm12-')
        try:
            for n, data in xsd.items():
                with open(os.path.join(tmp, n), 'wb') as f: f.write(data)
            rules = etree.XMLSchema(etree.fromstring(BOTH, base_url='file:///' + os.path.join(tmp, 'both.xsd').replace(os.sep, '/')))
            valid = bool(rules.validate(etree.fromstring(man.encode('utf-8'))))
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, 'w', zipfile.ZIP_DEFLATED) as z:
        for n, data in [('imsmanifest.xml', man.encode('utf-8'))] + sorted(xsd.items()) + own:
            info = zipfile.ZipInfo(n, date_time=(2026, 1, 1, 0, 0, 0))       # a fixed date, so the same content gives the same file
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            z.writestr(info, data)
    return buf.getvalue(), valid

def render(c):
    """Everything the build writes, as a dict of file name to bytes, plus the manifest result."""
    pkg, valid = package(c) if os.path.exists(XSD_FROM) else (None, None)
    out = {'index.html': page(c, zipkb=int(round(len(pkg) / 1024.0)) if pkg else 0).encode('utf-8'), 'content.js': content_js(c).encode('utf-8')}
    if pkg: out['files/' + ZIPNAME] = pkg
    return out, valid

def main():
    c = load()
    out, valid = render(c)
    for name, data in out.items():
        path = os.path.join(MOD, *name.split('/'))
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'wb') as f: f.write(data)
        print('wrote %-62s %7d bytes' % (name, len(data)))
    if 'files/' + ZIPNAME not in out: print('SCORM package skipped: the schema files were not found at', XSD_FROM)
    else: print('SCORM 1.2 manifest:', {True: 'follows the schema files', False: 'BROKEN', None: 'not checked, lxml is not installed'}[valid])
    return 0 if valid is not False else 1

if __name__ == '__main__':
    sys.exit(main())
