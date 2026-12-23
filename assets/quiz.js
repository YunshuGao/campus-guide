/* A test that marks itself on the page. Inside Blackboard the same questions are a Blackboard test; this page is the preview. */
(function () {
  'use strict';
  var T = window.TEST, root = document.getElementById('quiz');
  if (!T || !root) return;
  var Q = T.questions;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function norm(s) { return String(s).toLowerCase().replace(/\s+/g, ' ').replace(/[.!?;]+$/, '').trim(); }
  function rand(seed) { return function () { seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function mix(list, seed) { var r = rand(seed), a = list.slice(), i, j, x; for (i = a.length - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  root.innerHTML = Q.map(function (q, i) {
    var n = i + 1, id = 'q' + n, text = esc(q.q), body = '', key = '';
    if (q.type === 'MC' || q.type === 'MA' || q.type === 'TF') {
      q._o = q.type === 'TF' ? [['True', q.answer === true, q.feedback], ['False', q.answer === false, q.feedback]] : mix(q.options, n * 31 + Q.length);
      body = q._o.map(function (o, k) { return '<label class="opt"><input type="' + (q.type === 'MA' ? 'checkbox' : 'radio') + '" name="' + id + '" value="' + k + '"><span>' + esc(o[0]) + '</span></label>'; }).join('');
      key = q._o.filter(function (o) { return o[1]; }).map(function (o) { return esc(o[0]); }).join('<br>');
    } else if (q.type === 'FIB') {
      body = '<label class="lab" for="' + id + 'a">Your answer</label><input type="text" id="' + id + 'a" autocomplete="off" autocapitalize="none" spellcheck="false">';
      key = q.answers.map(esc).join(', or ');
    } else if (q.type === 'FIBP') {
      q._n = Object.keys(q.blanks);
      q._n.forEach(function (name, k) { text = text.replace('[' + name + ']', '<span class="gap">(' + (k + 1) + ') ____</span>'); });
      body = '<div class="gaps">' + q._n.map(function (name, k) { return '<div><label class="lab" for="' + id + 'g' + k + '">Gap ' + (k + 1) + '</label><input type="text" id="' + id + 'g' + k + '" autocomplete="off" autocapitalize="none" spellcheck="false"></div>'; }).join('') + '</div>';
      key = q._n.map(function (name, k) { return 'Gap ' + (k + 1) + ': ' + q.blanks[name].map(esc).join(', or '); }).join('<br>');
    } else if (q.type === 'MAT') {
      q._r = q.pairs.map(function (p) { return p[1]; }).sort();
      body = '<div class="match">' + q.pairs.map(function (p, k) { return '<div><label for="' + id + 'm' + k + '">' + esc(p[0]) + '</label><select id="' + id + 'm' + k + '"><option value="">Choose</option>' + q._r.map(function (r) { return '<option>' + esc(r) + '</option>'; }).join('') + '</select></div>'; }).join('') + '</div>';
      key = q.pairs.map(function (p) { return esc(p[0]) + ': ' + esc(p[1]); }).join('<br>');
    } else if (q.type === 'ESS') {
      body = '<label class="lab" for="' + id + 'a">Your answer</label><textarea id="' + id + 'a" rows="5"></textarea>';
      key = esc(q.sample);
    }
    return '<fieldset class="q" id="' + id + '"' + (q.again ? ' data-again="1"' : '') + '><legend><span class="qn">' + n + '.</span> ' + text + '</legend>' +
      (q.code ? '<pre class="code small">' + esc(q.code) + '</pre>' : '') + '<div class="ans">' + body + '</div><div class="fbk" id="' + id + 'f"></div>' +
      '<p class="key" hidden><b>' + (q.type === 'ESS' ? 'Example answer' : 'Answer') + ':</b> ' + key + '</p></fieldset>';
  }).join('') +
    '<div class="row"><button type="button" class="btn" id="mark">Check my answers</button><button type="button" class="btn quiet" id="again" hidden>Clear and try again</button><button type="button" class="btn quiet" id="keys" aria-pressed="false">Show the answers</button></div>' +
    '<div id="result" role="status" tabindex="-1"></div>';

  function show(i, kind, head, text) { document.getElementById('q' + (i + 1) + 'f').innerHTML = '<div class="fb ' + kind + '"><b>' + head + '</b> ' + text + '</div>'; }
  function tint(q, i, picks) { var labels = document.getElementById('q' + (i + 1)).querySelectorAll('.opt'); Array.prototype.forEach.call(labels, function (l, k) { l.classList.remove('is-right', 'is-not'); if (picks.indexOf(k) > -1) l.classList.add(q._o[k][1] ? 'is-right' : 'is-not'); }); }

  function mark() {
    var right = 0, auto = 0, open = 0, aRight = 0, aAll = 0, blank = 0, marks = [];
    Q.forEach(function (q, i) {
      var box = document.getElementById('q' + (i + 1)), ok = false, text = '', picks, v, good, k;
      if (q.type === 'ESS') { open++; show(i, 'note', 'Read by your facilitator.', 'This answer is not marked by the computer. When you have written it, compare it with the example answer.' + (q.points ? ' A good answer: ' + q.points.map(esc).join('; ').toLowerCase() + '.' : '')); return; }
      auto++; if (q.again) aAll++;
      if (q.type === 'MC' || q.type === 'TF') {
        picks = Array.prototype.map.call(box.querySelectorAll('input:checked'), function (x) { return +x.value; });
        if (!picks.length) { blank++; text = 'No answer yet.'; } else { ok = !!q._o[picks[0]][1]; text = esc(q._o[picks[0]][2] || q.feedback || ''); }
        tint(q, i, picks);
      } else if (q.type === 'MA') {
        picks = Array.prototype.map.call(box.querySelectorAll('input:checked'), function (x) { return +x.value; });
        good = q._o.filter(function (o) { return o[1]; }).length; v = picks.filter(function (k) { return q._o[k][1]; }).length;
        ok = v === good && picks.length === good;
        if (!picks.length) { blank++; text = 'No answer yet.'; }
        else if (ok) text = 'You chose every true one, and only those.';
        else text = 'You chose ' + v + ' of the ' + good + ' true ones' + (picks.length > v ? ', and ' + plural(picks.length - v, 'one that is not true', 'that are not true') : '') + '. ' + picks.filter(function (k) { return !q._o[k][1]; }).map(function (k) { return esc(q._o[k][2] || ''); }).join(' ');
        tint(q, i, picks);
      } else if (q.type === 'FIB') {
        v = norm(box.querySelector('input').value); ok = q.answers.map(norm).indexOf(v) > -1;
        if (!v) { blank++; text = 'No answer yet.'; } else text = esc(q.feedback || '');
      } else if (q.type === 'FIBP') {
        good = 0; picks = [];
        q._n.forEach(function (name, k) { v = norm(document.getElementById('q' + (i + 1) + 'g' + k).value); if (q.blanks[name].map(norm).indexOf(v) > -1) good++; else picks.push(k + 1); });
        if (!q._n.some(function (name, k) { return norm(document.getElementById('q' + (i + 1) + 'g' + k).value); })) blank++;
        ok = good === q._n.length; text = ok ? esc(q.feedback || '') : (picks.length === 1 ? 'Gap ' + picks[0] + ' is not right yet. ' : 'Gaps ' + picks.join(' and ') + ' are not right yet. ') + esc(q.feedback || '');
      } else if (q.type === 'MAT') {
        good = 0; q.pairs.forEach(function (p, k) { if (document.getElementById('q' + (i + 1) + 'm' + k).value === p[1]) good++; });
        if (!q.pairs.some(function (p, k) { return document.getElementById('q' + (i + 1) + 'm' + k).value; })) blank++;
        ok = good === q.pairs.length; text = (ok ? '' : good + ' of ' + q.pairs.length + (good === 1 ? ' pairs is right. ' : ' pairs are right. ')) + esc(q.feedback || '');
      }
      marks[i] = ok;
      if (ok) { right++; if (q.again) aRight++; }
      show(i, ok ? 'good' : 'bad', ok ? 'Right.' : 'Not yet.', text);
    });
    var out = '<h3>Your result: ' + right + ' of ' + auto + '</h3>', band;
    if (blank) out += '<p>' + plural(blank, 'question has', 'questions have') + ' no answer yet.</p>';
    if (open) out += '<p>' + plural(open, 'answer is', 'answers are') + ' read by your facilitator, so ' + (open === 1 ? 'it is' : 'they are') + ' not in this number.</p>';
    if (aAll) out += '<p>Questions 1 to ' + aAll + ' return to ideas from the test in lesson 5: you have ' + aRight + ' of ' + aAll + ' right. In lesson 5, the same ideas were in questions 1, 4, 6, 7, 9 and 10.</p>';
    if (T.back) out += '<p>Six of these ideas come back in the final test in lesson 14. They are in questions ' + T.back.slice(0, -1).join(', ') + ' and ' + T.back[T.back.length - 1] + ' here, and you have ' + T.back.filter(function (n) { return marks[n - 1]; }).length + ' of ' + T.back.length + ' right today.</p>';
    if (T.paths) {
      band = T.paths.filter(function (b) { return right >= b.from && right <= b.to; })[0];
      if (band) out += '<div class="band"><h3>Your next step: ' + esc(band.title) + '</h3><p>' + esc(band.text) + '</p><ul>' + band.lessons.map(function (n) { return '<li><a href="../' + ('0' + n).slice(-2) + '/index.html">Open lesson ' + n + '</a></li>'; }).join('') + '</ul></div>';
    }
    var res = document.getElementById('result'); res.innerHTML = out; res.className = 'result'; res.focus();
    document.getElementById('again').hidden = false;
  }
  document.getElementById('mark').addEventListener('click', mark);
  document.getElementById('again').addEventListener('click', function () {
    Array.prototype.forEach.call(root.querySelectorAll('input,select,textarea'), function (x) { if (x.type === 'radio' || x.type === 'checkbox') x.checked = false; else x.value = ''; });
    Array.prototype.forEach.call(root.querySelectorAll('.fbk'), function (x) { x.innerHTML = ''; });
    Array.prototype.forEach.call(root.querySelectorAll('.opt'), function (x) { x.classList.remove('is-right', 'is-not'); });
    var res = document.getElementById('result'); res.innerHTML = ''; res.className = ''; this.hidden = true;
    var first = root.querySelector('input,select,textarea'); if (first) first.focus();
  });
  document.getElementById('keys').addEventListener('click', function () {
    var on = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', String(on)); this.textContent = on ? 'Hide the answers' : 'Show the answers';
    Array.prototype.forEach.call(root.querySelectorAll('.key'), function (x) { x.hidden = !on; });
  });
})();
