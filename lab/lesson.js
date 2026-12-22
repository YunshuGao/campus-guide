/* Lessons 9 and 10: Make a Button Work. The lab in the module that uses all five tools. */
(function () {
  function plain(t) { return String(t || '').toLowerCase().replace(/\s+/g, ' ').replace(/[.!]+$/, '').trim(); }
  function yes(head, text) { return { ok: true, head: head, text: text }; }
  function no(head, text) { return { ok: false, head: head, text: text }; }
  LESSON = {
  n: 9, key: 'lessons-9-10', title: 'Make a Button Work', from: 'Interactive buttons and Writing functions',
  head: { module: 'Make a Button Work', h1: 'Build: code lab' },
  home: '../start/index.html',
  why: 'A page that answers a press can tell a new student something useful straight away, such as whether the library is open. A button, a function and an id are the three parts behind every press.',
  words: [
    ['onclick', 'the part of a button tag that names the function to run when someone presses the button'],
    ['function', 'a named set of steps that runs when something calls its name'],
    ['call', 'to run a function by writing its name with brackets, like check()'],
    ['id', 'a name you give to one part of the page, so that code can find it'],
    ['textContent', 'the words inside one part of the page, which code can read or change']
  ],
  startTitle: 'Quick check: where should you start?',
  startText: 'Three questions, no marks. If you are not sure, choose I don\'t know yet. That gives you a better starting point than a guess.',
  tracer: true,
  advice: function (right) {
    if (right[0] && right[1] && right[2]) return ['should', 'You know the three parts. You can start at Should do. The two Must do tasks are short and carry marks, so come back for them.'];
    if (right[0] && right[1]) return ['must2', 'You know what the parts do. Start at Must do 2, where the names do not match. Must do 1 is short and carries marks, so come back for it.'];
    return ['must1', 'Start at Must do 1. It gives you code that works, and you change one thing.'];
  },
  rows: { must1: 'Change the words a button shows', must2: 'Find and fix the reason a button does nothing', should: 'Write a function that changes the words on a page', could: 'Stretch: make the page choose with if and else' },
  reflect: 'Next time a button does nothing, what will you check first?',
  next: 'Next in the module: the Blackboard test, then a small web page of your own.',
  design: { online: 'Students do this lab alone after the video, the short lesson and the H5P practice. Blackboard receives the mark and every answer, so the facilitator can see who is stuck on names and who is stuck on ids.', watch: 'Most buttons that do nothing have two names that do not match. The first message says where to look. The second says exactly what differs.' },
  start: [
    { q: 'What happens when someone presses this button?',
      code: '<button onclick="check()">Is the library open?</button>',
      options: [
        ['The page shows the word check.', false, 'check is the name of a function. The button runs it. It does not show the name.'],
        ['The page runs the function called check.', true, 'Yes. onclick is the call, and check is the name of the function it calls.'],
        ['The page looks for mistakes in the code.', false, 'check is only a name here. It could have been called anything.']],
      idk: 'Good to know. The button runs the function called check.' },
    { q: 'Which part of the page does this line change?',
      code: 'document.getElementById("sign").textContent = "Closed";',
      options: [
        ['The part with id="sign".', true, 'Yes. The id tells the code which part to change.'],
        ['Every part of the page.', false, 'Only one part changes: the part whose id is sign.'],
        ['The button that was pressed.', false, 'The line names the part it wants, and that is sign, not the button.']],
      idk: 'Good to know. It changes the part whose id is sign.' },
    { q: 'The button says onclick="show()". The function is called showSign. What happens when you press the button?',
      options: [
        ['It works, because the names are close.', false, 'Close is not enough. The browser looks for the exact name.'],
        ['The page fixes the name by itself.', false, 'The browser never guesses a name. You have to match them.'],
        ['Nothing changes, because the names do not match.', true, 'Yes. The button calls show, and there is no function with that name.']],
      idk: 'Good to know. Nothing changes, because the two names must match exactly.' }
  ],
  tasks: [
    { id: 'must1', tab: 'Must do 1', marks: 30,
      title: 'Make the sign say something new',
      goal: 'This code already works. See what it does, then make it yours.',
      guess: true,
      steps: ['Read the code. Before you run it, write what the sign will say after someone presses the button.',
              'Press Run, then press the yellow button on the page.',
              'Change the words between the last quote marks, so the sign says something of your own. Then press Check my code.'],
      code: ['<h1 id="sign">Press the button</h1>', '<button onclick="check()">Is the library open?</button>', '',
             '<script>', 'function check() {', '  document.getElementById("sign").textContent = "Yes, until 8 pm";', '}', '<\/script>'].join('\n'),
      hints: ['Look for the words Yes, until 8 pm. Those are the words to change.',
              'Keep both quote marks and the semicolon. Only the words between the quote marks change.'],
      judge: function (r) {
        var said = r.press[0].text;
        if (plain(said) === 'yes, until 8 pm') return no('The code works. Now make it yours.', 'The sign still says Yes, until 8 pm. Change those words in the code, then check again.');
        if (!said) return no('The sign is empty now.', 'Put some words between the last two quote marks.');
        return yes('The sign now says: ' + said, 'The button called check, check ran, and the sign changed. Those are the three parts.');
      } },

    { id: 'must2', tab: 'Must do 2', marks: 30,
      title: 'Fix a button that does nothing',
      goal: 'This button should tell students which room to go to. It does nothing, because of two small mistakes.',
      steps: ['Press Run, then press the yellow button. The sign does not change.',
              'Compare the name after onclick with the name after function.',
              'Compare the id in the heading with the id inside the function.',
              'Fix both mistakes. Then press Check my code.'],
      code: ['<h1 id="room">Where is my class?</h1>', '<button onclick="showRoom()">Show me the room</button>', '',
             '<script>', 'function showroom() {', '  document.getElementById("rooms").textContent = "Level 2, Room 5";', '}', '<\/script>'].join('\n'),
      hints: ['Capital letters count. The two names must be the same, letter by letter.',
              'The id must be the same in both places too. One of them has an extra letter.'],
      judge: function (r) {
        return yes('Fixed. The sign now says: ' + r.press[0].text, 'When a button does nothing, check the names first, then the ids. That finds most mistakes.');
      } },

    { id: 'should', tab: 'Should do', marks: 40,
      title: 'Write the function yourself',
      goal: 'When someone presses the button, the sign should say Printer: ready. The button and the id are done. The function is empty.',
      steps: ['Find the id of the heading.',
              'Inside the function, write one line that changes the words to Printer: ready',
              'Press Run and try the button. Then press Check my code.'],
      code: ['<h1 id="printer">Printer: not checked</h1>', '<button onclick="checkPrinter()">Check the printer</button>', '',
             '<script>', 'function checkPrinter() {', '  ', '}', '<\/script>'].join('\n'),
      hints: ['Start with document.getElementById and put the heading\'s id in the brackets, inside quote marks.',
              'The line has this shape:  document.getElementById("the id").textContent = "the words";'],
      judge: function (r) {
        var said = r.press[0].text;
        if (plain(said) !== 'printer: ready') return no('The function works. The words are different.', 'The sign says: ' + (said || '(nothing)') + '. The task asks for Printer: ready');
        return yes('You wrote a working function.', 'The id finds the sign, and textContent changes its words. You can use this line on any page.');
      } },

    { id: 'could', tab: 'Could do', marks: 0,
      title: 'Let the page decide',
      goal: 'The library closes at 8 pm, which is 20 on a 24 hour clock. Before 20 the sign should say Open. From 20 on it should say Closed.',
      steps: ['Each button sends a number to the function. Inside the function that number is called hour.',
              'Use if and else to choose the words.',
              'Press Check my code. It also tries 19 and 20.'],
      code: ['<h1 id="sign">Choose a time</h1>', '<button onclick="check(10)">At 10 am</button>', '<button onclick="check(21)">At 9 pm</button>', '',
             '<script>', 'function check(hour) {', '  ', '}', '<\/script>'].join('\n'),
      hints: ['The shape is:  if (hour < 20) { one line } else { another line }',
              'Each line is the one you know:  document.getElementById("sign").textContent = "Open";'],
      calls: [[19], [20]], press: [0, 1],
      judge: function (r) {
        var am = plain(r.press[0].text), pm = plain(r.press[1].text), at19 = plain(r.call[0].text), at20 = plain(r.call[1].text);
        if (am !== 'open') return no('At 10 am the sign should say Open.', 'It says: ' + (r.press[0].text || '(nothing)') + '. Look at the line that runs when hour is less than 20.');
        if (pm !== 'closed') return no('10 am is right. At 9 pm the sign should say Closed.', 'It says: ' + (r.press[1].text || '(nothing)') + '. Look at the line after else.');
        if (at20 !== 'closed') return no('Both buttons are right. At exactly 20 the sign should say Closed.', 'Your sign says Open at 20. Compare < (less than) with <= (less than or equal to).');
        if (at19 !== 'open') return no('Both buttons are right. At 19 the library is still open.', 'Your sign says Closed at 19. Check the number in your if line.');
        return yes('The page decides by itself now.', 'It is open at 19 and closed at 20. You used one function for every hour of the day.');
      } }
  ]
  };
})();
