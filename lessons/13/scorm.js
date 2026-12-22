/* SCORM 1.2: how the lab talks to the course (Blackboard or any other LMS).
   With no course around it, the lab still works and saves in this browser. */
var Course = (function () {
  'use strict';
  var api = null, live = false, closed = false, began = Date.now(), next = 0;
  var KEY = 'campus-guide';
  var LIMIT = 4096;                                   // SCORM 1.2 allows 4096 characters of saved work
  var sent = { core: {}, answers: [] };               // shown to reviewers in the preview

  function look(win) {
    for (var i = 0; win && i < 12; i++) {
      if (win.API) return win.API;
      if (!win.parent || win.parent === win) return null;
      win = win.parent;
    }
    return null;
  }
  function find() {
    try { var here = look(window); if (here) return here; } catch (e) { /* another website is around us */ }
    try { return window.opener ? look(window.opener) : null; } catch (e) { return null; }
  }
  function set(name, value) {
    value = String(value);
    if (/^cmi\.core\./.test(name)) sent.core[name] = value;
    return live ? String(api.LMSSetValue(name, value)) === 'true' : true;
  }
  function get(name) { return live ? String(api.LMSGetValue(name) || '') : ''; }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function span(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    return two(Math.floor(s / 3600)) + ':' + two(Math.floor(s / 60) % 60) + ':' + two(s % 60);
  }
  function now() { var d = new Date(); return two(d.getHours()) + ':' + two(d.getMinutes()) + ':' + two(d.getSeconds()); }

  return {
    sent: sent,
    isLive: function () { return live; },

    /* Open the talk with the course and return the saved work, if there is any. */
    start: function (key) {
      KEY = key || KEY;
      api = find();
      if (api) live = String(api.LMSInitialize('')) === 'true';
      var saved = '';
      if (live) {
        saved = get('cmi.suspend_data');
        next = parseInt(get('cmi.interactions._count'), 10) || 0;
        if (get('cmi.core.lesson_status') === 'not attempted') set('cmi.core.lesson_status', 'incomplete');
      } else {
        try { saved = localStorage.getItem(KEY) || ''; } catch (e) { saved = ''; }
      }
      try { return saved ? JSON.parse(saved) : null; } catch (e) { return null; }
    },

    /* Save the work, the place, the mark and the status. */
    save: function (work, place, mark, done) {
      var text = JSON.stringify(work), ids = Object.keys(work.t || {}).reverse();
      for (var i = 0; text.length > LIMIT && i < ids.length; i++) { work.t[ids[i]][0] = ''; text = JSON.stringify(work); }
      set('cmi.core.lesson_location', place);
      set('cmi.core.score.min', 0);
      set('cmi.core.score.max', 100);
      set('cmi.core.score.raw', mark);
      set('cmi.core.lesson_status', done ? 'passed' : 'incomplete');
      set('cmi.core.exit', done ? '' : 'suspend');
      if (live) {
        set('cmi.suspend_data', text);
        return String(api.LMSCommit('')) === 'true';
      }
      try { localStorage.setItem(KEY, text); return true; } catch (e) { return false; }
    },

    /* One line in the teacher's report: which question, what was answered, right or wrong. */
    answer: function (id, type, given, right, pattern) {
      given = String(given).replace(/\s+/g, ' ').slice(0, 250);
      sent.answers.push({ id: id, given: given, right: right, at: now() });
      if (!live) return;
      var at = 'cmi.interactions.' + next + '.';
      next += 1;
      set(at + 'id', id);
      set(at + 'type', type);
      set(at + 'time', now());
      if (pattern) set(at + 'correct_responses.0.pattern', pattern);
      set(at + 'student_response', given);
      set(at + 'result', right ? 'correct' : 'wrong');
    },

    /* Close the talk once, with the time spent. */
    finish: function () {
      if (closed) return;
      closed = true;
      set('cmi.core.session_time', span(Date.now() - began));
      if (live) { api.LMSCommit(''); api.LMSFinish(''); live = false; }
    },

    forget: function () { try { localStorage.removeItem(KEY); } catch (e) { /* nothing saved */ } }
  };
})();
