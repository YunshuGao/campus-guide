# Browser checks for the module, in Microsoft Edge driven by Playwright.
#   python test_browser.py [--axe axe.min.js] [--scorm-api scorm12.min.js] [--shots folder]
# --axe is the axe-core script. --scorm-api is the SCORM 1.2 build of scorm-again, a stand-in runtime.
# Without them, those two groups of checks are skipped and the script says so.
import sys
sys.dont_write_bytecode = True
import argparse, functools, http.server, json, os, shutil, tempfile, threading, zipfile
from playwright.sync_api import sync_playwright
import build

ap = argparse.ArgumentParser()
ap.add_argument('--axe'); ap.add_argument('--scorm-api'); ap.add_argument('--shots')
args = ap.parse_args()
c = build.load()
ui = c['ui']
KEY = c['id']
RIGHT = dict((p['activity']['id'], [o['right'] for o in p['activity']['options']].index(True)) for p in c['parts'] if p['activity']['kind'] == 'choice')
SORT = [p['activity'] for p in c['parts'] if p['activity']['kind'] == 'sort'][0]
GROUPS = [g['id'] for g in SORT['groups']]
Q = c['check']['questions']
QRIGHT = [[o['right'] for o in q['options']].index(True) for q in Q]
AXE = open(args.axe, encoding='utf-8').read() if args.axe else None
RULES = "{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}"

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def serve(folder):
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=folder))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d' % srv.server_address[1]

bad, total, skipped = [], [0], []
def check(name, cond, extra=''):
    total[0] += 1
    print(('ok   ' if cond else 'FAIL ') + name + ('' if cond else '   <- ' + str(extra)[:400]))
    if not cond: bad.append(name)

def watch(pg, base):
    seen = {'errors': [], 'outside': [], 'failed': [], 'bytes': 0, 'files': [], 'sizes': []}
    pg.on('console', lambda m: seen['errors'].append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: seen['errors'].append(str(e)))
    pg.on('request', lambda r: seen['outside'].append(r.url) if not r.url.startswith((base, 'data:', 'about:', 'blob:')) else None)
    def done(r):
        if r.status >= 400: seen['failed'].append('%d %s' % (r.status, r.url))
        elif r.url.startswith(base):
            try: n = len(r.body()); seen['bytes'] += n; seen['files'].append(r.url[len(base):]); seen['sizes'].append(n)
            except Exception: pass
    pg.on('response', done)
    return seen

def ready(pg): pg.wait_for_selector('html[data-ready]', state='attached')
def axe(pg, name):
    if not AXE: return
    pg.evaluate(AXE)
    v = pg.evaluate('async () => (await axe.run(document, %s)).violations.map(v => v.id + ": " + v.nodes.length + " " + v.nodes[0].target.join(" "))' % RULES)
    check('axe finds nothing: ' + name, not v, v)

# ---- keyboard only: every move below is a key press
def active(pg, sel): return pg.evaluate('s => !!document.activeElement && document.activeElement.matches(s)', sel)
def tab_to(pg, sel, back=False, limit=400):
    for _ in range(limit):
        pg.keyboard.press('Shift+Tab' if back else 'Tab')
        if active(pg, sel): return True
    return False
def ring(pg):
    return pg.evaluate('() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2; }')
def choose(pg, group, index):
    """Tab into a group of choices and pick one with Space or the arrow keys."""
    ok = tab_to(pg, group + ' input')
    seen = ring(pg)
    if index == 0: pg.keyboard.press('Space')
    for _ in range(index): pg.keyboard.press('ArrowDown')
    return ok and seen and pg.evaluate('([g, i]) => document.querySelectorAll(g + " input")[i].checked', [group, index])
def press(pg, sel):
    ok = tab_to(pg, sel)
    seen = ring(pg)
    pg.keyboard.press('Enter')
    return ok and seen
def text(pg, sel): return pg.evaluate('s => { const e = document.querySelector(s); return e ? e.innerText.replace(/\\s+/g, " ").trim() : null; }', sel)

site, BASE = serve(build.SITE)
URL = BASE + '/research-ai/index.html'
shots = args.shots
if shots: os.makedirs(shots, exist_ok=True)

