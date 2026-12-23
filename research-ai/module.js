/* The module's activities. It reads the content (window.MODULE, built from _build/content.json),
   gives feedback on every choice, keeps the learner's place, and reports through course.js.
   Every word the learner reads comes from the content file. */
(function () {
  'use strict';
  var M = window.MODULE;
  if (!M || !window.Course) return;
  var U = M.ui, LETTERS = 'abcdefgh';
  function $(id) { return document.getElementById(id); }
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function say(text, values) { return String(text).replace(/\{(\w+)\}/g, function (m, k) { return values && values[k] !== undefined ? values[k] : m; }); }
  function rightOf(options) { for (var i = 0; i < options.length; i++) if (options[i].right) return i; return 0; }

  var acts = {}, order = [];
  M.parts.forEach(function (p) { acts[p.activity.id] = p.activity; order.push(p.activity.id); });
  var Q = M.check.questions;

  var S = Course.start(M.id), dirty = false, cleared = false, place = 'start';
  if (!S || typeof S !== 'object' || Array.isArray(S)) S = {};
  S.a = S.a && typeof S.a === 'object' ? S.a : {};
  S.d = S.d && typeof S.d === 'object' ? S.d : {};
  S.q = Array.isArray(S.q) ? S.q : [];
  S.r = String(S.r || ''); S.tl = String(S.tl || ''); S.tk = String(S.tk || '');

  function score() { var n = 0; Q.forEach(function (q, i) { var o = q.options[S.q[i]]; if (o && o.right) n++; }); return n; }
  function finished() { return order.every(function (id) { return S.d[id]; }) && !!S.qd; }
  function save(where) {
    place = where || place;
    var ok = Course.save(S, place, S.qd ? Math.round(100 * score() / Q.length) : null, finished());
    var note = $('saved'), msg = Course.isLive() ? (ok ? U.saved_course : U.saved_course_not) : (ok ? U.saved_browser : U.saved_not);
    if (note && note.textContent !== msg) note.textContent = msg;
    dirty = false;
    progress();
  }

  /* The list of steps near the top says in words whether each one is done. */
  function progress() {
    var steps = order.map(function (id) { return !!S.d[id]; }), done = 0;
    steps.push(!!(S.tl.trim() && S.tk.trim()));
    steps.push(!!S.qd);
    all('#steps li').forEach(function (li, i) {
      var st = li.querySelector('.st'), word = steps[i] ? U.done : U.todo;
      li.className = steps[i] ? 'done' : '';
      if (st && st.textContent !== word) st.textContent = word;
      if (steps[i]) done++;
    });
    var sum = $('stepsum'), text = say(U.steps_done, { n: done, total: steps.length });
    if (sum && sum.textContent !== text) sum.textContent = text;
  }

  function fb(el, kind, head, text) { el.innerHTML = '<div class="fb ' + kind + '"><b>' + esc(head) + '</b> ' + esc(text) + '</div>'; }
  function untint(box) { all('.opt', box).forEach(function (l) { l.classList.remove('is-right', 'is-not'); }); }
  function tint(box, k, right) { untint(box); var l = all('.opt', box)[k]; if (l) l.classList.add(right ? 'is-right' : 'is-not'); }

  /* One question with one answer: the feedback is the note written for the option that was chosen. */
  function showChoice(id, k) {
    var o = acts[id].options[k];
    tint($(id), k, o.right);
    fb($(id + 'f'), o.right ? 'good' : 'bad', o.right ? U.right : U.not_yet, o.feedback + (o.right ? '' : ' ' + U.again));
  }
  function checkChoice(id) {
    var a = acts[id], picked = $(id).querySelector('input:checked');
    if (!picked) { fb($(id + 'f'), 'note', U.none_head, U.none_one); return; }
    var k = +picked.value;
    S.a[id] = k; S.d[id] = 1;
    showChoice(id, k);
    Course.answer(id, 'choice', LETTERS[k], !!a.options[k].right, LETTERS[rightOf(a.options)]);
    save(id);
  }

  /* Six things and three groups: a note under every item, whichever group was chosen. */
  function group(a, g) { for (var i = 0; i < a.groups.length; i++) if (a.groups[i].id === g) return i; return -1; }
  function showSort(id, picks) {
    var a = acts[id], right = 0, blank = 0;
    a.items.forEach(function (it, i) {
      var g = picks[i], box = $(id + 'i' + i), out = $(id + 'i' + i + 'f');
      untint(box);
      if (group(a, g) < 0) { blank++; fb(out, 'note', U.no_group_head, U.no_group); return; }
      var ok = g === it.group, chosen = box.querySelector('input[value="' + g + '"]');
      if (ok) right++;
      if (chosen) chosen.parentNode.classList.add(ok ? 'is-right' : 'is-not');
      fb(out, ok ? 'good' : 'bad', ok ? U.right : U.not_yet,
        (ok ? '' : say(U.you_chose, { given: a.groups[group(a, g)].label, right: a.groups[group(a, it.group)].label }) + ' ') + it.why);
    });
    $(id + 'f').innerHTML = '<div class="fb note"><b>' + esc(say(U.sorted, { n: right, total: a.items.length })) + '</b> ' +
      esc((blank ? say(U.sorted_blank, { n: blank }) + ' ' : '') + U.sorted_notes) + '</div>';
    return blank;
  }
  function checkSort(id) {
    var a = acts[id], picks = a.items.map(function (it, i) { var x = $(id + 'i' + i).querySelector('input:checked'); return x ? x.value : ''; });
    var blank = showSort(id, picks);
    S.a[id] = picks;
    if (!blank) {
      S.d[id] = 1;
      a.items.forEach(function (it, i) { Course.answer(id + '_' + (i + 1), 'choice', LETTERS[group(a, picks[i])], picks[i] === it.group, LETTERS[group(a, it.group)]); });
    }
    save(id);
  }

  /* The plan: three boxes fill a page of text that can be copied. */
  function planText() {
    var v = { rule: S.r.trim() || M.plan.empty, tools: S.tl.trim(), tasks: S.tk.trim() };
    return M.plan.lines.map(function (l) { return say(l, v); }).join('\n');
  }
  function wirePlan() {
    var rule = $('rule'), tools = $('tools'), tasks = $('tasks'), text = $('plantext'), said = $('copied');
    rule.value = S.r; tools.value = S.tl; tasks.value = S.tk; text.value = planText();
    function typed() { S.r = rule.value; S.tl = tools.value; S.tk = tasks.value; text.value = planText(); dirty = true; if (said.textContent) said.textContent = ''; }
    [rule, tools, tasks].forEach(function (x) {
      x.addEventListener('input', typed);
      x.addEventListener('change', function () { typed(); save(x === rule ? 'start' : 'plan'); });
    });
    $('copy').addEventListener('click', function () {
      function fallback() {
        var ok = false;
        text.focus(); text.select();
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        said.textContent = ok ? U.copied : U.copy_fallback;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text.value).then(function () { said.textContent = U.copied; }, fallback);
      else fallback();
    });
  }

  /* The check: feedback for the chosen option of every question, then the parts to go back to. */
  function showCheck(focus) {
    var right = 0, blank = 0, back = {};
    Q.forEach(function (q, i) {
      var o = q.options[S.q[i]], box = $('q' + (i + 1)), out = $('q' + (i + 1) + 'f');
      if (!o) { blank++; back[q.part] = 1; untint(box); fb(out, 'note', U.none_head, U.none_q); return; }
      tint(box, S.q[i], o.right);
      if (o.right) right++; else back[q.part] = 1;
      fb(out, o.right ? 'good' : 'bad', o.right ? U.right : U.not_yet, o.feedback);
    });
    var html = '<h3>' + esc(say(U.result, { n: right, total: Q.length })) + '</h3>';
    if (blank) html += '<p>' + esc(say(U.result_blank, { n: blank })) + '</p>';
    var parts = M.parts.filter(function (p) { return back[p.id]; });
    if (parts.length) {
      html += '<p>' + esc(U.go_back) + '</p><ul>' + parts.map(function (p) {
        return '<li><a href="#' + p.id + '">' + esc(say(U.part, { n: M.parts.indexOf(p) + 1, title: p.title })) + '</a></li>';
      }).join('') + '</ul><p>' + esc(U.then) + '</p>';
    } else html += '<p>' + esc(U.all_right) + '</p>';
    var res = $('result');
    res.innerHTML = html; res.className = 'result';
    if (focus) res.focus();
  }
  function checkAll() {
    var blank = 0;
    Q.forEach(function (q, i) {
      var x = $('q' + (i + 1)).querySelector('input:checked'), k = x ? +x.value : null;
      S.q[i] = k;
      if (k === null) { blank++; return; }
      Course.answer('q' + (i + 1), 'choice', LETTERS[k], !!q.options[k].right, LETTERS[rightOf(q.options)]);
    });
    S.qs = 1;
    if (blank) delete S.qd; else S.qd = 1;
    showCheck(true);
    save('check');
  }

  /* For reviewers: what a course would receive. */
  function showSent() {
    var core = Course.sent.core, box = $('sent');
    var rows = Object.keys(core).map(function (k) { return '<tr><th scope="row">' + esc(k) + '</th><td>' + esc(core[k]) + '</td></tr>'; }).join('');
    var ans = Course.sent.answers.map(function (a) {
      return '<tr><th scope="row">' + esc(a.id) + '</th><td>' + esc(a.given) + '</td><td>' + esc(a.right ? U.sent_right : U.sent_wrong) + '</td><td>' + esc(a.at) + '</td></tr>';
    }).join('');
    var cols = U.sent_cols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('');
    box.innerHTML = (rows ? '<table><caption>' + esc(U.sent_status) + '</caption><tbody>' + rows + '</tbody></table>' : '<p>' + esc(U.sent_none) + '</p>') +
      (ans ? '<table><caption>' + esc(U.sent_answers) + '</caption><thead><tr>' + cols + '</tr></thead><tbody>' + ans + '</tbody></table>' : '');
  }

  /* Put back what was saved, without reading it all out again. */
  function restore() {
    order.forEach(function (id) {
      var a = acts[id], v = S.a[id];
      if (a.kind === 'choice' && a.options[v]) {
        $(id).querySelectorAll('input')[v].checked = true;
        if (S.d[id]) showChoice(id, v);
      }
      if (a.kind === 'sort' && Array.isArray(v)) {
        a.items.forEach(function (it, i) { var x = group(a, v[i]) < 0 ? null : $(id + 'i' + i).querySelector('input[value="' + v[i] + '"]'); if (x) x.checked = true; });
        if (S.d[id]) showSort(id, v);
      }
    });
    Q.forEach(function (q, i) { if (q.options[S.q[i]]) $('q' + (i + 1)).querySelectorAll('input')[S.q[i]].checked = true; });
    if (S.qs) showCheck(false);
  }
  function quietly(fn) {
    var regions = all('[aria-live],[role="status"]');
    regions.forEach(function (el) { el.setAttribute('aria-live', 'off'); });
    fn();
    setTimeout(function () { regions.forEach(function (el) { el.setAttribute('aria-live', 'polite'); }); }, 300);
  }

  all('[data-check]').forEach(function (b) {
    b.addEventListener('click', function () {
      var id = b.getAttribute('data-check');
      if (id === 'check') checkAll(); else if (acts[id].kind === 'sort') checkSort(id); else checkChoice(id);
    });
  });
  /* A changed answer clears the note that belonged to the old one. */
  document.addEventListener('change', function (ev) {
    var t = ev.target, box = t && t.type === 'radio' && t.closest ? t.closest('fieldset') : null;
    if (!box) return;
    untint(box);
    var out = $(box.id + 'f');
    if (out) out.innerHTML = '';
  });
  $('showsent').addEventListener('click', showSent);
  $('clear').addEventListener('click', function () { cleared = true; Course.forget(); try { location.reload(); } catch (e) { /* stay on the page */ } });
  if (Course.isLive()) $('clear').hidden = true;
  window.addEventListener('pagehide', function () { if (dirty && !cleared) save(); Course.finish(); });

  quietly(function () { wirePlan(); restore(); progress(); });
  document.documentElement.setAttribute('data-ready', '1');
})();
