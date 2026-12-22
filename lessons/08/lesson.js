LESSON = {
  n: 8, title: 'Store information in variables', minutes: 45,
  from: 'Variables and data types',
  intention: 'Store each fact as the right type, so the page can work with it.',
  can: [
    'Make a variable for each of the four types: string, integer, float and Boolean',
    'Turn a typed answer into a number with Number()',
    'Make a variable in a place where every line that needs it can use it'
  ],
  why: 'A campus guide is full of small facts: a room, a price, a number of seats, open or closed. When each fact has the right type, the page can add, compare and show it.',
  words: [
    ['string', 'text between quote marks, such as "B12"'],
    ['integer', 'a whole number, such as 6'],
    ['float', 'a number with a decimal point, such as 1.5'],
    ['Boolean', 'true or false, without quote marks'],
    ['Number()', 'turns text such as "3" into the number 3'],
    ['scope', 'the part of the code where a variable is known']
  ],
  start: [
    { q: 'What does the message say?',
      code: `<script>
let seats = "4" + "2";
alert(seats);
<\/script>`,
      options: [
        ['42', true, 'Yes. The quote marks make both of them text, and plus joins text.'],
        ['6', false, 'Plus adds numbers. These two have quote marks, so they are text, and plus joins them: 42.'],
        ['seats', false, 'seats has no quote marks in the alert line, so the message shows its value, not its name.']
      ] },
    { q: 'Which line stores a number?',
      options: [
        ['let level = "3";', false, 'The quote marks make this text. You can show it, but plus would join it and not add it.'],
        ['let level = 3;', true, 'Yes. No quote marks, so 3 is a number.'],
        ['let level = three;', false, 'The browser reads three as the name of another variable, and there is none.']
      ] }
  ],
  show: {
    code: `<h1>Study room</h1>
<p>Level 1, next to the stairs</p>

<script>
let room = "B12";
let seats = 6;
let hours = 1.5;
let isFree = true;
alert("Room " + room + " has " + seats + " seats");
<\/script>`,
    notes: [
      ['room = "B12"', 'A string is text. It always has quote marks around it.'],
      ['seats = 6', 'An integer is a whole number. It has no quote marks, so the page can add to it.'],
      ['hours = 1.5', 'A float is a number with a decimal point. JavaScript calls integers and floats by one name, number. Some other languages keep them apart.'],
      ['isFree = true', 'A Boolean is true or false, with no quote marks. It answers a yes or no question. The name is one word, because names cannot have spaces.']
    ]
  },
  tasks: [
    { id: 'must1', tab: 'Must do 1', marks: 30,
      title: 'Update the cafe board',
      goal: 'The message shows four facts about the cafe today. Change them for tomorrow. Each fact has its own type.',
      steps: [
        'Press Run and read the message. Match each part of it with one of the four variables.',
        'Tomorrow the special is Curry and the price is 8.25. Change those two values.',
        'There are 36 seats, and the cafe is not open, so isOpen is false. Change those two values.',
        'Look at the quote marks. Only the string has them. Then press Check my code.'
      ],
      code: `<h1>Corner Cafe</h1>
<p>Next to the library</p>

<script>
let special = "Soup";
let price = 6.5;
let seats = 40;
let isOpen = true;
alert(special + " " + price + ", seats " + seats + ", open " + isOpen);
<\/script>`,
      hints: [
        'Change only what comes after each equals sign and before the semicolon. The alert line stays as it is.',
        'Text keeps its quote marks:  "Curry"  Numbers and true or false have none:  8.25  false'
      ],
      checks: [
        { error: true, head: 'The browser stopped before the message.', text: 'Look at the four lines that start with let. Text needs a quote mark on each side.' },
        { alert: 0, has: 'Curry', head: 'The special is not Curry yet.', text: 'Change the value of special. Keep both quote marks, because it is a string.' },
        { alert: 0, has: 'Curry 8.25', head: 'The price is not 8.25 yet.', text: 'Change the value of price. It is a float, so it has a decimal point and no quote marks.' },
        { alert: 0, has: 'seats 36', head: 'The number of seats is not 36 yet.', text: 'Change the value of seats. It is an integer, so it has no quote marks.' },
        { alert: 0, has: 'open false', head: 'The board still says that the cafe is open.', text: 'Change the value of isOpen from true to false, in small letters.' },
        { nocode: '(price|seats|isOpen)\\s*=\\s*["\']', head: 'The message is right, but one value has quote marks it does not need.', text: 'Quote marks turn a number or a Boolean into text. The page could show it, but not add it or decide with it. Take them off.' }
      ],
      done: { head: 'The board is ready for tomorrow.', text: 'You used all four types: a string with quote marks, then a float, an integer and a Boolean without them.' },
      solution: `<h1>Corner Cafe</h1>
<p>Next to the library</p>

<script>
let special = "Curry";
let price = 8.25;
let seats = 36;
let isOpen = false;
alert(special + " " + price + ", seats " + seats + ", open " + isOpen);
<\/script>`,
      wrong: [
        { code: `<h1>Corner Cafe</h1>
<p>Next to the library</p>

<script>
let special = Curry;
let price = 8.25;
let seats = 36;
let isOpen = false;
alert(special + " " + price + ", seats " + seats + ", open " + isOpen);
<\/script>`, says: 'The browser stopped before the message.' },
        { code: `<h1>Corner Cafe</h1>
<p>Next to the library</p>

<script>
let special = "Curry";
let price = 8.25;
let seats = "36";
let isOpen = "false";
alert(special + " " + price + ", seats " + seats + ", open " + isOpen);
<\/script>`, says: 'The message is right, but one value has quote marks it does not need.' }
      ] },

    { id: 'must2', tab: 'Must do 2', marks: 30,
      title: 'Fix a sum that comes out wrong',
      goal: 'You and three friends need 4 seats. The sign says Seats: 31, because of one mistake. The button and its function are ready made. Lesson 9 explains them.',
      steps: [
        'Press Run, then press the yellow button. The sign says Seats: 31.',
        'Find the line that starts with let friends. It reads the box. What people type is always a string, even when it looks like a number.',
        'Number("3") gives the number 3. In the same way, put Number( ) around document.getElementById("friends").value',
        'Press Run and try the button with other numbers. Then press Check my code.'
      ],
      code: `<h1 id="sign">Book a study room</h1>
<label for="friends">Friends coming with you</label>
<input id="friends" value="3">
<button onclick="book()">Count the seats</button>

<script>
function book() {
  let friends = document.getElementById("friends").value;
  let seats = friends + 1;
  document.getElementById("sign").textContent = "Seats: " + seats;
}
<\/script>`,
      hints: [
        '"3" + 1 is 31, because plus joins as soon as one side is text. 3 + 1 is 4.',
        'The line gets this shape:  let friends = Number( the part that reads the box );'
      ],
      checks: [
        { error: true, head: 'Nothing runs yet.', text: 'Look at the line you changed. Count its round brackets: each opening one needs a closing one.' },
        { type: ['#friends', '3'], press: 0, sel: '#sign', is: 'Seats: 4', head: 'With 3 friends, the sign should say Seats: 4.', text: 'If it says 31, the 3 was still text when plus used it. Turn it into a number in the line that starts with let friends, before the plus sign does its work. If it says NaN, .value is outside the brackets of Number and belongs inside.' },
        { type: ['#friends', '7'], press: 0, sel: '#sign', is: 'Seats: 8', head: 'Right for 3 friends, but not for 7.', text: 'Seven friends and you need 8 seats. The sum has to use the number from the box, not a number written in the code.' }
      ],
      done: { head: 'Fixed. The sign adds the numbers now.', text: 'What people type is always a string. Number() turns it into a number, and then plus adds.' },
      solution: `<h1 id="sign">Book a study room</h1>
<label for="friends">Friends coming with you</label>
<input id="friends" value="3">
<button onclick="book()">Count the seats</button>

<script>
function book() {
  let friends = Number(document.getElementById("friends").value);
  let seats = friends + 1;
  document.getElementById("sign").textContent = "Seats: " + seats;
}
<\/script>`,
      wrong: [
        { code: `<h1 id="sign">Book a study room</h1>
<label for="friends">Friends coming with you</label>
<input id="friends" value="3">
<button onclick="book()">Count the seats</button>

<script>
function book() {
  let friends = document.getElementById("friends").value;
  let seats = Number(friends + 1);
  document.getElementById("sign").textContent = "Seats: " + seats;
}
<\/script>`, says: 'With 3 friends, the sign should say Seats: 4.' },
        { code: `<h1 id="sign">Book a study room</h1>
<label for="friends">Friends coming with you</label>
<input id="friends" value="3">
<button onclick="book()">Count the seats</button>

<script>
function book() {
  let friends = document.getElementById("friends").value;
  let seats = 3 + 1;
  document.getElementById("sign").textContent = "Seats: " + seats;
}
<\/script>`, says: 'Right for 3 friends, but not for 7.' }
      ] },

    { id: 'should', tab: 'Should do', marks: 40,
      title: 'Make one variable for two places',
      goal: 'The message and the button both need the room. A variable made inside a function is known only inside that function, so its place matters.',
      steps: [
        'Press Run. No message shows, because the browser does not know the name room.',
        'The script has two empty lines: one above the function, one between its curly brackets. Decide which one both the function and the alert can use.',
        'On that line, make a variable called room with the value "D7".',
        'Press Run, read the message and press the yellow button. Then press Check my code.'
      ],
      code: `<h1 id="sign">Study group</h1>
<button onclick="meet()">Where do we meet?</button>

<script>

function meet() {

  document.getElementById("sign").textContent = "Meet in " + room;
}

alert("Room for today: " + room);
<\/script>`,
      hints: [
        'The alert is outside the curly brackets. What is made between them stays between them.',
        'The line has this shape:  let name = "value";  It goes above the first line that needs it.'
      ],
      checks: [
        { error: true, head: 'The code stopped before the message.', text: 'The alert is outside the function, so it needs a variable that is made outside the function too.' },
        { alert: 0, has: 'D7', head: 'The message does not show D7.', text: 'Give room the value "D7", with quote marks around it.' },
        { press: 0, sel: '#sign', has: 'D7', head: 'The message is right, but the button does not show D7.', text: 'The function can use the variable above it. Keep the line that changes the sign as it was.' },
        { nocode: 'let\\s+room\\b.*let\\s+room\\b', head: 'It works, but room is made twice.', text: 'If the room changes, you would have to change two lines. Keep the one above the function and take the other one out.' },
        { code: 'let\\s+room\\b', head: 'It works, but the word let is missing.', text: 'Start the line with let. It says that this is where the variable is made.' }
      ],
      done: { head: 'One variable, used in two places.', text: 'A variable made outside the function is known everywhere below it. One made inside is known only inside. That is called scope.' },
      solution: `<h1 id="sign">Study group</h1>
<button onclick="meet()">Where do we meet?</button>

<script>
let room = "D7";
function meet() {

  document.getElementById("sign").textContent = "Meet in " + room;
}

alert("Room for today: " + room);
<\/script>`,
      wrong: [
        { code: `<h1 id="sign">Study group</h1>
<button onclick="meet()">Where do we meet?</button>

<script>

function meet() {
  let room = "D7";
  document.getElementById("sign").textContent = "Meet in " + room;
}

alert("Room for today: " + room);
<\/script>`, says: 'The code stopped before the message.' },
        { code: `<h1 id="sign">Study group</h1>
<button onclick="meet()">Where do we meet?</button>

<script>
let room = "D7";
function meet() {
  let room = "D7";
  document.getElementById("sign").textContent = "Meet in " + room;
}

alert("Room for today: " + room);
<\/script>`, says: 'It works, but room is made twice.' }
      ] },

    { id: 'could', tab: 'Could do', marks: 0,
      title: 'Add two prices',
      goal: 'People type the price of a drink and the price of a cake. The sign should show the total. For 4.5 and 3.25 it should say Total: 7.75.',
      steps: [
        'The function already reads both boxes. Remember what type each answer is.',
        'Make a variable called total that adds the two prices as numbers.',
        'Write a line that puts "Total: " and total on the sign. The last line inside the function in Must do 2 shows the shape.',
        'Try other prices before you press Check my code.'
      ],
      code: `<h1 id="sign">What does it cost?</h1>
<label for="drink">Drink</label>
<input id="drink" value="4.5">
<label for="cake">Cake</label>
<input id="cake" value="3.25">
<button onclick="add()">Add them up</button>

<script>
function add() {
  let drink = document.getElementById("drink").value;
  let cake = document.getElementById("cake").value;

}
<\/script>`,
      hints: [
        'Both prices are strings when they come out of the boxes. Both need Number().',
        'Two lines are missing:  let total = one number + another number;  and then a line that changes the sign.'
      ],
      checks: [
        { error: true, head: 'Nothing runs yet.', text: 'Look at the lines you wrote. Check the brackets and the quote marks.' },
        { press: 0, sel: '#sign', not: 'What does it cost?', head: 'The sign does not change yet.', text: 'Write a line that starts with document.getElementById("sign").textContent and puts the total there. If you have that line, check textContent: small t, capital C.' },
        { sel: '#sign', is: 'Total: 7.75', head: 'For 4.5 and 3.25, the sign should say Total: 7.75.', text: 'If it says 4.53.25, at least one price is still text, so plus joined them. Use Number() on both.' },
        { type: ['#drink', '2'], press: 0, sel: '#sign', is: 'Total: 5.25', head: 'It works for the first two prices only.', text: 'With a drink for 2, the total should be 5.25. Add what is in the boxes, not numbers written in the code.' },
        { type: ['#cake', '1.5'], press: 0, sel: '#sign', is: 'Total: 3.5', head: 'The total does not follow the price of the cake.', text: 'With a drink for 2 and a cake for 1.5, the total should be 3.5. Check that the sum uses both variables.' }
      ],
      done: { head: 'The page adds any two prices.', text: 'Input comes in as text, Number() makes it a number, and the sign shows the result. Most small tools on the web work in these three steps.' },
      solution: `<h1 id="sign">What does it cost?</h1>
<label for="drink">Drink</label>
<input id="drink" value="4.5">
<label for="cake">Cake</label>
<input id="cake" value="3.25">
<button onclick="add()">Add them up</button>

<script>
function add() {
  let drink = document.getElementById("drink").value;
  let cake = document.getElementById("cake").value;
  let total = Number(drink) + Number(cake);
  document.getElementById("sign").textContent = "Total: " + total;
}
<\/script>`,
      wrong: [
        { code: `<h1 id="sign">What does it cost?</h1>
<label for="drink">Drink</label>
<input id="drink" value="4.5">
<label for="cake">Cake</label>
<input id="cake" value="3.25">
<button onclick="add()">Add them up</button>

<script>
function add() {
  let drink = document.getElementById("drink").value;
  let cake = document.getElementById("cake").value;
  let total = Number(drink) + cake;
  document.getElementById("sign").textContent = "Total: " + total;
}
<\/script>`, says: 'For 4.5 and 3.25, the sign should say Total: 7.75.' }
      ] }
  ],
  stuck: [
    'If 3 and 1 make 31, one of them is still text. Use Number().',
    'Strings have quote marks. Numbers, true and false do not.',
    'If the browser does not know a name, check the spelling. Then check if the variable is made inside a function.'
  ],
  exit: {
    q: 'Someone types 12 into a box, and this line reads it. What type is pages?',
    code: `let pages = document.getElementById("pages").value;`,
    options: [
      ['An integer, because 12 is a whole number', false, 'It looks like one, but the box gives the text "12". Adding 1 would make 121.'],
      ['A string, because what people type is text', true, 'Yes. It stays text until Number() turns it into a number.'],
      ['A float, because it could have a decimal point', false, 'The decimal point does not decide it. Whatever is typed arrives as text first.'],
      ['A Boolean, because the box is filled in', false, 'A Boolean is only true or false. This is the text that was typed.']
    ]
  },
  design: {
    online: 'Students do the code lab alone. In a blended class, stop after Must do 2 and ask why 3 and 1 made 31 before anyone fixes it. The lab is a SCORM item that sends its mark to the gradebook.',
    watch: 'A typed number looks like a number, so students expect plus to add it. They meet the wrong answer first, then fix it. Scope is a choice between two empty lines, so the wrong choice shows its own result.'
  }
}
