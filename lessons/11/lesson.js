LESSON = {
  n: 11, title: 'Let the page decide', minutes: 45,
  from: 'Conditional logic',
  intention: 'Write code that chooses between two answers.',
  can: [
    'Write an if and else that chooses between two answers',
    'Compare two values with <, >, <=, >= and ===',
    'Test a decision on both sides of its limit',
    'Find the condition that gives the wrong answer'
  ],
  why: 'Everyone opens the same campus guide, but not everyone needs the same answer. With if and else the page looks at the time, the day or a number, then chooses what to say.',
  words: [
    ['condition', 'a question between round brackets. Its answer is true or false'],
    ['if', 'runs its block when the condition is true'],
    ['else', 'runs its block when the condition is false'],
    ['block', 'the lines between one pair of curly brackets'],
    ['===', 'asks if two values are the same. One equals sign only stores a value'],
    ['<= and >=', 'less than or equal to, more than or equal to']
  ],
  start: [
    { q: 'What does the sign say?',
      code: `<h1 id="sign">Front desk</h1>
<script>
let hour = 9;
if (hour < 8) {
  document.getElementById("sign").textContent = "Too early";
} else {
  document.getElementById("sign").textContent = "Come in";
}
<\/script>`,
      options: [
        ['Too early', false, 'That block runs only when hour is less than 8. Here hour is 9, so the page skips it.'],
        ['Come in', true, 'Yes. 9 is not less than 8. The condition is false, so the else block runs.'],
        ['Too early, then Come in', false, 'Only one of the two blocks runs. That is what else is for.']
      ] },
    { q: 'The page should do something only when day is Monday. Which line asks that?',
      options: [
        ['if (day = "Monday")', false, 'One equals sign puts Monday into day. It does not ask a question.'],
        ['if (day === "Monday")', true, 'Yes. Three equals signs ask if the two values are the same.'],
        ['if (day === Monday)', false, 'Monday is a word here, so it needs quote marks. Without them the browser looks for a variable called Monday.']
      ] }
  ],
  show: {
    code: `<h1 id="sign">Quiet room</h1>
<label for="people">People inside</label>
<input id="people" value="12">
<button onclick="check()">Is there a seat?</button>

<script>
function check() {
  let people = Number(document.getElementById("people").value);
  if (people < 20) {
    document.getElementById("sign").textContent = "Yes, come in";
  } else {
    document.getElementById("sign").textContent = "No, it is full";
  }
}
<\/script>`,
    notes: [
      ['let people = Number(', 'The typed text becomes a number first, as in lesson 8. Then the page can compare it.'],
      ['(people < 20)', 'This is the condition. It asks: are there fewer than 20 people? The answer is true or false.'],
      ['if', 'When the answer is true, the block after if runs. The page skips the other block.'],
      ['else {', 'When the answer is false, the block after else runs. One of the two always runs, never both.']
    ]
  },
  tasks: [
    { id: 'must1', tab: 'Must do 1', marks: 30,
      title: 'Move the limit',
      goal: 'The cafe serves hot food before 15, which is 3 pm on a 24 hour clock. See how the page decides, then give the kitchen two more hours.',
      steps: [
        'Press Run. Press the yellow button with 14 in the box. Then type 16 and press it again. The sign gives two different answers.',
        'Find the condition. It is between the round brackets after if.',
        'The cafe now serves hot food before 17. Change one number in the condition.',
        'Try 16 and 17 in the box. The answer should change between them. Then press Check my code.'
      ],
      code: `<h1 id="sign">Cafe kitchen</h1>
<label for="hour">Hour, from 0 to 23</label>
<input id="hour" value="14">
<button onclick="check()">What can I eat?</button>

<script>
function check() {
  let hour = Number(document.getElementById("hour").value);
  if (hour < 15) {
    document.getElementById("sign").textContent = "Hot food";
  } else {
    document.getElementById("sign").textContent = "Cold food only";
  }
}
<\/script>`,
      hints: [
        'Only one number in the code is a time of day that the page compares with. Look at the line that starts with if.',
        'The condition keeps its shape:  hour < the new limit'
      ],
      checks: [
        { error: true, head: 'Nothing runs yet.', text: 'Change only the number. Keep the round brackets and the curly bracket on that line.' },
        { type: ['#hour', '16'], press: 0, sel: '#sign', is: 'Hot food', head: 'At 16 the sign should say Hot food.', text: 'The new limit is 17, and 16 is before it. Look at the number and the direction of the sign in the condition.' },
        { type: ['#hour', '17'], press: 0, sel: '#sign', is: 'Cold food only', head: 'At 17 the kitchen has stopped.', text: 'Your sign still says Hot food at 17. Use < 17. It means before 17, so 17 itself is not included.' },
        { type: ['#hour', '9'], press: 0, sel: '#sign', is: 'Hot food', head: 'At 9 in the morning there should be hot food.', text: 'The condition should be true for every hour before 17.' }
      ],
      done: { head: 'Hot food until 17.', text: 'You changed one number and the decision moved. You also tried a number on each side of the limit, which is how you test a decision.' },
      solution: `<h1 id="sign">Cafe kitchen</h1>
<label for="hour">Hour, from 0 to 23</label>
<input id="hour" value="14">
<button onclick="check()">What can I eat?</button>

<script>
function check() {
  let hour = Number(document.getElementById("hour").value);
  if (hour < 17) {
    document.getElementById("sign").textContent = "Hot food";
  } else {
    document.getElementById("sign").textContent = "Cold food only";
  }
}
<\/script>`,
      wrong: [
        { code: `<h1 id="sign">Cafe kitchen</h1>
<label for="hour">Hour, from 0 to 23</label>
<input id="hour" value="14">
<button onclick="check()">What can I eat?</button>

<script>
function check() {
  let hour = Number(document.getElementById("hour").value);
  if (hour <= 17) {
    document.getElementById("sign").textContent = "Hot food";
  } else {
    document.getElementById("sign").textContent = "Cold food only";
  }
}
<\/script>`, says: 'At 17 the kitchen has stopped.' },
        { code: `<h1 id="sign">Cafe kitchen</h1>
<label for="hour">Hour, from 0 to 23</label>
<input id="hour" value="14">
<button onclick="check()">What can I eat?</button>

<script>
function check() {
  let hour = Number(document.getElementById("hour").value);
  if (hour > 17) {
    document.getElementById("sign").textContent = "Hot food";
  } else {
    document.getElementById("sign").textContent = "Cold food only";
  }
}
<\/script>`, says: 'At 16 the sign should say Hot food.' }
      ] },

    { id: 'must2', tab: 'Must do 2', marks: 30,
      title: 'Fix a desk that is always closed',
      goal: 'The lost property desk is closed on Sunday and open on Monday. This page says Closed today for both, because of one mistake.',
      steps: [
        'Press Run. Choose Monday and press the yellow button, then do the same with Sunday. The answer never changes.',
        'The page always runs the first block, so look at the condition between the round brackets after if.',
        'One equals sign stores a value. Three equals signs ask if two values are the same. Which one does this line need?',
        'Fix the condition, then press Check my code.'
      ],
      code: `<h1 id="sign">Lost property desk</h1>
<label for="day">Day</label>
<select id="day"><option>Monday</option><option>Sunday</option></select>
<button onclick="check()">Is the desk open?</button>

<script>
function check() {
  let day = document.getElementById("day").value;
  if (day = "Sunday") {
    document.getElementById("sign").textContent = "Closed today";
  } else {
    document.getElementById("sign").textContent = "Open until 4 pm";
  }
}
<\/script>`,
      hints: [
        'As it is now, the line puts Sunday into day every time, even when someone chose Monday.',
        'The condition keeps its shape:  the variable, three equals signs, the word in quote marks.'
      ],
      checks: [
        { error: true, head: 'Nothing runs yet.', text: 'Look at the line that starts with if. It needs two round brackets and one opening curly bracket.' },
        { pick: ['#day', 'Monday'], press: 0, sel: '#sign', is: 'Open until 4 pm', head: 'On Monday the desk should be open.', text: 'Look at the condition again. It should ask if day is the same as "Sunday", with three equals signs and quote marks.' },
        { pick: ['#day', 'Sunday'], press: 0, sel: '#sign', is: 'Closed today', head: 'On Sunday the desk should be closed.', text: 'Monday is right now. Compare the word in the condition with the word in the menu: the same letters and the same capital.' }
      ],
      done: { head: 'Fixed. Each day gets its own answer.', text: 'One equals sign stores a value. Three equals signs ask a question. When an answer never changes, look at the condition first.' },
      solution: `<h1 id="sign">Lost property desk</h1>
<label for="day">Day</label>
<select id="day"><option>Monday</option><option>Sunday</option></select>
<button onclick="check()">Is the desk open?</button>

<script>
function check() {
  let day = document.getElementById("day").value;
  if (day === "Sunday") {
    document.getElementById("sign").textContent = "Closed today";
  } else {
    document.getElementById("sign").textContent = "Open until 4 pm";
  }
}
<\/script>`,
      wrong: [
        { code: `<h1 id="sign">Lost property desk</h1>
<label for="day">Day</label>
<select id="day"><option>Monday</option><option>Sunday</option></select>
<button onclick="check()">Is the desk open?</button>

<script>
function check() {
  let day = document.getElementById("day").value;
  if (day === Sunday) {
    document.getElementById("sign").textContent = "Closed today";
  } else {
    document.getElementById("sign").textContent = "Open until 4 pm";
  }
}
<\/script>`, says: 'On Monday the desk should be open.' },
        { code: `<h1 id="sign">Lost property desk</h1>
<label for="day">Day</label>
<select id="day"><option>Monday</option><option>Sunday</option></select>
<button onclick="check()">Is the desk open?</button>

<script>
function check() {
  let day = document.getElementById("day").value;
  if (day === "sunday") {
    document.getElementById("sign").textContent = "Closed today";
  } else {
    document.getElementById("sign").textContent = "Open until 4 pm";
  }
}
<\/script>`, says: 'On Sunday the desk should be closed.' }
      ] },

    { id: 'should', tab: 'Should do', marks: 40,
      title: 'Write the decision yourself',
      goal: 'The printer in the library takes up to 50 pages. For 50 pages or fewer the sign should say Print it here. For more it should say Use the print shop.',
      steps: [
        'Under the line that starts with let, write an if. Its condition is about pages and 50.',
        'Between its curly brackets, change the sign to Print it here.',
        'Add else with its own curly brackets. There, change the sign to Use the print shop.',
        'Try 20, 50 and 51 in the box, then press Check my code.'
      ],
      code: `<h1 id="sign">Library printer</h1>
<label for="pages">How many pages?</label>
<input id="pages" value="20">
<button onclick="check()">Where can I print?</button>

<script>
function check() {
  let pages = Number(document.getElementById("pages").value);

}
<\/script>`,
      hints: [
        'The shape is:  if (condition) { one line } else { another line }',
        'Each line inside the curly brackets is the one you know from lesson 9. It starts with document.getElementById("sign")'
      ],
      checks: [
        { error: true, head: 'Nothing runs yet.', text: 'The condition needs round brackets. Each block needs its own pair of curly brackets.' },
        { type: ['#pages', '20'], press: 0, sel: '#sign', not: 'Library printer', head: 'The sign does not change yet.', text: 'Write the if and the else under the line that starts with let. Each one changes the words on the sign. If they are there, check textContent: small t, capital C.' },
        { type: ['#pages', '20'], press: 0, sel: '#sign', is: 'Print it here', head: 'For 20 pages the sign should say Print it here.', text: 'If it says Use the print shop, look for the word else. A line that comes after the if block without else runs every time.' },
        { type: ['#pages', '80'], press: 0, sel: '#sign', is: 'Use the print shop', head: 'For 80 pages the sign should say Use the print shop.', text: 'This is the job of the else block. It runs when the condition is false.' },
        { type: ['#pages', '50'], press: 0, sel: '#sign', is: 'Print it here', head: 'Right for 20 and 80. At exactly 50 the printer still works.', text: 'Up to 50 includes 50. Compare < (less than) with <= (less than or equal to).' },
        { type: ['#pages', '51'], press: 0, sel: '#sign', is: 'Use the print shop', head: 'Right at 50. At 51 it is one page too many.', text: 'Check the number in your condition. The limit is 50.' }
      ],
      done: { head: 'You wrote a decision that is right at its limit.', text: 'The page asks one question, then runs one of two blocks. 50 and 51 give different answers, as they should.' },
      solution: `<h1 id="sign">Library printer</h1>
<label for="pages">How many pages?</label>
<input id="pages" value="20">
<button onclick="check()">Where can I print?</button>

<script>
function check() {
  let pages = Number(document.getElementById("pages").value);
  if (pages <= 50) {
    document.getElementById("sign").textContent = "Print it here";
  } else {
    document.getElementById("sign").textContent = "Use the print shop";
  }
}
<\/script>`,
      wrong: [
        { code: `<h1 id="sign">Library printer</h1>
<label for="pages">How many pages?</label>
<input id="pages" value="20">
<button onclick="check()">Where can I print?</button>

<script>
function check() {
  let pages = Number(document.getElementById("pages").value);
  if (pages < 50) {
    document.getElementById("sign").textContent = "Print it here";
  } else {
    document.getElementById("sign").textContent = "Use the print shop";
  }
}
<\/script>`, says: 'Right for 20 and 80. At exactly 50 the printer still works.' },
        { code: `<h1 id="sign">Library printer</h1>
<label for="pages">How many pages?</label>
<input id="pages" value="20">
<button onclick="check()">Where can I print?</button>

<script>
function check() {
  let pages = Number(document.getElementById("pages").value);
  if (pages <= 50) {
    document.getElementById("sign").textContent = "Print it here";
  }
  document.getElementById("sign").textContent = "Use the print shop";
}
<\/script>`, says: 'For 20 pages the sign should say Print it here.' }
      ] },

    { id: 'could', tab: 'Could do', marks: 0,
      title: 'Choose between three answers',
      goal: 'The walk to the bus stop takes 5 minutes. Under 5 minutes the sign says Take the next bus. From 5 to 14 it should say Walk now. From 15 it says Time for a coffee.',
      steps: [
        'Two of the three answers are there. Between the if block and the else block, add else if with its own condition and its own curly brackets.',
        'In that block, change the sign to Walk now.',
        'Before you press the button, write down what you expect for 4, 5, 14 and 15. Then try all four.'
      ],
      code: `<h1 id="sign">Bus 28</h1>
<label for="minutes">Minutes until the bus leaves</label>
<input id="minutes" value="8">
<button onclick="check()">Do I have time?</button>

<script>
function check() {
  let minutes = Number(document.getElementById("minutes").value);
  if (minutes < 5) {
    document.getElementById("sign").textContent = "Take the next bus";
  } else {
    document.getElementById("sign").textContent = "Time for a coffee";
  }
}
<\/script>`,
      hints: [
        'The page reads the conditions from the top. The first one that is true wins, and the page skips the rest.',
        'The shape is:  } else if (another condition) { one line } else {'
      ],
      checks: [
        { error: true, head: 'Nothing runs yet.', text: 'Count the curly brackets. There are three blocks now, and each one needs its own pair.' },
        { type: ['#minutes', '4'], press: 0, sel: '#sign', is: 'Take the next bus', head: 'With 4 minutes left, the sign should say Take the next bus.', text: 'The first condition that is true wins. Ask about less than 5 before you ask about less than 15.' },
        { type: ['#minutes', '5'], press: 0, sel: '#sign', is: 'Walk now', head: 'With 5 minutes left, the sign should say Walk now.', text: 'The else if block has to catch every number from 5 to 14. Numbers under 5 are already gone, so one comparison is enough.' },
        { type: ['#minutes', '14'], press: 0, sel: '#sign', is: 'Walk now', head: 'With 14 minutes left, the sign should still say Walk now.', text: 'Check the number in the second condition. The coffee starts at 15.' },
        { type: ['#minutes', '15'], press: 0, sel: '#sign', is: 'Time for a coffee', head: 'With 15 minutes left, there is time for a coffee.', text: 'The second condition should be false at 15, so that else can run.' }
      ],
      done: { head: 'Three answers, one decision.', text: 'You used the order of the conditions. Each else if only sees the numbers that the conditions above it let through.' },
      solution: `<h1 id="sign">Bus 28</h1>
<label for="minutes">Minutes until the bus leaves</label>
<input id="minutes" value="8">
<button onclick="check()">Do I have time?</button>

<script>
function check() {
  let minutes = Number(document.getElementById("minutes").value);
  if (minutes < 5) {
    document.getElementById("sign").textContent = "Take the next bus";
  } else if (minutes < 15) {
    document.getElementById("sign").textContent = "Walk now";
  } else {
    document.getElementById("sign").textContent = "Time for a coffee";
  }
}
<\/script>`,
      wrong: [
        { code: `<h1 id="sign">Bus 28</h1>
<label for="minutes">Minutes until the bus leaves</label>
<input id="minutes" value="8">
<button onclick="check()">Do I have time?</button>

<script>
function check() {
  let minutes = Number(document.getElementById("minutes").value);
  if (minutes < 15) {
    document.getElementById("sign").textContent = "Walk now";
  } else if (minutes < 5) {
    document.getElementById("sign").textContent = "Take the next bus";
  } else {
    document.getElementById("sign").textContent = "Time for a coffee";
  }
}
<\/script>`, says: 'With 4 minutes left, the sign should say Take the next bus.' },
        { code: `<h1 id="sign">Bus 28</h1>
<label for="minutes">Minutes until the bus leaves</label>
<input id="minutes" value="8">
<button onclick="check()">Do I have time?</button>

<script>
function check() {
  let minutes = Number(document.getElementById("minutes").value);
  if (minutes < 5) {
    document.getElementById("sign").textContent = "Take the next bus";
  } else if (minutes > 5) {
    document.getElementById("sign").textContent = "Walk now";
  } else {
    document.getElementById("sign").textContent = "Time for a coffee";
  }
}
<\/script>`, says: 'With 5 minutes left, the sign should say Walk now.' }
      ] }
  ],
  stuck: [
    'If the answer is always the same, look for a single equals sign in the condition. Use three to ask a question.',
    'Count the curly brackets. The function, if and else each need their own pair.',
    'If only the limit itself gives the wrong answer, compare < with <=.'
  ],
  exit: {
    q: 'What does the sign say?',
    code: `let seats = 30;
if (seats > 30) {
  document.getElementById("sign").textContent = "Big room";
} else {
  document.getElementById("sign").textContent = "Small room";
}`,
    options: [
      ['Big room', false, 'That needs more than 30. To include 30 itself, the condition would be seats >= 30.'],
      ['Small room', true, 'Yes. 30 is not more than 30, so the condition is false and the else block runs.'],
      ['Big room, then Small room', false, 'Only one of the two blocks runs, never both.'],
      ['Nothing changes, because 30 is the limit', false, 'else catches every case where the condition is false, so one of the two blocks always runs.']
    ]
  },
  design: {
    online: 'Students do the code lab alone. In a blended class, one student types a number, the others say which block will run, then someone presses the button. The lab is a SCORM item that sends its mark to the gradebook.',
    watch: 'A single equals sign in the condition gives an answer that never changes. Students see that first, then learn why. Every task also checks the limit itself, because that is where most decisions go wrong.'
  }
}
