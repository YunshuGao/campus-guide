LESSON = {
  n: 13, title: 'Build a list with a loop', minutes: 45,
  from: 'for loops and dynamic pages',
  intention: 'Build a list on the page from an array, and style it with one CSS rule.',
  can: [
    'Store several values in one array',
    'Use a for loop to visit every item in an array',
    'Put list items on the page with innerHTML',
    'Style the items the loop makes with one CSS rule'
  ],
  why: 'A cafe menu changes every day. With an array, someone changes the words in one place and the page writes the whole list again. HTML, CSS and JavaScript work together here for the first time.',
  words: [
    ['array', 'several values in one variable, between square brackets'],
    ['item', 'one value in an array'],
    ['index', 'the number of an item. The first item is number 0'],
    ['length', 'how many items an array has'],
    ['innerHTML', 'what is inside a tag, read as HTML, so tags in the text become real tags']
  ],
  start: [
    { q: 'What does the message say?',
      code: `<script>
let rooms = ["B12", "C4", "D7"];
alert(rooms[1]);
<\/script>`,
      options: [
        ['B12', false, 'B12 is rooms[0]. An array starts counting at 0, not at 1.'],
        ['C4', true, 'Yes. The first item is number 0, so number 1 is the second item.'],
        ['B12, C4, D7', false, 'The square brackets after the name pick one item. Without them you would see all three.']
      ] },
    { q: 'An array has 4 items and i starts at 0. Which test visits every item once?',
      options: [
        ['i <= 4', false, 'That makes five turns: 0, 1, 2, 3 and 4. There is no item number 4.'],
        ['i < 3', false, 'That makes three turns: 0, 1 and 2. The last item is left out.'],
        ['i < 4', true, 'Yes. i is 0, 1, 2 and 3. Four turns, one for each item.']
      ] }
  ],
  show: {
    code: `<style>
li { color: navy; }
</style>
<h1>Cafe menu</h1>
<ul id="menu"></ul>

<script>
let food = ["Soup", "Rice bowl", "Sandwich"];
let list = "";
for (let i = 0; i < food.length; i = i + 1) {
  list = list + "<li>" + food[i] + "</li>";
}
document.getElementById("menu").innerHTML = list;
<\/script>`,
    notes: [
      ['["Soup", "Rice bowl", "Sandwich"]', 'An array holds several values in one variable. A comma goes between two items.'],
      ['i < food.length', 'food.length is 3, so i is 0, then 1, then 2. The first item is number 0, so the last one is number 2.'],
      ['"<li>" + food[i] + "</li>"', 'Each turn takes one item, food[i], and puts an opening and a closing li tag around it.'],
      ['.innerHTML = list', 'textContent would show the tags as words. innerHTML reads them, so the page gets real list items, and the rule for li gives them their colour.']
    ]
  },
  tasks: [
    { id: 'must1', tab: 'Must do 1', marks: 30,
      title: 'Make the list longer',
      goal: 'This page lists the study rooms that are free today. The list in the HTML is empty. The loop fills it from the array.',
      steps: [
        'Press Run. The page shows two rooms. Look for li tags in the HTML part: there are none, because the loop writes them.',
        'Rooms D7 and E1 are free too. Add "D7" and "E1" to the array, after "C4", with a comma between two items. Press Run again.',
        'In the rule for li, at the top, change gold to another light colour, such as white or pink.',
        'Press Check my code.'
      ],
      code: `<style>
li { background: gold; }
</style>
<h1>Free study rooms</h1>
<ul id="free"></ul>

<script>
let rooms = ["B12", "C4"];
let list = "";
for (let i = 0; i < rooms.length; i = i + 1) {
  list = list + "<li>" + rooms[i] + "</li>";
}
document.getElementById("free").innerHTML = list;
<\/script>`,
      hints: [
        'Only two lines change: the line that starts with let rooms, and the rule for li.',
        'An array with three items has this shape:  ["one", "two", "three"]'
      ],
      checks: [
        { error: true, head: 'The code stops before the list is ready.', text: 'Look at the array. Each item needs two quote marks, and a comma goes between two items.' },
        { sel: 'li', count: 4, head: 'The list should have 4 rooms.', text: 'They are B12, C4, D7 and E1. Each room is its own item, with its own pair of quote marks.' },
        { sel: 'li:nth-child(3)', is: 'D7', head: 'The third room should be D7.', text: 'The loop follows the order of the array. Put "D7" after "C4".' },
        { sel: 'li:nth-child(4)', is: 'E1', head: 'The fourth room should be E1.', text: 'Put "E1" at the end of the array, after "D7".' },
        { sel: 'li', css: 'background-color', not: 'rgba(0, 0, 0, 0)', head: 'The rooms are right, but their background is gone.', text: 'The browser cannot read the rule for li. Check the spelling of the colour, the colon and the semicolon.' },
        { sel: 'li', css: 'background-color', not: 'rgb(255, 215, 0)', head: 'The rooms are right. Their background is still gold.', text: 'In the rule for li, change the word gold to another light colour.' }
      ],
      done: { head: 'Four rooms, and the loop stayed the same.', text: 'You changed the data and the look. rooms.length went from 2 to 4 by itself, so the loop took two more turns.' },
      solution: `<style>
li { background: white; }
</style>
<h1>Free study rooms</h1>
<ul id="free"></ul>

<script>
let rooms = ["B12", "C4", "D7", "E1"];
let list = "";
for (let i = 0; i < rooms.length; i = i + 1) {
  list = list + "<li>" + rooms[i] + "</li>";
}
document.getElementById("free").innerHTML = list;
<\/script>`,
      wrong: [
        { code: `<style>
li { background: white; }
</style>
<h1>Free study rooms</h1>
<ul id="free"></ul>

<script>
let rooms = ["B12", "C4" "D7", "E1"];
let list = "";
for (let i = 0; i < rooms.length; i = i + 1) {
  list = list + "<li>" + rooms[i] + "</li>";
}
document.getElementById("free").innerHTML = list;
<\/script>`, says: 'The code stops before the list is ready.' },
        { code: `<style>
li { background: white; }
</style>
<h1>Free study rooms</h1>
<ul id="free"></ul>

<script>
let rooms = ["B12", "C4", "D7, E1"];
let list = "";
for (let i = 0; i < rooms.length; i = i + 1) {
  list = list + "<li>" + rooms[i] + "</li>";
}
document.getElementById("free").innerHTML = list;
<\/script>`, says: 'The list should have 4 rooms.' }
      ] },

    { id: 'must2', tab: 'Must do 2', marks: 30,
      title: 'Fix a list that starts late',
      goal: 'The bus stops at Main gate, Library and Sports hall. The page leaves out the first stop and ends with the word undefined. There are two small mistakes, both in the for line.',
      steps: [
        'Press Run. Compare the list with the array. Which stop is missing, and what is at the end?',
        'Items are counted from 0. Look at the start, the first part of the for line.',
        'The three items have the numbers 0, 1 and 2. Look at the test, the middle part. It should be false when i is 3.',
        'Fix both parts, then press Check my code.'
      ],
      code: `<style>
li { background: white; }
</style>
<h1>Bus stops</h1>
<ul id="stops"></ul>

<script>
let names = ["Main gate", "Library", "Sports hall"];
let list = "";
for (let i = 1; i <= names.length; i = i + 1) {
  list = list + "<li>" + names[i] + "</li>";
}
document.getElementById("stops").innerHTML = list;
<\/script>`,
      hints: [
        'In lesson 12 the counter went from 1 up to and including the last number. An array starts one lower and ends one lower.',
        'The word undefined means: there is no item with that number. The page asked for names[3].'
      ],
      checks: [
        { error: true, head: 'The code stops before the list is ready.', text: 'Look at the line that starts with for. It needs two semicolons between its three parts.' },
        { sel: 'li', has: 'Main gate', head: 'Main gate is still missing.', text: 'Main gate is item 0, so the counter has to start at 0.' },
        { sel: 'li:last-child', not: 'undefined', head: 'The list still ends with undefined.', text: 'The loop takes one turn too many. The last item is number 2, so the test has to be false when i is 3. Compare <= with <.' },
        { sel: 'li:last-child', is: 'Sports hall', head: 'The list should end with Sports hall.', text: 'The loop needs one turn for each of the three stops. Check the test in the for line.' }
      ],
      done: { head: 'Fixed. All three stops are on the list.', text: 'Start at 0 and use < with length. That visits every item once, however long the array is.' },
      solution: `<style>
li { background: white; }
</style>
<h1>Bus stops</h1>
<ul id="stops"></ul>

<script>
let names = ["Main gate", "Library", "Sports hall"];
let list = "";
for (let i = 0; i < names.length; i = i + 1) {
  list = list + "<li>" + names[i] + "</li>";
}
document.getElementById("stops").innerHTML = list;
<\/script>`,
      wrong: [
        { code: `<style>
li { background: white; }
</style>
<h1>Bus stops</h1>
<ul id="stops"></ul>

<script>
let names = ["Main gate", "Library", "Sports hall"];
let list = "";
for (let i = 0; i <= names.length; i = i + 1) {
  list = list + "<li>" + names[i] + "</li>";
}
document.getElementById("stops").innerHTML = list;
<\/script>`, says: 'The list still ends with undefined.' },
        { code: `<style>
li { background: white; }
</style>
<h1>Bus stops</h1>
<ul id="stops"></ul>

<script>
let names = ["Main gate", "Library", "Sports hall"];
let list = "";
for (let i = 1; i < names.length; i = i + 1) {
  list = list + "<li>" + names[i] + "</li>";
}
document.getElementById("stops").innerHTML = list;
<\/script>`, says: 'Main gate is still missing.' }
      ] },

    { id: 'should', tab: 'Should do', marks: 40,
      title: 'Write the loop and the rule yourself',
      goal: 'Four things are waiting at lost property. Show all four as a list, each on a white background. The array is ready. The loop and the CSS rule are missing.',
      steps: [
        'On the empty line in the script, write a for loop that visits every item in things.',
        'Inside the loop, add to list on every turn: an opening li tag, one item, a closing li tag.',
        'Between the style tags, write a rule that gives li a white background.',
        'Press Run and count the items. Then press Check my code.'
      ],
      code: `<style>

</style>
<h1>Lost property</h1>
<ul id="found"></ul>

<script>
let things = ["Umbrella", "Water bottle", "Blue scarf", "Keys"];
let list = "";

document.getElementById("found").innerHTML = list;
<\/script>`,
      hints: [
        'The loop has the same three parts as in Must do 2. Only the name of the array is different.',
        'The line in the loop has this shape:  list = list + opening tag + one item + closing tag;  The tags go in quote marks.'
      ],
      checks: [
        { error: true, head: 'The code stops before the list is ready.', text: 'Look at the lines you wrote. The for line needs two semicolons, and each tag needs quote marks around it.' },
        { sel: 'li', min: 1, head: 'There are no list items yet.', text: 'Each turn of the loop has to add an opening li tag, one item and a closing li tag to list. If you have that line, check the spelling of length in the for line.' },
        { sel: 'li', count: 4, head: 'The list should have 4 things.', text: 'If there is only one, each turn wipes out the last one. The line has to keep the list so far and add to it. If there are 5, the test lets in one turn too many.' },
        { sel: 'li:first-child', is: 'Umbrella', head: 'The first item should be Umbrella.', text: 'If one line shows all four things, the code uses the whole array. Add [i] to the name to take one item.' },
        { sel: 'li:last-child', is: 'Keys', head: 'The last item should be Keys.', text: 'Start the counter at 0 and stop before things.length.' },
        { code: '(for|while)\\s*\\(', head: 'The list is right, but there is no loop.', text: 'Write a for loop instead of four separate lines. Then the page still works when the array gets longer.' },
        { sel: 'li', css: 'background-color', is: 'rgb(255, 255, 255)', head: 'The list is right. The background is not white yet.', text: 'Write a rule between the style tags: the tag name li, then curly brackets with a property, a colon, a value and a semicolon.' }
      ],
      done: { head: 'HTML, CSS and JavaScript work together.', text: 'The array holds the data, the loop writes the HTML, and one rule styles every item it makes.' },
      solution: `<style>
li { background: white; }
</style>
<h1>Lost property</h1>
<ul id="found"></ul>

<script>
let things = ["Umbrella", "Water bottle", "Blue scarf", "Keys"];
let list = "";
for (let i = 0; i < things.length; i = i + 1) {
  list = list + "<li>" + things[i] + "</li>";
}
document.getElementById("found").innerHTML = list;
<\/script>`,
      wrong: [
        { code: `<style>
li { background: white; }
</style>
<h1>Lost property</h1>
<ul id="found"></ul>

<script>
let things = ["Umbrella", "Water bottle", "Blue scarf", "Keys"];
let list = "";
for (let i = 0; i < things.length; i = i + 1) {
  list = "<li>" + things[i] + "</li>";
}
document.getElementById("found").innerHTML = list;
<\/script>`, says: 'The list should have 4 things.' },
        { code: `<style>
li { background: white; }
</style>
<h1>Lost property</h1>
<ul id="found"></ul>

<script>
let things = ["Umbrella", "Water bottle", "Blue scarf", "Keys"];
let list = "";
for (let i = 0; i < things.length; i = i + 1) {
  list = list + "<li>" + things + "</li>";
}
document.getElementById("found").innerHTML = list;
<\/script>`, says: 'The first item should be Umbrella.' }
      ] },

    { id: 'could', tab: 'Could do', marks: 0,
      title: 'Mark the printers with no paper',
      goal: 'Two printers are out of paper. Make the list say so, for example Cafe: no paper. The others show their number of sheets, for example Library: 120.',
      steps: [
        'Look at the two arrays. They belong together: sheets[1] is the paper in the printer at places[1], the cafe.',
        'Inside the loop, use if and else. When sheets[i] is 0, add the place and the words no paper. Otherwise add the place and sheets[i].',
        'Put strong tags around the words no paper. Then write a CSS rule that gives strong a colour of its own.'
      ],
      code: `<style>

</style>
<h1>Printers</h1>
<ul id="printers"></ul>

<script>
let places = ["Library", "Cafe", "Lab 3", "Front desk"];
let sheets = [120, 0, 45, 0];
let list = "";
for (let i = 0; i < places.length; i = i + 1) {
  list = list + "<li>" + places[i] + "</li>";
}
document.getElementById("printers").innerHTML = list;
<\/script>`,
      hints: [
        'Ask about one item, not about the whole array:  if (sheets[i] === 0)',
        'An item can have more parts:  "<li>" + places[i] + ": " + something + "</li>"  Tags such as <strong> go inside the quote marks.'
      ],
      checks: [
        { error: true, head: 'The code stops before the list is ready.', text: 'Count the curly brackets: the loop, if and else each need their own pair. Then check the quote marks around the tags.' },
        { sel: 'li', count: 4, head: 'The list should still have 4 printers.', text: 'Each turn adds exactly one item, in the if block or in the else block.' },
        { sel: 'li:nth-child(2)', has: 'no paper', head: 'The list does not say that the cafe has no paper.', text: 'Ask if sheets[i] is 0, with three equals signs. Without [i] you ask about the whole array, and the answer is always false.' },
        { sel: 'li:nth-child(4)', has: 'no paper', head: 'The front desk has no paper either.', text: 'The question has to be inside the loop, so the page asks it for every printer.' },
        { sel: 'li:nth-child(1)', has: '120', head: 'The library has 120 sheets, but the list does not say so.', text: 'In the else block, add sheets[i] after the place.' },
        { sel: 'li strong', count: 2, head: 'The right printers are marked. They do not stand out yet.', text: 'Put <strong> and </strong> around the words no paper, inside the quote marks.' },
        { sel: 'li strong', css: 'color', not: 'rgb(16, 36, 62)', head: 'The words are strong, but they have no colour of their own yet.', text: 'Write a rule for strong between the style tags. Choose a dark colour that people can read.' }
      ],
      done: { head: 'The list now helps people decide where to go.', text: 'You used an array, a loop, a decision and a CSS rule on one page. The words say what is wrong, so nobody has to rely on the colour.' },
      solution: `<style>
strong { color: firebrick; }
</style>
<h1>Printers</h1>
<ul id="printers"></ul>

<script>
let places = ["Library", "Cafe", "Lab 3", "Front desk"];
let sheets = [120, 0, 45, 0];
let list = "";
for (let i = 0; i < places.length; i = i + 1) {
  if (sheets[i] === 0) {
    list = list + "<li>" + places[i] + ": <strong>no paper</strong></li>";
  } else {
    list = list + "<li>" + places[i] + ": " + sheets[i] + "</li>";
  }
}
document.getElementById("printers").innerHTML = list;
<\/script>`,
      wrong: [
        { code: `<style>
strong { color: firebrick; }
</style>
<h1>Printers</h1>
<ul id="printers"></ul>

<script>
let places = ["Library", "Cafe", "Lab 3", "Front desk"];
let sheets = [120, 0, 45, 0];
let list = "";
for (let i = 0; i < places.length; i = i + 1) {
  if (sheets === 0) {
    list = list + "<li>" + places[i] + ": <strong>no paper</strong></li>";
  } else {
    list = list + "<li>" + places[i] + ": " + sheets[i] + "</li>";
  }
}
document.getElementById("printers").innerHTML = list;
<\/script>`, says: 'The list does not say that the cafe has no paper.' },
        { code: `<style>
strong { color: firebrick; }
</style>
<h1>Printers</h1>
<ul id="printers"></ul>

<script>
let places = ["Library", "Cafe", "Lab 3", "Front desk"];
let sheets = [120, 0, 45, 0];
let list = "";
for (let i = 0; i < places.length; i = i + 1) {
  if (sheets[i] === 0) {
    list = list + "<li>" + places[i] + ": no paper</li>";
  } else {
    list = list + "<li>" + places[i] + ": " + sheets[i] + "</li>";
  }
}
document.getElementById("printers").innerHTML = list;
<\/script>`, says: 'The right printers are marked. They do not stand out yet.' }
      ] }
  ],
  stuck: [
    'If the first item is missing, the counter starts at 1. Start it at 0.',
    'If the list ends with undefined, the loop takes one turn too many. Use < with length.',
    'If only the last item shows, each turn wipes out the one before. The line has to keep the list so far and add to it.'
  ],
  exit: {
    q: 'things has 4 items, and Keys is the last one. The page shows only Keys. Why?',
    code: `let list = "";
for (let i = 0; i < things.length; i = i + 1) {
  list = "<li>" + things[i] + "</li>";
}
document.getElementById("found").innerHTML = list;`,
    options: [
      ['The loop runs only once', false, 'It runs four times. Each turn wipes out the one before, so only the last item is left.'],
      ['Each turn replaces the text and does not add to it', true, 'Yes. With list = list + at the start, every turn keeps the items so far.'],
      ['The test should be i <= things.length', false, 'That adds a turn for an item that is not there. The page would then show only undefined.'],
      ['The loop should start at 1', false, 'That would leave out the first item. The page would still show only the last one.']
    ]
  },
  design: {
    online: 'Students do the code lab alone. In a blended class, pairs first write the array for a list of their own on paper, then swap and follow the loop by hand. The lab is a SCORM item that sends its mark to the gradebook.',
    watch: 'Students bring the pattern from lesson 12, from 1 up to the last number. With an array it leaves out the first item and ends with undefined. Must do 2 shows that result before it explains the reason.'
  }
}
