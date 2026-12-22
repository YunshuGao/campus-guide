LESSON = {
  n: 12, title: 'Repeat steps with a loop', minutes: 45,
  from: 'Introduction to loops',
  intention: 'Make the page repeat a step and stop at the right moment.',
  can: [
    'Name the three parts of a loop: start, test and step',
    'Change how many times a loop runs',
    'Find out why a loop never stops or stops too early',
    'Name the three building blocks of a program: sequence, selection and iteration'
  ],
  why: 'A semester has 12 weeks and a campus has hundreds of rooms. Nobody wants to write the same line for each one. With a loop you write the line once and the page repeats it.',
  words: [
    ['loop', 'lines that the page repeats'],
    ['counter', 'the variable that counts the turns. It is often called i'],
    ['start, test, step', 'where the counter begins, the question before each turn, and the change after each turn'],
    ['sequence', 'steps that run one after another, from the top'],
    ['selection', 'a choice between steps, made with if and else'],
    ['iteration', 'steps that repeat, made with a loop']
  ],
  start: [
    { q: 'What does the sign say?',
      code: `<h1 id="sign">Floors</h1>
<script>
let text = "";
for (let i = 1; i <= 3; i = i + 1) {
  text = text + i + " ";
}
document.getElementById("sign").textContent = text;
<\/script>`,
      options: [
        ['3', false, 'Each turn adds to the text. It does not replace it, so 1 and 2 are still there.'],
        ['1 2 3', true, 'Yes. The counter i is 1, then 2, then 3, and each turn adds it to the text.'],
        ['1 2', false, 'The test is i <= 3, which means 3 or less. So there is a turn for 3 too.']
      ] },
    { q: 'A page writes the same line once for every room. Which building block is that?',
      options: [
        ['Sequence', false, 'Sequence means steps that run one after another, once each.'],
        ['Selection', false, 'Selection means a choice. You made one with if and else in lesson 11.'],
        ['Iteration', true, 'Yes. Iteration means repeating. In code, it is a loop.']
      ] }
  ],
  show: {
    code: `<h1 id="sign">Bus 28</h1>
<button onclick="showStops()">Show the stops</button>

<script>
function showStops() {
  let text = "Stops: ";
  for (let i = 1; i <= 5; i = i + 1) {
    text = text + i + " ";
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`,
    notes: [
      ['let i = 1', 'Start. i is the counter, and it begins at 1.'],
      ['i <= 5', 'Test. Before each turn the page asks: is i 5 or less? When the answer is false, the loop ends.'],
      ['i = i + 1', 'Step. After each turn, i goes up by 1. Without a step the test stays true and the loop never ends.'],
      ['text = text + i + " ";', 'These are the steps that repeat. Each turn keeps the text so far and adds one number and a space.']
    ]
  },
  tasks: [
    { id: 'must1', tab: 'Must do 1', marks: 30,
      title: 'Make the loop run longer',
      goal: 'This loop writes the first three weeks of the semester. Change one number, so it writes all 12.',
      steps: [
        'Press Run, then press the yellow button. The loop has written Week 1, Week 2 and Week 3.',
        'Read the line that starts with for. It has three parts with semicolons between them: start, test and step.',
        'Decide which part says when to stop. Change its number, so the last week is Week 12.',
        'Press Run and press the button again. Then press Check my code.'
      ],
      code: `<h1 id="sign">Weeks of the semester</h1>
<button onclick="showWeeks()">Show the weeks</button>

<script>
function showWeeks() {
  let text = "";
  for (let i = 1; i <= 3; i = i + 1) {
    text = text + "Week " + i + " ";
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`,
      hints: [
        'The start says where to begin. The step says how far to go each time. The middle part is the one that ends the loop.',
        'The middle part keeps its shape:  i <= the last week'
      ],
      checks: [
        { error: true, head: 'Nothing runs yet.', text: 'Look at the line that starts with for. It needs two semicolons between its three parts.' },
        { press: 0, sel: '#sign', has: 'Week 12', head: 'Week 12 is not on the sign yet.', text: 'Look at the test, the middle part of the for line. The loop goes on while it is true. If the last week is 11, compare < with <=.' },
        { sel: '#sign', is: 'Week 1 Week 2 Week 3 Week 4 Week 5 Week 6 Week 7 Week 8 Week 9 Week 10 Week 11 Week 12', head: 'The sign should go from Week 1 to Week 12.', text: 'The start decides the first week and the test decides the last one. Compare both with your sign.' }
      ],
      done: { head: 'Twelve weeks from one line.', text: 'You changed the test, and the loop took twelve turns. The line inside it stayed the same.' },
      solution: `<h1 id="sign">Weeks of the semester</h1>
<button onclick="showWeeks()">Show the weeks</button>

<script>
function showWeeks() {
  let text = "";
  for (let i = 1; i <= 12; i = i + 1) {
    text = text + "Week " + i + " ";
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`,
      wrong: [
        { code: `<h1 id="sign">Weeks of the semester</h1>
<button onclick="showWeeks()">Show the weeks</button>

<script>
function showWeeks() {
  let text = "";
  for (let i = 12; i <= 3; i = i + 1) {
    text = text + "Week " + i + " ";
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`, says: 'Week 12 is not on the sign yet.' },
        { code: `<h1 id="sign">Weeks of the semester</h1>
<button onclick="showWeeks()">Show the weeks</button>

<script>
function showWeeks() {
  let text = "";
  for (let i = 1; i <= 13; i = i + 1) {
    text = text + "Week " + i + " ";
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`, says: 'The sign should go from Week 1 to Week 12.' }
      ] },

    { id: 'must2', tab: 'Must do 2', marks: 30,
      title: 'Fix a loop that never stops',
      goal: 'The sign should count down: 5 4 3 2 1 closed. One mistake keeps this loop going without end. The lab stops it for you. On a real page the browser would freeze.',
      steps: [
        'Press Run, then press the yellow button. The sign does not change, because the loop never reaches its end.',
        'Follow the counter on paper. i starts at 5. What is it after one step? What is it after two?',
        'Read the test: i >= 1. With the numbers on your paper, will it ever be false?',
        'Change the step, the last part of the for line, so the counter goes down. Then press Check my code.'
      ],
      code: `<h1 id="sign">The library closes soon</h1>
<button onclick="countDown()">Count the minutes</button>

<script>
function countDown() {
  let text = "";
  for (let i = 5; i >= 1; i = i + 1) {
    text = text + i + " ";
  }
  document.getElementById("sign").textContent = text + "closed";
}
<\/script>`,
      hints: [
        'The counter goes 5, 6, 7 and so on. Every one of those is 1 or more, so the test stays true.',
        'The start and the test are right. Only one sign in the last part has to change.'
      ],
      checks: [
        { error: true, head: 'Nothing runs yet.', text: 'Look at the line that starts with for. It needs two semicolons between its three parts.' },
        { press: 0, sel: '#sign', not: 'The library closes soon', head: 'The sign does not change, so the loop has not ended.', text: 'The step is the last part of the for line. On every turn it has to bring the counter closer to the end.' },
        { sel: '#sign', is: '5 4 3 2 1 closed', head: 'The loop ends now, but the numbers are not right.', text: 'The sign should say 5 4 3 2 1 closed. If it says only closed, the test was false before the first turn. Put >= back in the test and change the step.' }
      ],
      done: { head: 'Fixed. The loop counts down and stops.', text: 'Now each step brings the counter closer to the moment when the test is false. Every loop needs that.' },
      solution: `<h1 id="sign">The library closes soon</h1>
<button onclick="countDown()">Count the minutes</button>

<script>
function countDown() {
  let text = "";
  for (let i = 5; i >= 1; i = i - 1) {
    text = text + i + " ";
  }
  document.getElementById("sign").textContent = text + "closed";
}
<\/script>`,
      wrong: [
        { code: `<h1 id="sign">The library closes soon</h1>
<button onclick="countDown()">Count the minutes</button>

<script>
function countDown() {
  let text = "";
  for (let i = 5; i <= 1; i = i + 1) {
    text = text + i + " ";
  }
  document.getElementById("sign").textContent = text + "closed";
}
<\/script>`, says: 'The loop ends now, but the numbers are not right.' },
        { code: `<h1 id="sign">The library closes soon</h1>
<button onclick="countDown()">Count the minutes</button>

<script>
function countDown() {
  let text = "";
  for (let i = 5; i >= 1; i = 5 - 1) {
    text = text + i + " ";
  }
  document.getElementById("sign").textContent = text + "closed";
}
<\/script>`, says: 'The sign does not change, so the loop has not ended.' }
      ] },

    { id: 'should', tab: 'Should do', marks: 40,
      title: 'Write the loop yourself',
      goal: 'Tables 1 to 8 in the cafe are free. When someone presses the button, the sign should say Free: 1 2 3 4 5 6 7 8.',
      steps: [
        'On the empty line, write a for loop. Choose its start, its test and its step.',
        'Between its curly brackets, add the counter and a space to text. Must do 1 has a line with the same shape.',
        'Press Run and press the yellow button. Check the first number and the last one. Then press Check my code.'
      ],
      code: `<h1 id="sign">Cafe tables</h1>
<button onclick="showTables()">Which tables are free?</button>

<script>
function showTables() {
  let text = "Free: ";

  document.getElementById("sign").textContent = text;
}
<\/script>`,
      hints: [
        'Answer three questions first. Where does the counter begin? When should the loop go on? What changes after each turn?',
        'The shape is:  for (start; test; step) { text = text + something }'
      ],
      checks: [
        { error: true, head: 'Nothing runs yet.', text: 'The for line needs round brackets with two semicolons inside, then a pair of curly brackets.' },
        { code: '(for|while)\\s*\\(', head: 'There is no loop yet.', text: 'Write a line that starts with for, on the empty line between the two lines that are there.' },
        { press: 0, sel: '#sign', has: '1 2 3', head: 'The sign does not show 1 2 3 and so on.', text: 'Each turn has to keep the text so far, then add the counter and a space. If only one number shows, each turn wipes out the last one.' },
        { sel: '#sign', has: '8', head: 'The last table is missing.', text: 'Table 8 is free too. With i < 8 the loop ends before it adds 8. Compare < with <=.' },
        { sel: '#sign', is: 'Free: 1 2 3 4 5 6 7 8', head: 'The numbers are there, but the sign is not exact.', text: 'It should say Free: 1 2 3 4 5 6 7 8. Check that the loop starts at 1 and ends after 8.' }
      ],
      done: { head: 'You wrote a loop from an empty line.', text: 'Start, test, step, and one line that repeats. For 80 tables you would change one number.' },
      solution: `<h1 id="sign">Cafe tables</h1>
<button onclick="showTables()">Which tables are free?</button>

<script>
function showTables() {
  let text = "Free: ";
  for (let i = 1; i <= 8; i = i + 1) {
    text = text + i + " ";
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`,
      wrong: [
        { code: `<h1 id="sign">Cafe tables</h1>
<button onclick="showTables()">Which tables are free?</button>

<script>
function showTables() {
  let text = "Free: ";
  for (let i = 1; i < 8; i = i + 1) {
    text = text + i + " ";
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`, says: 'The last table is missing.' },
        { code: `<h1 id="sign">Cafe tables</h1>
<button onclick="showTables()">Which tables are free?</button>

<script>
function showTables() {
  let text = "Free: ";
  for (let i = 1; i <= 8; i = i + 1) {
    text = i + " ";
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`, says: 'The sign does not show 1 2 3 and so on.' }
      ] },

    { id: 'could', tab: 'Could do', marks: 0,
      title: 'Put a decision inside the loop',
      goal: 'Workers are painting room 4. The sign should say 1 2 3 painting 5 6. Use if and else inside the loop to choose what each turn adds.',
      steps: [
        'Inside the loop, ask if i is 4. Use three equals signs, as in lesson 11.',
        'When it is, add "painting " to text. Otherwise add i and a space, as the line does now.',
        'All three building blocks are now in one function. Point to the sequence, the selection and the iteration.'
      ],
      code: `<h1 id="sign">Rooms on level 1</h1>
<button onclick="showRooms()">Which rooms are open?</button>

<script>
function showRooms() {
  let text = "";
  for (let i = 1; i <= 6; i = i + 1) {
    text = text + i + " ";
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`,
      hints: [
        'The loop asks the question on every turn, so the if goes between the curly brackets of the loop.',
        'The shape inside the loop is:  if (i === 4) { add one thing } else { add the other }'
      ],
      checks: [
        { error: true, head: 'Nothing runs yet.', text: 'Count the curly brackets. The function, the loop, if and else each need their own pair.' },
        { press: 0, sel: '#sign', has: 'painting', head: 'Room 4 is not marked yet.', text: 'Ask if i is 4 with three equals signs. One equals sign would put 4 back into i on every turn, and the loop would never end.' },
        { sel: '#sign', is: '1 2 3 painting 5 6', head: 'Room 4 is marked, but the sign is not right yet.', text: 'It should say 1 2 3 painting 5 6. If the 4 is still there, the line that adds i belongs in the else block.' }
      ],
      done: { head: 'All three building blocks in one function.', text: 'Sequence: the lines run from the top. Iteration: the loop repeats. Selection: if and else choose. Every program is made of these three.' },
      solution: `<h1 id="sign">Rooms on level 1</h1>
<button onclick="showRooms()">Which rooms are open?</button>

<script>
function showRooms() {
  let text = "";
  for (let i = 1; i <= 6; i = i + 1) {
    if (i === 4) {
      text = text + "painting ";
    } else {
      text = text + i + " ";
    }
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`,
      wrong: [
        { code: `<h1 id="sign">Rooms on level 1</h1>
<button onclick="showRooms()">Which rooms are open?</button>

<script>
function showRooms() {
  let text = "";
  for (let i = 1; i <= 6; i = i + 1) {
    if (i = 4) {
      text = text + "painting ";
    } else {
      text = text + i + " ";
    }
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`, says: 'Room 4 is not marked yet.' },
        { code: `<h1 id="sign">Rooms on level 1</h1>
<button onclick="showRooms()">Which rooms are open?</button>

<script>
function showRooms() {
  let text = "";
  for (let i = 1; i <= 6; i = i + 1) {
    if (i === 4) {
      text = text + "painting ";
    }
    text = text + i + " ";
  }
  document.getElementById("sign").textContent = text;
}
<\/script>`, says: 'Room 4 is marked, but the sign is not right yet.' }
      ] }
  ],
  stuck: [
    'Follow the counter on paper: its value, the answer to the test, the text so far. Two or three turns are enough.',
    'If one number is missing at the end, compare < with <=.',
    'If only the last number shows, the line inside the loop does not keep the text so far.'
  ],
  exit: {
    q: 'This loop should write 1 2 3 4 5. What does it write?',
    code: `let text = "";
for (let i = 1; i < 5; i = i + 1) {
  text = text + i + " ";
}`,
    options: [
      ['1 2 3 4 5', false, 'For that, the test must still be true when i is 5. But 5 < 5 is false.'],
      ['5', false, 'Each turn adds to the text, so the earlier numbers stay. And there is no turn for 5.'],
      ['1 2 3 4', true, 'Yes. When i is 5, the test 5 < 5 is false and the loop ends. With i <= 5 it would write 5 too.'],
      ['Numbers without end', false, 'The step adds 1 after each turn, so the test becomes false when i reaches 5.']
    ]
  },
  design: {
    online: 'Students do the code lab alone. In a blended class, act out Must do 2 first: one student is the counter, one asks the test, one writes the text on the board. The lab is a SCORM item that sends its mark to the gradebook.',
    watch: 'When a loop goes wrong, beginners change its numbers at random. The lesson asks them to follow the counter on paper before they touch the code. A loop that never ends is safe here, because the lab stops it.'
  }
}
