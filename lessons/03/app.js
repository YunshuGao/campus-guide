/* One engine for every code lab in the course. What a lesson says and checks is in lesson.js; this file runs it. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ words and tasks */

  var L = window.LESSON, TASKS = L.tasks, STRETCH = 'could';
  var QUICK = (L.start || []).map(function (q) {
    var right = q.options.filter(function (o) { return o[1]; })[0];
    return { q: q.q, code: q.code, options: q.options.concat([['I don\'t know yet.', false, q.idk || 'Good to know. The answer is: ' + right[0] + (/[.?]$/.test(right[0]) ? '' : '.')]]) };
  });

  /* ------------------------------------------------------------------ small helpers */

  function $(s, r) { return (r || document).querySelector(s); }
  function all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plain(t) { return String(t || '').toLowerCase().replace(/\s+/g, ' ').replace(/[.!]+$/, '').trim(); }
  function yes(head, text) { return { ok: true, head: head, text: text }; }
  function no(head, text) { return { ok: false, head: head, text: text }; }
  function task(id) { return TASKS.filter(function (t) { return t.id === id; })[0]; }
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ the learner's work */

  var S = { step: 'start', quick: { a: QUICK.map(function () { return null; }), done: false }, t: {}, note: '', exit: null };
  TASKS.forEach(function (t) { S.t[t.id] = { code: '', done: false, tries: 0, hint: 0, guess: '' }; });

  function pack() {
    var t = {};
    TASKS.forEach(function (k) { var w = S.t[k.id]; t[k.id] = [w.code, w.done ? 1 : 0, w.tries, w.hint, w.guess]; });
    return { s: S.step, q: S.quick.a, d: S.quick.done ? 1 : 0, t: t, n: S.note, x: S.exit };
  }
  function unpack(p) {
    if (!p || !p.t) return;
    S.step = p.s || 'start'; S.quick.a = p.q || S.quick.a; S.quick.done = !!p.d; S.note = p.n || ''; S.exit = p.x === undefined ? null : p.x;
    TASKS.forEach(function (k) {
      var w = p.t[k.id];
      if (w) S.t[k.id] = { code: w[0] || '', done: !!w[1], tries: w[2] || 0, hint: w[3] || 0, guess: w[4] || '' };
    });
  }
  function mark() { return TASKS.reduce(function (sum, t) { return sum + (S.t[t.id].done ? t.marks : 0); }, 0); }
  function complete() { return mark() === 100; }
  function save() {
    var ok = Course.save(pack(), S.step, mark(), complete());
    $('#mark').textContent = mark();
    $('#saved').textContent = !ok ? 'Your work could not be saved. Keep this page open until you finish.'
      : Course.isLive() ? 'Your work and mark are saved in your course.' : 'Preview: your work is saved in this browser only.';
    showSent();
  }
  function showSent() {
    if (Course.isLive()) return;
    var c = Course.sent.core, rows = Course.sent.answers.slice(-8).map(function (a) {
      return '<tr><td>' + esc(a.id) + '</td><td>' + esc(a.given.slice(0, 70)) + '</td><td>' + (a.right ? 'right' : 'not yet') + '</td><td>' + a.at + '</td></tr>';
    }).join('');
    $('#sent').innerHTML = '<ul><li>Mark: ' + (c['cmi.core.score.raw'] || 0) + ' of 100</li><li>Status: ' + (c['cmi.core.lesson_status'] || 'not started') +
      '</li><li>Place to come back to: ' + esc(c['cmi.core.lesson_location'] || 'start') + '</li></ul>' +
      (rows ? '<div class="scroll" tabindex="0" role="region" aria-label="Answers sent"><table><caption>Last answers, for the teacher\'s report</caption><thead><tr><th scope="col">Question or task</th><th scope="col">Answer</th><th scope="col">Result</th><th scope="col">Time</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
        : '<p>No answers yet.</p>');
  }

  /* ------------------------------------------------------------------ running the learner's page
     The code runs in a sealed frame: scripts only, no access to this page, the course or the mark. */

  var font = '';
  /* Put a counter in every loop, so a loop that never ends stops by itself and cannot freeze the page. */
  function guard(code) {
    return code.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>|$)/gi, function (all, open, js, close) {
      var out = '', at = 0, re = /\b(for|while)\s*\(|\bdo\s*\{/g, m;
      while ((m = re.exec(js))) {
        var i = re.lastIndex, depth = 1, quote = '';
        if (m[1]) {
          for (; i < js.length && depth; i++) { var c = js.charAt(i); if (quote) { if (c === quote) quote = ''; } else if (c === '"' || c === '\'') quote = c; else if (c === '(') depth++; else if (c === ')') depth--; }
          while (/\s/.test(js.charAt(i))) i++;
          if (js.charAt(i) !== '{') continue;
          i++;
        }
        out += js.slice(at, i) + 'if((window.__turns=(window.__turns||0)+1)>4000)throw new Error("endless loop");'; at = i; re.lastIndex = i;
      }
      return open + out + js.slice(at) + close;
    });
  }
  function pageOf(code) {
    var css = font + 'html{color-scheme:light}html:focus-visible{outline:3px solid #10243E;outline-offset:-3px}body{margin:0;padding:22px;background:#EAF1F7;color:#10243E;font:400 18px/1.5 Hyperlegible,"Segoe UI",Verdana,sans-serif}' +
      'h1{font-size:27px;line-height:1.2;margin:0 0 16px;font-weight:720}h2{font-size:22px;line-height:1.25;margin:0 0 12px;font-weight:720}h3{font-size:19px;line-height:1.3;margin:0 0 10px;font-weight:720}button{font:650 17px/1.2 Hyperlegible,"Segoe UI",Verdana,sans-serif;color:#10243E;background:#FFC72C;border:2px solid #10243E;border-bottom-width:6px;border-radius:10px;padding:11px 18px 9px;margin:0 8px 10px 0;cursor:pointer}' +
      'button:active{border-bottom-width:2px;margin-top:4px}button:focus-visible{outline:3px solid #1B57B0;outline-offset:3px}' +
      'img{max-width:100%}lab-message{display:block;position:fixed;left:12px;right:12px;top:12px;background:#10243E;color:#fff;padding:12px 14px;border-radius:6px;font:600 17px/1.4 Hyperlegible,"Segoe UI",Verdana,sans-serif;cursor:pointer;z-index:9}';
    var helper = '(' + function () {
      var err = '', alerts = [];
      function box(text) { var m = document.createElement('lab-message'); m.setAttribute('role', 'status'); m.textContent = text; m.onclick = function () { m.remove(); }; document.documentElement.appendChild(m); }
      window.alert = function (m) { alerts.push(String(m)); box(String(m)); };
      function look(c) {
        var o = { kind: 'done', n: 0, vals: [] }, el;
        if (c.type) { el = document.querySelector(c.type[0]); if (el) { el.value = c.type[1]; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); } }
        if (c.pick) { el = document.querySelector(c.pick[0]); if (el) { [].forEach.call(el.options || [], function (p, i) { if (p.text.trim() === c.pick[1] || p.value === c.pick[1]) el.selectedIndex = i; }); el.dispatchEvent(new Event('change', { bubbles: true })); } }
        if (c.press !== undefined) { el = document.querySelectorAll('button,input[type=button],input[type=submit]')[c.press]; if (el) el.click(); else err = err || 'no button'; }
        if (c.sel) {
          el = [].slice.call(document.querySelectorAll(c.sel)); o.n = el.length;
          o.vals = el.slice(0, 40).map(function (x) { return c.attr ? x.getAttribute(c.attr) : c.css ? getComputedStyle(x).getPropertyValue(c.css) : /^(INPUT|TEXTAREA|SELECT)$/.test(x.tagName) ? x.value : x.textContent; });
        }
        o.alerts = alerts.slice();
        return o;
      }
      function sign() { var h = document.getElementById('sign') || document.querySelector('h1'); return h ? h.textContent.trim() : ''; }
      function tall() { var b = document.body; return b ? Math.ceil(b.getBoundingClientRect().height) : 0; }
      function size() { var d = document.documentElement; if (d.scrollHeight > innerHeight + 4) d.tabIndex = 0; else d.removeAttribute('tabindex'); parent.postMessage({ lab: 1, kind: 'size', h: tall() }, '*'); }
      function tell(m) { m.lab = 1; m.text = sign(); m.isSign = !!document.getElementById('sign'); m.h = tall(); m.err = err; err = ''; parent.postMessage(m, '*'); }
      addEventListener('error', function (e) { err = String(e.message || 'error'); });
      addEventListener('load', function () { tell({ kind: 'ready' }); });
      addEventListener('DOMContentLoaded', function () { if (window.ResizeObserver) new ResizeObserver(size).observe(document.body); });
      addEventListener('resize', size);
      addEventListener('click', function (e) { if (e.isTrusted && e.target.closest && e.target.closest('button')) setTimeout(function () { tell({ kind: 'pressed' }); }, 0); });
      addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a) { e.preventDefault(); var to = a.getAttribute('href'); if (to.charAt(0) !== '#') box('This link opens ' + to); else if (to.length > 1 && document.getElementById(to.slice(1))) document.getElementById(to.slice(1)).scrollIntoView(); } });
      addEventListener('submit', function (e) { e.preventDefault(); });
      addEventListener('message', function (e) {
        var d = e.data || {};
        if (!d.lab) return;
        if (d.kind === 'check') { var o; try { o = look(d.c); } catch (x) { o = { kind: 'done', n: 0, vals: [], alerts: alerts.slice() }; err = err || String(x && x.message || x); } return tell(o); }
        if (d.kind === 'press') { var b = document.querySelectorAll('button')[d.i]; if (b) b.click(); else err = 'no button'; }
        if (d.kind === 'call') { try { window[d.name].apply(null, d.args); } catch (x) { err = String(x && x.message || x); } }
        tell({ kind: 'done' });
      });
    } + ')()';
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><base href="' + esc(document.baseURI.replace(/[#?].*$/, '').replace(/[^\/]*$/, '')) + '"><title>Your page</title><style>' + css + '</style><script>' + helper + '<\/script></head><body>' + guard(code) + '</body></html>';
  }

  /* The frame that shows the page grows with the page, so a finished page can be seen without scrolling inside it. */
  function fit(frame, h, least, onlyGrow) { if (!h) return; var want = Math.max(least, Math.min(h + 6, 640)); if (onlyGrow && want <= frame.offsetHeight) return; frame.style.height = want + 'px'; }
  var hearSize = null;

  /* Run the code in a hidden frame, press its buttons, call its function, and report what the sign says. */
  function probe(t, code) {
    return new Promise(function (done) {
      var f = document.createElement('iframe'), out = { load: null, press: [], call: [] }, jobs = [], timer;
      f.setAttribute('sandbox', 'allow-scripts'); f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.title = 'Code checker'; f.className = 'vh';
      if (t.checks) { out.checks = []; t.checks.forEach(function (c) { jobs.push([{ lab: 1, kind: 'check', c: c }, out.checks]); }); }
      else (t.press || [0]).forEach(function (i) { jobs.push([{ lab: 1, kind: 'press', i: i }, out.press]); });
      (t.calls || []).forEach(function (args) { jobs.push([{ lab: 1, kind: 'call', name: names(code).calls[0], args: args }, out.call]); });
      function end(late) { clearTimeout(timer); removeEventListener('message', hear); f.remove(); out.late = late; done(out); }
      function next() { if (!jobs.length) return end(false); f.contentWindow.postMessage(jobs[0][0], '*'); }
      function hear(e) {
        if (e.source !== f.contentWindow || !e.data || !e.data.lab) return;
        if (e.data.kind === 'ready') { out.load = e.data; next(); }
        else if (e.data.kind === 'done') { jobs.shift()[1].push(e.data); next(); }
      }
      addEventListener('message', hear);
      timer = setTimeout(function () { end(true); }, 4000);
      f.srcdoc = pageOf(code);
      document.body.appendChild(f);
    });
  }

  /* Read the names in the code without running it, so the feedback can say which name is wrong. */
  function names(code) {
    var d = new DOMParser().parseFromString(code, 'text/html'), js = all('script', d).map(function (s) { return s.textContent; }).join('\n');
    function grab(re) { var m, list = []; while ((m = re.exec(js))) list.push(m[1]); return list; }
    return {
      js: js,
      buttons: all('button', d).length,
      calls: all('[onclick]', d).map(function (b) { var m = /([A-Za-z_$][\w$]*)\s*\(/.exec(b.getAttribute('onclick') || ''); return m ? m[1] : ''; }),
      functions: grab(/function\s+([A-Za-z_$][\w$]*)/g),
      ids: all('[id]', d).map(function (x) { return x.id; }),
      wanted: grab(/getElementById\s*\(\s*["'`]([^"'`]*)["'`]\s*\)/g)
    };
  }

  /* What the browser said, in plain words. */
  function explain(err) {
    var m;
    if (!err) return '';
    if (/endless loop/.test(err)) return 'The loop never stops. Its test, the middle part, stays true for ever. Look at the step: on every turn it has to bring the counter closer to the end.';
    if (/SyntaxError|Unexpected|missing|Invalid/.test(err)) return 'The browser could not read the code. A quote mark or a bracket is probably missing.';
    if ((m = /([\w$]+) is not defined/.exec(err))) return 'The browser does not know the name ' + m[1] + '. Names must match letter by letter, and words for the page need quote marks.';
    if ((m = /'?([\w$]+)'? has already been declared/.exec(err))) return 'let is used twice for ' + m[1] + '. Use let the first time only.';
    if (/of null|null is/.test(err)) return 'The code looks for an id that is not on the page.';
    if (/is not a function/.test(err)) return 'One name in the code is not spelt right. The browser says: ' + err.replace(/^Uncaught /, '');
    return 'The browser says: ' + err.replace(/^Uncaught /, '');
  }
  function fits(c, v) {
    if (c.match !== undefined) return new RegExp(c.match).test(v || '');
    if (c.is !== undefined) return plain(v) === plain(c.is);
    if (c.has !== undefined) return plain(v).indexOf(plain(c.has)) > -1;
    return v !== null && v !== undefined;
  }
  function holds(c, o, code, loadErr) {
    if (c.error) return !loadErr;
    if (c.code !== undefined) return new RegExp(c.code, 's').test(code);
    if (c.nocode !== undefined) return !new RegExp(c.nocode, 's').test(code);
    if (c.alert !== undefined) return o.alerts[c.alert] !== undefined && fits(c, o.alerts[c.alert]);
    if (c.count !== undefined) return o.n === c.count;
    if (c.min !== undefined) return o.n >= c.min;
    if (!o.n) return false;
    if (c.not !== undefined) return plain(o.vals[0]) !== plain(c.not);
    return o.vals.some(function (v) { return fits(c, v); });
  }
  /* Go through the checks in order. The first one that fails is the feedback. */
  function judgeChecks(t, code, r) {
    var loadErr = (r.load && r.load.err) || '', seen = loadErr;
    if (r.late) return no('The code did not finish.', 'Press Start again and make one change at a time.');
    for (var i = 0; i < t.checks.length; i++) {
      var c = t.checks[i], o = r.checks[i] || { n: 0, vals: [], alerts: [], err: '' };
      if (o.err && o.err !== 'no button') seen = seen || o.err;
      if (!holds(c, o, code, loadErr)) return { ok: false, head: c.head, text: c.text + (seen && !/^\s*$/.test(explain(seen)) ? ' ' + explain(seen) : ''), at: i };
    }
    return yes(t.done.head, t.done.text);
  }

  /* Say what is wrong. First time: where to look. After that: exactly what differs. */
  function diagnose(t, code, r, tries) {
    var n = names(code), exact = tries > 1, err = (r.load && r.load.err) || '';
    if (!n.buttons) return no('The page has no button now.', 'Part of the button line is missing. Press Start again to get it back.');
    if (r.late) return no('The code did not finish.', 'Press Start again and make one change at a time.');
    if (r.press.concat(r.call).some(function (p) { return /endless loop/.test(p.err); })) return no('The loop never stops.', 'This task does not need a loop. Take it out, then check again.');
    if (/^Uncaught SyntaxError|SyntaxError|Unexpected|missing|Invalid/.test(err)) {
      return no('The browser could not read the code.', 'Look at the line you changed. A quote mark or a bracket is probably missing.' + (exact ? ' The browser says: ' + err.replace(/^Uncaught /, '') : ''));
    }
    var bad = r.press.filter(function (p) { return p.err; })[0];
    if (bad) {
      if (/is not a function/.test(bad.err) && /getElement/i.test(bad.err)) return no('One word in the line is not spelt right.', 'It must be getElementById, with a capital E, B and I, and a small d.');
      if (/is not defined/.test(bad.err)) {
        var lost = (/([\w$]+) is not defined/.exec(bad.err) || [])[1];
        if (n.calls.indexOf(lost) > -1) {
          return no('The button does not reach the function.', exact && n.functions.length ? 'The button calls ' + lost + '. The function is called ' + n.functions[0] + '. Make them the same, letter by letter.'
            : 'Compare the name after onclick with the name after function.');
        }
        return no('The browser does not know the word ' + lost + '.', 'Words for the sign need quote marks around them, like "Open".');
      }
      if (/null/.test(bad.err)) {
        return no('The function runs, but it cannot find the sign.', exact ? 'The heading\'s id is ' + (n.ids[0] || '(missing)') + '. The function looks for ' + (n.wanted[0] || '(nothing)') + '.'
          : 'Compare the id in the heading with the id inside getElementById.');
      }
      return no('The function starts, then stops.', 'The browser says: ' + bad.err.replace(/^Uncaught /, ''));
    }
    if (r.press[0] && r.load && r.press[0].text === r.load.text) {
      if (/\.text[cC]ontent\s*==/.test(n.js)) return no('The sign does not change.', 'Use one equals sign to change the words. Two equals signs only compare them.');
      if (/\.(textcontent|TextContent|Textcontent)\b/.test(n.js)) return no('The sign does not change.', 'It must be textContent, with a small t and a capital C.');
      if (!/getElementById/.test(n.js)) return no('The function runs, but it has no steps yet.', 'Write a line inside the curly brackets that finds the sign and changes its words.');
      return no('The function runs, but the sign does not change.', 'Check that the line ends with .textContent = "your words";');
    }
    return null;
  }

  /* ------------------------------------------------------------------ screens */

  function steps() {
    var list = [['start', 'Quick check', S.quick.done]].concat(L.show ? [['learn', 'Learn', false]] : [], TASKS.map(function (t) { return [t.id, t.tab, S.t[t.id].done]; }), [['finish', 'Finish', complete()]]);
    $('#steps').innerHTML = list.map(function (x) {
      return '<li><button type="button" data-step="' + x[0] + '"' + (x[0] === S.step ? ' aria-current="step"' : '') + '>' + x[1] +
        (x[2] ? ' <span class="tick" aria-hidden="true">&#10003;</span><span class="vh">, done</span>' : '') + '</button></li>';
    }).join('');
  }
  function go(id, quiet) {
    if (window.speechSynthesis) speechSynthesis.cancel();
    S.step = id; steps();
    if (id === 'start') start(); else if (id === 'learn') learn(); else if (id === 'finish') finish(); else work(task(id));
    save();
    if (!quiet) { var h = $('#main h2'); h.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }

  var EXAMPLE = '&lt;h1 <span class="p3" data-p="3">id="sign"</span>&gt;Press the button&lt;/h1&gt;\n&lt;button <span class="p1" data-p="1">onclick="check()"</span>&gt;Is the library open?&lt;/button&gt;\n\n&lt;script&gt;\n' +
    '<span class="p2" data-p="2">function check() {</span>\n  document.getElementById(<span class="p3" data-p="3">"sign"</span>).textContent = "Yes, until 8 pm";\n<span class="p2" data-p="2">}</span>\n&lt;/script&gt;';

  function advice() {
    var right = S.quick.a.map(function (a, i) { return a !== null && QUICK[i].options[a][1]; });
    if (L.advice) return L.advice(right);
    if (right.every(Boolean)) return ['should', 'You know this already. You can start at Should do. The two Must do tasks are short and carry marks, so come back for them.'];
    return ['learn', 'Start with Learn. It shows one example that works, then you change it yourself.'];
  }
  function nameOf(id) { return id === 'learn' ? 'Learn' : task(id).tab; }

  /* One question with radio buttons. Used for the quick check and for the last question. */
  function ask(q, name, chosen, done) {
    var o = done && chosen !== null ? q.options[chosen] : null;
    return '<fieldset><legend>' + esc(q.q) + '</legend>' + (q.code ? '<pre class="code small" tabindex="0">' + esc(q.code) + '</pre>' : '') +
      q.options.map(function (x, j) {
        var on = chosen === j;
        return '<label class="opt' + (done && on ? (x[1] ? ' is-right' : ' is-not') : '') + '"><input type="radio" name="' + name + '" value="' + j + '"' + (on ? ' checked' : '') + (done ? ' disabled' : '') + '> <span>' + esc(x[0]) + '</span></label>';
      }).join('') + (o ? '<p class="fb ' + (o[1] ? 'good' : 'bad') + '">' + esc(o[2]) + '</p>' : '') + '</fieldset>';
  }
  function goodLetter(q) { var g = 0; q.options.forEach(function (o, j) { if (o[1]) g = j; }); return 'abcdef'.charAt(g); }

  function start() {
    var done = S.quick.done, n = QUICK.length, score = S.quick.a.filter(function (a, i) { return a !== null && QUICK[i].options[a][1]; }).length;
    var many = { 1: 'One question', 2: 'Two questions', 3: 'Three questions' }[n] || n + ' questions';
    $('#main').innerHTML = '<h2 tabindex="-1">' + (done ? 'Your quick check: ' + score + ' of ' + n : esc(L.startTitle || L.intention)) + '</h2>' +
      '<p class="goal">' + esc(done ? advice()[1] : L.startText || L.why) + '</p>' +
      (done ? '<p class="row"><button type="button" class="btn ink" data-step="' + advice()[0] + '">Go to ' + nameOf(advice()[0]) + '</button></p>' + (L.tracer ? tracer() : '') : '') +
      (!done && L.can ? '<h3>By the end you can</h3><ul class="aims">' + L.can.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul><h3>Quick check: where should you start?</h3><p class="worth">' + many + ', no marks. If you are not sure, choose I don\'t know yet.</p>' : '') +
      '<form id="quick" class="quick">' + QUICK.map(function (q, i) { return ask({ q: (i + 1) + '. ' + q.q, code: q.code, options: q.options }, 'q' + i, S.quick.a[i], done); }).join('') +
      (done ? '' : '<div><p class="row"><button class="btn ink">Show me where to start</button></p><div id="fb" role="status"></div></div>') + '</form>';
    var form = $('#quick');
    form.addEventListener('change', function (e) { if (e.target.name) S.quick.a[+e.target.name.slice(1)] = +e.target.value; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var miss = S.quick.a.indexOf(null);
      if (miss > -1) { say(no('Question ' + (miss + 1) + ' has no answer yet.', 'Choose an answer, or I don\'t know yet.')); $('[name=q' + miss + ']').focus(); return; }
      S.quick.done = true;
      S.quick.a.forEach(function (a, i) { Course.answer('quick-check-' + (i + 1), 'choice', 'abcdef'.charAt(a), QUICK[i].options[a][1], goodLetter(QUICK[i])); });
      go('start');
    });
    if (done && L.tracer) wireTracer();
  }

  /* One example that works, with numbered notes on the exact words in the code. */
  function learn() {
    var code = L.show.code, at = [];
    L.show.notes.forEach(function (n, i) { var k = code.indexOf(n[0]); if (k > -1 && !at.some(function (x) { return k < x[1] && k + n[0].length > x[0]; })) at.push([k, k + n[0].length, i + 1]); });
    at.sort(function (x, y) { return x[0] - y[0]; });
    var html = '', pos = 0;
    at.forEach(function (x) { html += esc(code.slice(pos, x[0])) + '<span class="call">' + esc(code.slice(x[0], x[1])) + '</span><span class="num" aria-hidden="true">' + x[2] + '</span>'; pos = x[1]; });
    html += esc(code.slice(pos));
    $('#main').innerHTML = '<h2 tabindex="-1">How it works</h2><p class="goal">Read the code next to the page it makes. Each number in the code has a note below.</p>' +
      '<div class="work show"><div><p class="lab">The code</p><pre class="code" tabindex="0" aria-label="Example code">' + html + '</pre></div>' +
      '<div class="side"><p class="lab">The page it makes</p><iframe id="page" class="page" sandbox="allow-scripts" title="The page the example makes"></iframe></div></div>' +
      '<ol class="notes">' + L.show.notes.map(function (n) { return '<li><code>' + esc(n[0]) + '</code> <span>' + esc(n[1]) + '</span></li>'; }).join('') + '</ol>' +
      '<h3>Words you will meet</h3><dl class="words">' + L.words.map(function (w) { return '<div><dt>' + esc(w[0]) + '</dt><dd>' + esc(w[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<p class="row"><button type="button" class="btn ink" data-step="' + TASKS[0].id + '">Go to ' + TASKS[0].tab + '</button></p>';
    if (hearSize) removeEventListener('message', hearSize);
    hearSize = function (e) { var pg = $('#page'); if (pg && pg.isConnected && e.source === pg.contentWindow && e.data && e.data.lab) fit(pg, e.data.h, 290, e.data.kind === 'size'); };
    addEventListener('message', hearSize);
    $('#page').srcdoc = pageOf(code);
  }

  /* The example comes alive: press the button and the three parts light up in the order they work. */
  function tracer() {
    return '<section class="trace" aria-labelledby="th"><h3 id="th">Press the yellow button and watch the code</h3><div class="pair"><pre class="code" tabindex="0" aria-label="Example code">' + EXAMPLE + '</pre>' +
      '<div class="sign-page"><p class="sign" id="tsign" aria-live="polite">Press the button</p><button type="button" class="btn" id="tbtn">Is the library open?</button></div></div>' +
      '<ol class="parts"><li data-p="1"><span class="part p1" aria-hidden="true">1</span> The button calls.</li><li data-p="2"><span class="part p2" aria-hidden="true">2</span> The function runs.</li><li data-p="3"><span class="part p3" aria-hidden="true">3</span> The sign changes.</li></ol></section>';
  }
  function wireTracer() {
    var box = $('.trace'), timers = [];
    $('#tbtn').addEventListener('click', function () {
      timers.forEach(clearTimeout); timers = [];
      $('#tsign').textContent = 'Press the button';
      function light(p) { all('[data-p]', box).forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-p') === String(p)); }); if (p === 3) $('#tsign').textContent = 'Yes, until 8 pm'; }
      if (calm) { light(3); return; }
      [1, 2, 3].forEach(function (p, i) { timers.push(setTimeout(function () { light(p); }, i * 850)); });
      timers.push(setTimeout(function () { light(0); }, 4200));
    });
  }

  function say(v) { $('#fb').innerHTML = v ? '<div class="fb ' + (v.ok ? 'good' : 'bad') + '"><b>' + esc(v.head) + '</b> ' + esc(v.text) + '</div>' : ''; }

  function work(t) {
    var w = S.t[t.id], code = w.code || t.code, i = TASKS.indexOf(t), after = TASKS[i + 1];
    $('#main').innerHTML = '<div class="head"><h2 tabindex="-1">' + esc(t.title) + '</h2>' + (window.speechSynthesis ? '<button type="button" class="btn quiet" id="listen">Listen</button>' : '') + '</div>' +
      '<p class="goal">' + esc(t.goal) + '</p><p class="worth">' + (t.marks ? t.marks + ' marks. Check as many times as you like.' : 'No marks. This one is a stretch.') + '</p>' +
      '<div class="work"><div><ol class="do">' + t.steps.map(function (s, k) {
        return '<li>' + esc(s) + (t.guess && k === 0 ? '<label class="guess" for="guess">I think the sign will say <input id="guess" type="text" maxlength="60" autocomplete="off" value="' + esc(w.guess) + '"></label>' : '') + '</li>';
      }).join('') + '</ol>' +
      '<label class="lab" for="code">Your code</label><textarea id="code" class="editor" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" maxlength="1600" rows="' + (t.code.split('\n').length + 1) + '">' + esc(code) + '</textarea>' +
      '<p class="row"><button type="button" class="btn quiet" id="run">Run</button><button type="button" class="btn ink" id="check">Check my code</button><button type="button" class="btn quiet" id="hint">Show a hint</button><button type="button" class="btn quiet" id="reset">Start again</button></p>' +
      '<div id="hints" role="status"></div>' + (L.stuck ? '<details class="stuck"><summary>If it does not work</summary><ul>' + L.stuck.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>' : '') + '<div id="answer"></div></div>' +
      '<div class="side"><p class="lab" id="pl">The page</p><iframe id="page" class="page" sandbox="allow-scripts" title="The page your code makes"></iframe><p id="seen" class="seen" role="status"></p><div id="fb" role="status"></div><p id="next" class="row"></p></div></div>';

    var box = $('#code'), page = $('#page');
    function mine() {
      var v = box.value.replace(/[\u201C\u201D]/g, '"').replace(/[\u2018\u2019]/g, '\'');      // phones like to type curly quote marks
      if (v !== box.value) box.value = v;
      w.code = v === t.code ? '' : v;
      return v;
    }
    function run() { page.srcdoc = pageOf(mine()); }
    function hints() { $('#hints').innerHTML = w.hint ? '<ul class="hints">' + t.hints.slice(0, w.hint).map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : ''; $('#hint').disabled = w.hint >= t.hints.length; $('#hint').textContent = w.hint && w.hint < t.hints.length ? 'Show another hint' : 'Show a hint'; }
    function answer() { $('#answer').innerHTML = t.solution && (w.done || (w.tries > 2 && w.hint >= t.hints.length)) ? '<details class="stuck"><summary>Compare with one answer</summary><pre class="code" tabindex="0">' + esc(t.solution) + '</pre></details>' : ''; }
    function onward() { $('#next').innerHTML = w.done ? '<button type="button" class="btn ink" data-step="' + (after ? after.id : 'finish') + '">' + (after ? 'Next: ' + after.tab : 'See my result') + '</button>' : ''; }

    if (work.hear) removeEventListener('message', work.hear);
    work.hear = function (e) {
      if (!page.isConnected || e.source !== page.contentWindow || !e.data || !e.data.lab) return;
      fit(page, e.data.h, 205, e.data.kind === 'size');
      if (e.data.kind !== 'pressed') return;
      var g = $('#guess'), what = e.data.isSign ? 'The sign' : 'The heading';
      var said = !e.data.text ? 'You pressed the button.' : e.data.err ? 'Nothing changed. ' + what + ' still says: ' + e.data.text : what + ' says: ' + e.data.text;
      $('#seen').textContent = (g && g.value.trim() ? 'You thought: ' + g.value.trim() + '. ' : '') + said;
    };
    addEventListener('message', work.hear);

    $('#run').addEventListener('click', function () {
      run(); say(null); $('#seen').textContent = /<button/i.test(box.value) ? 'The page is ready. Press the yellow button on it.' : 'The page is up to date.'; save();
    });
    $('#check').addEventListener('click', function () {
      var src = mine(), btn = this;
      btn.setAttribute('aria-busy', 'true');
      probe(t, src).then(function (r) {
        btn.removeAttribute('aria-busy');
        if (!w.done) w.tries += 1;
        var v = t.checks ? judgeChecks(t, src, r) : diagnose(t, src, r, w.tries) || t.judge(r);
        if (v.ok) w.done = true;
        Course.answer(t.id, 'performance', names(src).js.trim() || src, v.ok);
        run(); say(v); onward(); answer(); steps(); save();
      });
    });
    $('#hint').addEventListener('click', function () { w.hint = Math.min(w.hint + 1, t.hints.length); hints(); answer(); save(); });
    $('#reset').addEventListener('click', function () { box.value = t.code; mine(); run(); say(null); $('#seen').textContent = 'The first code is back.'; save(); });
    box.addEventListener('input', function () { clearTimeout(work.later); work.later = setTimeout(function () { mine(); save(); }, 900); });
    if (t.guess) $('#guess').addEventListener('change', function () { w.guess = this.value; save(); });
    if ($('#listen')) $('#listen').addEventListener('click', function () { read([t.title, t.goal].concat(t.steps).join('. ')); });
    hints(); onward(); answer(); run();
  }

  function read(text) {
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); return; }
    var u = new SpeechSynthesisUtterance(text.replace(/onclick/g, 'on click').replace(/\bid\b/g, 'I D').replace(/\.\./g, '.'));
    u.lang = 'en-AU'; u.rate = 0.95; speechSynthesis.speak(u);
  }

  function finish() {
    var rows = TASKS.map(function (t) { return [L.rows ? L.rows[t.id] : (t.id === STRETCH ? 'Stretch: ' : '') + t.title, S.t[t.id].done, t.id]; });
    var left = rows.filter(function (r) { return !r[1] && r[2] !== STRETCH; });
    $('#main').innerHTML = '<h2 tabindex="-1">' + (complete() ? 'You have finished the lab' : 'Your result so far') + '</h2><p class="goal">' +
      (complete() ? 'You have ' + mark() + ' of 100 marks. ' + (Course.isLive() ? 'Your mark is in your course, so you can close this window.' : 'Inside a course, your mark would now be in the gradebook.')
        : 'You have ' + mark() + ' of 100 marks. ' + (left.length === 1 ? 'One task is' : left.length + ' tasks are') + ' left.') + '</p>' +
      '<h3>What you can do now</h3><ul class="can">' + rows.map(function (r) {
        return '<li class="' + (r[1] ? 'got' : '') + '"><span class="state">' + (r[1] ? '&#10003; Done' : 'Not yet') + '</span> <span>' + esc(r[0]) + '</span>' + (r[1] ? '' : ' <button type="button" class="btn quiet" data-step="' + r[2] + '">Go to ' + task(r[2]).tab + '</button>') + '</li>';
      }).join('') + '</ul>' + (L.exit ? '<h3>One last question</h3><form id="exit" class="quick last"></form>' : '') +
      '<div class="note"><label class="lab" for="note">' + esc(L.reflect || 'What will you check first when this does not work?') + '</label><p class="worth">For you, not for marks.</p><textarea id="note" rows="3" maxlength="300">' + esc(S.note) + '</textarea></div>' +
      (L.next ? '<p class="after">' + esc(L.next) + '</p>' : '');
    if (L.exit) last();
    $('#note').addEventListener('change', function () { S.note = this.value; Course.answer('reflection', 'fill-in', S.note || '(empty)', true); save(); });
  }
  function last() {
    var f = $('#exit'), done = S.exit !== null;
    f.innerHTML = ask(L.exit, 'x', S.exit, done) + (done ? '<p class="row"><button type="button" class="btn quiet" id="again">Try again</button></p>' : '<div><p class="row"><button class="btn ink">Check my answer</button></p><div id="fb" role="status"></div></div>');
    f.onsubmit = function (e) {
      e.preventDefault();
      var on = $('input:checked', f);
      if (!on) { say(no('No answer yet.', 'Choose one answer first.')); return; }
      S.exit = +on.value; Course.answer('last-question', 'choice', 'abcdef'.charAt(S.exit), L.exit.options[S.exit][1], goodLetter(L.exit)); save(); last();
    };
    if (done) $('#again').addEventListener('click', function () { S.exit = null; save(); last(); $('input', f).focus(); });
  }

  /* ------------------------------------------------------------------ start */

  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-step]'); if (b) go(b.getAttribute('data-step')); });
  addEventListener('pagehide', function () { Course.finish(); });

  var head = L.head || { module: 'Build a Campus Guide', h1: 'Lesson ' + L.n + ': ' + L.title };
  document.title = head.h1 + ' | ' + head.module;
  $('#module').textContent = head.module; $('h1').textContent = head.h1;
  unpack(Course.start(L.key || 'campus-guide-lesson-' + L.n));
  if (!Course.isLive()) {
    $('#review').hidden = false;
    $('#module').innerHTML = '<a href="' + esc(L.home || '../../index.html') + '">' + esc(head.module) + '</a>';
    if (L.design) $('#why').innerHTML = '<p><b>How this lesson runs:</b> ' + esc(L.design.online) + '</p><p><b>Usual misunderstanding:</b> ' + esc(L.design.watch) + '</p><p><b>From the original unit:</b> ' + esc(L.from) + '</p>';
    $('#clear').addEventListener('click', function () { Course.forget(); location.reload(); });
  }
  var asked = location.hash.slice(1);
  if (asked === 'start' || asked === 'finish' || (asked === 'learn' && L.show) || task(asked)) S.step = asked;

  /* Give the learner's sealed page the same typeface; without it the page falls back to a system font. */
  fetch('fonts/hyperlegible.woff2').then(function (r) { return r.ok ? r.blob() : Promise.reject(); }).then(function (b) {
    return new Promise(function (ok) { var fr = new FileReader(); fr.onload = function () { ok(fr.result); }; fr.readAsDataURL(b); });
  }).then(function (url) { font = '@font-face{font-family:Hyperlegible;src:url(' + url + ') format("woff2");font-weight:200 800}'; }).catch(function () { font = ''; })
    .then(function () { go(S.step, true); });
})();