with sync_playwright() as p:
    br = p.chromium.launch(channel='msedge')
    print('browser:', br.browser_type.name, br.version)

    # 1. Every width: no errors, nothing from outside, no sideways scroll, axe clean
    for width in (320, 375, 768, 1280):
        ctx = br.new_context(viewport={'width': width, 'height': 860}); pg = ctx.new_page(); seen = watch(pg, BASE)
        pg.goto(URL); ready(pg); pg.wait_for_timeout(400)
        check('%d px: no console or page errors' % width, not seen['errors'], seen['errors'])
        check('%d px: no request leaves the site' % width, not seen['outside'], seen['outside'])
        check('%d px: no file is missing' % width, not seen['failed'], seen['failed'])
        check('%d px: no sideways scroll' % width, pg.evaluate('document.documentElement.scrollWidth - window.innerWidth') <= 0, pg.evaluate('document.documentElement.scrollWidth'))
        axe(pg, '%d px, fresh page' % width)
        if width == 1280:
            print('     loaded at 1280 px: %d files, %.1f KB: %s' % (len(seen['files']), seen['bytes'] / 1024.0, ', '.join('%s %d' % (f.split('/')[-1], n) for f, n in zip(seen['files'], seen['sizes']))))
            check('1280 px: only the one font in use is fetched', sum(1 for f in seen['files'] if f.endswith('.woff2')) == 1, seen['files'])
            check('1280 px: nothing is stored before the learner acts', pg.evaluate('localStorage.length') == 0 and pg.evaluate('document.cookie') == '')
            if shots: pg.screenshot(path=os.path.join(shots, 'desktop-1-top.png'))
        if width == 375 and shots: pg.screenshot(path=os.path.join(shots, 'phone-1-top.png'))
        ctx.close()

    # 2. The whole module by keyboard alone, at two widths, then a reload
    for width in (1280, 375):
        ctx = br.new_context(viewport={'width': width, 'height': 860 if width > 400 else 812}, permissions=['clipboard-read', 'clipboard-write'])
        pg = ctx.new_page(); seen = watch(pg, BASE); pg.goto(URL); ready(pg)
        tag = '%d px keyboard: ' % width
        pg.keyboard.press('Tab')
        check(tag + 'the first Tab stop is the skip link, and it shows', active(pg, 'a.skip') and pg.evaluate('document.activeElement.getBoundingClientRect().left >= 0'))
        pg.keyboard.press('Enter')
        check(tag + 'the skip link moves focus to the main part', active(pg, '#main'))
        check(tag + 'the rule box is reached and takes typing', tab_to(pg, '#rule') and ring(pg))
        pg.keyboard.type('Research integrity policy, section 4')
        # Activity 1: a wrong answer first, then the right one
        check(tag + 'activity 1, first option chosen with Space', choose(pg, '#a1', 0))
        check(tag + 'activity 1, Check my answer pressed with Enter', press(pg, '[data-check="a1"]'))
        check(tag + 'activity 1, the wrong answer gets its own note', (text(pg, '#a1f') or '').startswith(ui['not_yet']) and c['parts'][0]['activity']['options'][0]['feedback'] in text(pg, '#a1f'), text(pg, '#a1f'))
        check(tag + 'activity 1, the note sits in a live region', pg.evaluate('document.querySelector("#a1f").getAttribute("aria-live")') == 'polite')
        ok = tab_to(pg, '#a1 input', back=True)
        for _ in range(RIGHT['a1']): pg.keyboard.press('ArrowDown')
        check(tag + 'activity 1, back with Shift+Tab and arrows to the right option; the old note clears', ok and text(pg, '#a1f') == '' and pg.evaluate('i => document.querySelectorAll("#a1 input")[i].checked', RIGHT['a1']))
        press(pg, '[data-check="a1"]')
        check(tag + 'activity 1, the right answer is told in words', (text(pg, '#a1f') or '').startswith(ui['right']), text(pg, '#a1f'))
        # Activity 2: six items into three groups
        ok = all(choose(pg, '#a2i%d' % i, GROUPS.index(it['group'])) for i, it in enumerate(SORT['items']))
        check(tag + 'activity 2, six items sorted with the keyboard', ok)
        press(pg, '[data-check="a2"]')
        check(tag + 'activity 2, six of six and a note under each', (text(pg, '#a2f') or '').startswith('6 of 6') and all(SORT['items'][i]['why'] in (text(pg, '#a2i%df' % i) or '') for i in range(6)), text(pg, '#a2f'))
        for a in ('a3', 'a4'):
            choose(pg, '#' + a, RIGHT[a]); press(pg, '[data-check="%s"]' % a)
            check(tag + 'activity %s, right answer and note' % a[1], (text(pg, '#%sf' % a) or '').startswith(ui['right']), text(pg, '#%sf' % a))
        # The plan
        tab_to(pg, '#tools'); pg.keyboard.type('A writing assistant my university provides')
        tab_to(pg, '#tasks'); pg.keyboard.type('Grammar checks and section order')
        tab_to(pg, '#plantext')
        plan = pg.evaluate('document.querySelector("#plantext").value')
        check(tag + 'the plan fills in from the three boxes', all(x in plan for x in ('Research integrity policy, section 4', 'A writing assistant my university provides', 'Grammar checks and section order')), plan[:200])
        check(tag + 'Copy the plan pressed with Enter', press(pg, '#copy'))
        pg.wait_for_timeout(250)
        check(tag + 'the plan is on the clipboard and the page says so', text(pg, '#copied') == ui['copied'] and pg.evaluate('navigator.clipboard.readText()').replace('\r\n', '\n') == plan, text(pg, '#copied'))
        # The check
        ok = all(choose(pg, '#q%d' % (i + 1), k) for i, k in enumerate(QRIGHT))
        check(tag + 'eight questions answered with the keyboard', ok)
        press(pg, '[data-check="check"]')
        check(tag + 'focus moves to the result, which says 8 of 8', active(pg, '#result') and build.say(ui['result'], n=8, total=8) in (text(pg, '#result') or ''), text(pg, '#result'))
        check(tag + 'every question shows the note for the chosen option', all(Q[i]['options'][k]['feedback'] in (text(pg, '#q%df' % (i + 1)) or '') for i, k in enumerate(QRIGHT)))
        check(tag + 'progress reads 6 of 6 and each step says Done', text(pg, '#stepsum') == build.say(ui['steps_done'], n=6, total=6) and pg.evaluate('[...document.querySelectorAll("#steps .st")].every(e => e.textContent === "%s")' % ui['done']), text(pg, '#stepsum'))
        check(tag + 'the page says where the answers are saved', text(pg, '#saved') == ui['saved_browser'], text(pg, '#saved'))
        check(tag + 'no sideways scroll with every note open', pg.evaluate('document.documentElement.scrollWidth - window.innerWidth') <= 0)
        axe(pg, '%d px, every activity answered' % width)
        check(tag + 'what a course would receive: completed, 100', press(pg, '#showsent') and 'completed' in (text(pg, '#sent') or '') and 'cmi.core.score.raw 100' in (text(pg, '#sent') or ''), (text(pg, '#sent') or '')[:300])
        stored = pg.evaluate('localStorage.getItem("%s")' % KEY) or ''
        check(tag + 'one small item in this browser, no cookie', pg.evaluate('localStorage.length') == 1 and 0 < len(stored) < 1200 and pg.evaluate('document.cookie') == '', len(stored))
        if shots:
            pg.evaluate('document.querySelector("#part2 .act").scrollIntoView()'); pg.wait_for_timeout(200)
            pg.screenshot(path=os.path.join(shots, ('desktop' if width > 400 else 'phone') + '-2-activity.png'))
            pg.evaluate('document.querySelector("#q7").scrollIntoView()'); pg.wait_for_timeout(200)
            pg.screenshot(path=os.path.join(shots, ('desktop' if width > 400 else 'phone') + '-3-result.png'))
            for where in ('part1', 'plan', 'sources', 'about'):
                pg.evaluate('s => document.querySelector(s).scrollIntoView()', '#' + where); pg.wait_for_timeout(150)
                pg.screenshot(path=os.path.join(shots, ('desktop' if width > 400 else 'phone') + '-' + where + '.png'))
        # Reload: everything comes back
        pg.reload(); ready(pg); pg.wait_for_timeout(500)
        back = pg.evaluate('''() => ({
          a1: [...document.querySelectorAll('#a1 input')].findIndex(e => e.checked), a3: [...document.querySelectorAll('#a3 input')].findIndex(e => e.checked),
          sort: [...document.querySelectorAll('.sortitem')].map(f => (f.querySelector('input:checked') || {}).value || ''),
          q: [...document.querySelectorAll('.q')].map(f => [...f.querySelectorAll('input')].findIndex(e => e.checked)),
          rule: document.querySelector('#rule').value, tools: document.querySelector('#tools').value, tasks: document.querySelector('#tasks').value,
          plan: document.querySelector('#plantext').value, live: [...document.querySelectorAll('[aria-live]')].map(e => e.getAttribute('aria-live')) })''')
        check(tag + 'after a reload the answers are back', back['a1'] == RIGHT['a1'] and back['a3'] == RIGHT['a3'] and back['sort'] == [it['group'] for it in SORT['items']] and back['q'] == QRIGHT, back)
        check(tag + 'after a reload the notes, the plan and the result are back', (text(pg, '#a1f') or '').startswith(ui['right']) and (text(pg, '#a2f') or '').startswith('6 of 6') and back['plan'] == plan and back['rule'] == 'Research integrity policy, section 4' and '8 of 8' in (text(pg, '#result') or '') and text(pg, '#stepsum') == build.say(ui['steps_done'], n=6, total=6))
        check(tag + 'live regions are switched back on after the reload', back['live'] and all(x == 'polite' for x in back['live']), back['live'])
        check(tag + 'no errors in the whole run', not seen['errors'] and not seen['failed'] and not seen['outside'], seen)
        if width == 1280:
            press(pg, '#clear'); pg.wait_for_timeout(300); ready(pg)
            check(tag + 'Clear my answers empties the page and the browser store', text(pg, '#stepsum') == build.say(ui['steps_done'], n=0, total=6) and pg.evaluate('localStorage.length') == 0, text(pg, '#stepsum'))
        ctx.close()

    # 3. Every choice on the page gives its own feedback
    ctx = br.new_context(viewport={'width': 1280, 'height': 860}); pg = ctx.new_page(); seen = watch(pg, BASE); pg.goto(URL); ready(pg)
    n = 0
    check('pressing Check with nothing chosen says so', pg.click('[data-check="a1"]') is None and (text(pg, '#a1f') or '').startswith(ui['none_head']), text(pg, '#a1f'))
    for part in c['parts']:
        a = part['activity']
        if a['kind'] == 'choice':
            for k, o in enumerate(a['options']):
                pg.click('#%s label:nth-of-type(%d)' % (a['id'], k + 1)); pg.click('[data-check="%s"]' % a['id'])
                got = text(pg, '#%sf' % a['id']) or ''
                ok = o['feedback'] in got and got.startswith(ui['right'] if o['right'] else ui['not_yet']) and pg.evaluate('([s, k]) => document.querySelectorAll(s + " .opt")[k].classList.contains("%s")' % ('is-right' if o['right'] else 'is-not'), ['#' + a['id'], k])
                n += ok
                if not ok: check('feedback for %s option %d' % (a['id'], k + 1), False, got)
        else:
            for i, it in enumerate(a['items']):
                for g in a['groups']:
                    pg.click('#%si%d input[value="%s"]' % (a['id'], i, g['id'])); pg.click('[data-check="%s"]' % a['id'])
                    got = text(pg, '#%si%df' % (a['id'], i)) or ''
                    right = g['id'] == it['group']
                    ok = it['why'] in got and got.startswith(ui['right'] if right else ui['not_yet']) and (right or g['label'] in got)
                    n += ok
                    if not ok: check('feedback for %s item %d group %s' % (a['id'], i + 1, g['id']), False, got)
    for i, q in enumerate(Q):
        for k, o in enumerate(q['options']):
            pg.click('#q%d label:nth-of-type(%d)' % (i + 1, k + 1)); pg.click('[data-check="check"]')
            got = text(pg, '#q%df' % (i + 1)) or ''
            ok = o['feedback'] in got and got.startswith(ui['right'] if o['right'] else ui['not_yet'])
            n += ok
            if not ok: check('feedback for question %d option %d' % (i + 1, k + 1), False, got)
        if i == 2:
            check('with questions unanswered the result says how many, and the module is not complete',
                  build.say(ui['result_blank'], n=5) in (text(pg, '#result') or '') and pg.evaluate('Course.sent.core["cmi.core.lesson_status"]') == 'incomplete', text(pg, '#result'))
    expect = sum(len(p['activity']['options']) if p['activity']['kind'] == 'choice' else len(p['activity']['items']) * len(p['activity']['groups']) for p in c['parts']) + sum(len(q['options']) for q in Q)
    check('every choice gives its own feedback on the page: %d of %d' % (n, expect), n == expect)
    # all wrong: the result names all four parts
    for i, q in enumerate(Q): pg.click('#q%d label:nth-of-type(%d)' % (i + 1, [o['right'] for o in q['options']].index(False) + 1))
    pg.click('[data-check="check"]')
    res = text(pg, '#result') or ''
    check('all wrong: 0 of 8 and four parts to go back to, each a link', build.say(ui['result'], n=0, total=8) in res and pg.evaluate('document.querySelectorAll("#result a").length') == 4 and pg.evaluate('[...document.querySelectorAll("#result a")].every(a => document.querySelector(a.getAttribute("href")))'), res)
    check('all wrong: the score would be 0 and the status completed, because the check has no pass mark', pg.evaluate('Course.sent.core["cmi.core.score.raw"]') == '0' and pg.evaluate('Course.sent.core["cmi.core.lesson_status"]') == 'completed', pg.evaluate('JSON.stringify(Course.sent.core)'))
    # five right of eight gives 63
    for i, q in enumerate(Q):
        k = QRIGHT[i] if i < 5 else [o['right'] for o in q['options']].index(False)
        pg.click('#q%d label:nth-of-type(%d)' % (i + 1, k + 1))
    pg.click('[data-check="check"]')
    check('five of eight: score 63, and the result lists only the parts with a wrong answer', pg.evaluate('Course.sent.core["cmi.core.score.raw"]') == '63' and pg.evaluate('document.querySelectorAll("#result a").length') == len(set(q['part'] for q in Q[5:])), text(pg, '#result'))
    check('no errors in the every-choice run', not seen['errors'] and not seen['failed'], seen['errors'])
    ctx.close()

    # 4. A browser that refuses to store anything
    ctx = br.new_context(viewport={'width': 1280, 'height': 860})
    ctx.add_init_script('Storage.prototype.getItem = Storage.prototype.setItem = Storage.prototype.removeItem = function () { throw new Error("storage is off"); };')
    pg = ctx.new_page(); seen = watch(pg, BASE); pg.goto(URL); ready(pg)
    pg.click('#a1 label:nth-of-type(%d)' % (RIGHT['a1'] + 1)); pg.click('[data-check="a1"]')
    check('storage off: the module still works and says it is not saving', (text(pg, '#a1f') or '').startswith(ui['right']) and text(pg, '#saved') == ui['saved_not'] and not seen['errors'], (text(pg, '#saved'), seen['errors']))
    ctx.close()

    # 5. Reduced motion, and no JavaScript
    ctx = br.new_context(viewport={'width': 1280, 'height': 860}, reduced_motion='reduce'); pg = ctx.new_page(); pg.goto(URL); ready(pg)
    check('reduced motion: no smooth scrolling and no animation', pg.evaluate('getComputedStyle(document.documentElement).scrollBehavior') == 'auto' and pg.evaluate('document.getAnimations().length') == 0)
    ctx.close()
    ctx = br.new_context(viewport={'width': 1280, 'height': 860}, java_script_enabled=False); pg = ctx.new_page(); pg.goto(URL)
    body = pg.inner_text('body')
    check('JavaScript off: the page says so, and the reading, the plan and the sources are there', ui['noscript_head'] in body and c['parts'][3]['title'] in body and c['plan']['lines'][-1] in pg.input_value('#plantext') and c['sources'][0]['url'] in body)
    ctx.close()

    # 6. The SCORM 1.2 package in a stand-in runtime
    if args.scorm_api and os.path.exists(os.path.join(build.MOD, 'files', build.ZIPNAME)):
        T = tempfile.mkdtemp(prefix='research-ai-scorm-')
        try:
            zipfile.ZipFile(os.path.join(build.MOD, 'files', build.ZIPNAME)).extractall(os.path.join(T, 'pkg'))
            shutil.copyfile(args.scorm_api, os.path.join(T, 'scorm12.js'))
            open(os.path.join(T, 'course.html'), 'w', encoding='utf-8').write('''<!doctype html><link rel="icon" href="data:,"><title>Stand-in course</title><style>body{margin:0}iframe{border:0;width:100%;height:100vh}</style>
<script src="scorm12.js"></script><script>
window.calls=[];window.API=new Scorm12API({autocommit:false,logLevel:4});
var saved=sessionStorage.getItem('cmi');if(saved){API.loadFromJSON(JSON.parse(saved),'')}
['LMSInitialize','LMSSetValue','LMSCommit','LMSFinish','LMSGetValue'].forEach(function(n){var f=API[n];API[n]=function(a,b){var r=f.call(API,a,b);var e=API.LMSGetLastError();calls.push([n,a,b,String(r),String(e)]);return r}});
window.keep=function(){sessionStorage.setItem('cmi',JSON.stringify(API.renderCMIToJSONObject?API.renderCMIToJSONObject():API.cmi))}
</script><iframe id="f" src="pkg/index.html" title="module"></iframe>''')
            lms, LBASE = serve(T)
            ctx = br.new_context(viewport={'width': 1280, 'height': 860}); pg = ctx.new_page(); seen = watch(pg, LBASE)
            pg.goto(LBASE + '/course.html'); f = pg.frame_locator('#f'); f.locator('html[data-ready]').wait_for(state='attached')
            val = lambda k: pg.evaluate('k => String(API.LMSGetValue(k))', k)
            check('SCORM: the package finds the runtime and starts as incomplete', val('cmi.core.lesson_status') == 'incomplete', val('cmi.core.lesson_status'))
            check('SCORM: every file in the package loads, none from outside', not seen['failed'] and not seen['outside'] and not seen['errors'], seen)
            f.locator('#a1 label').nth(RIGHT['a1']).click(); f.locator('[data-check="a1"]').click()
            check('SCORM: no score is sent before the check is done', val('cmi.core.score.raw') == '' and val('cmi.core.lesson_status') == 'incomplete', val('cmi.core.score.raw'))
            for i, it in enumerate(SORT['items']): f.locator('#a2i%d input[value="%s"]' % (i, it['group'])).click()
            f.locator('[data-check="a2"]').click()
            for a in ('a3', 'a4'):
                f.locator('#%s label' % a).nth(RIGHT[a]).click(); f.locator('[data-check="%s"]' % a).click()
            for i, k in enumerate(QRIGHT): f.locator('#q%d label' % (i + 1)).nth(k).click()
            f.locator('[data-check="check"]').click()
            check('SCORM: completed with a score of 100 out of 100', val('cmi.core.lesson_status') == 'completed' and val('cmi.core.score.raw') == '100' and val('cmi.core.score.max') == '100' and val('cmi.core.score.min') == '0', (val('cmi.core.lesson_status'), val('cmi.core.score.raw')))
            check('SCORM: one line for each answer, 17 in all', val('cmi.interactions._count') == '17', val('cmi.interactions._count'))
            calls = pg.evaluate('calls')
            wrong = [x for x in calls if x[0] in ('LMSSetValue', 'LMSCommit', 'LMSInitialize') and (x[3] != 'true' or x[4] != '0')]
            check('SCORM: the runtime accepted every value (%d calls)' % len(calls), not wrong, wrong[:5])
            check('SCORM: saved work is well inside the 4,096 character limit', 0 < len(val('cmi.suspend_data')) < 2000, len(val('cmi.suspend_data')))
            check('SCORM: the page says the answers are saved to the course, and hides the clear button', f.locator('#saved').inner_text() == ui['saved_course'] and f.locator('#clear').is_hidden(), f.locator('#saved').inner_text())
            pg.evaluate('keep()'); pg.reload(); f = pg.frame_locator('#f'); f.locator('html[data-ready]').wait_for(state='attached')
            check('SCORM: opened again, the answers and the result come back from the course', f.locator('#a1 input').nth(RIGHT['a1']).is_checked() and '8 of 8' in f.locator('#result').inner_text() and val('cmi.core.lesson_status') == 'completed', val('cmi.core.lesson_status'))
            f.locator('#q1 label').nth([o['right'] for o in Q[0]['options']].index(False)).click(); f.locator('[data-check="check"]').click()
            check('SCORM: a later lower score is reported, and completed is never set back', val('cmi.core.score.raw') == '88' and val('cmi.core.lesson_status') == 'completed', (val('cmi.core.score.raw'), val('cmi.core.lesson_status')))
            if AXE:
                fr = [x for x in pg.frames if x.url.endswith('pkg/index.html')][0]
                fr.evaluate(AXE)
                v = fr.evaluate('async () => (await axe.run(document, %s)).violations.map(v => v.id + ": " + v.nodes.length + " " + v.nodes[0].target.join(" "))' % RULES)
                check('axe finds nothing: the page inside the package', not v, v)
            check('SCORM: no errors in the whole run', not seen['errors'] and not seen['failed'] and not seen['outside'], seen)
            ctx.close(); lms.shutdown()
        finally:
            shutil.rmtree(T, ignore_errors=True)
    else:
        skipped.append('the SCORM run (no --scorm-api)')
    if not AXE: skipped.append('the axe checks (no --axe)')
    br.close()
site.shutdown()
print('%d browser checks, %d failed%s' % (total[0], len(bad), '; skipped: ' + ', '.join(skipped) if skipped else ''))
for b in bad: print('  failed:', b)
sys.exit(1 if bad else 0)
