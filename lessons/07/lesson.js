LESSON = {
  n: 7, title: 'Write your first JavaScript', minutes: 45,
  from: 'Meet JavaScript',
  intention: 'Make the page do something with one line of JavaScript.',
  can: [
    'Show a message with alert',
    'Name the parts of one line of JavaScript',
    'Store a value in a variable with let, then use it',
    'Find the quote mark, bracket or letter that stops a line'
  ],
  why: 'So far the campus guide shows words and pictures. With JavaScript it can also do something, such as greet a new student when the page opens.',
  words: [
    ['JavaScript', 'the language that makes a page do things. HTML holds the words and CSS holds the look'],
    ['command', 'a word that tells the browser to do something, such as alert'],
    ['alert', 'the command that shows a message box'],
    ['variable', 'a name that holds a value, so the page can remember it'],
    ['let', 'the word that makes a new variable'],
    ['value', 'what a variable holds, such as "B12"']
  ],
  start: [
    { q: 'What happens when this page opens?',
      code: `<h1>Campus guide</h1>
<script>
alert("Welcome to campus");
<\/script>`,
      options: [
        ['A message box says: Welcome to campus', true, 'Yes. alert shows the words between the quote marks in a message box.'],
        ['The word alert shows on the page', false, 'alert is a command. The browser does what it says and does not show the word.'],
        ['Nothing, until someone presses a button', false, 'This page has no button. Code between script tags like these runs as soon as the page opens.']
      ] },
    { q: 'What does this line do?',
      code: `let room = "B12";`,
      options: [
        ['It stores B12 under the name room', true, 'Yes. room is now a variable, and B12 is its value.'],
        ['It shows B12 on the page', false, 'Nothing shows yet. This line only stores the value. Another line has to show it.'],
        ['It asks if the room is B12', false, 'The equals sign asks nothing here. It puts the value on the right into the name on the left.']
      ] }
  ],
  show: {
    code: `<h1>Study room</h1>
<p>Your booking is ready.</p>

<script>
let room = "B12";
alert("Go to room " + room);
<\/script>`,
    notes: [
      ['<script>', 'JavaScript goes between the script tags. It runs when the page opens, one line after another.'],
      ['let room = "B12";', 'let makes a variable. room is its name and "B12" is its value. The equals sign puts the value in. The semicolon ends the line.'],
      ['alert(', 'alert is a command. It shows a message box. The round brackets hold the message.'],
      ['"Go to room " + room', 'Quote marks mean these exact words. room has no quote marks, so the page uses its value. The plus sign joins the two parts: Go to room B12.']
    ]
  },
  tasks: [
    { id: 'must1', tab: 'Must do 1', marks: 30,
      title: 'Change the message',
      goal: 'This page greets people with a message box when it opens. Run it, then make the message more useful to a new student.',
      steps: [
        'Press Run. A message box opens at the top of the page. Press the message to close it.',
        'In the code, find the line that starts with alert. The message is between the two quote marks.',
        'Change the message to: Start at the library. Keep both quote marks. Then press Check my code.'
      ],
      code: `<h1>Campus guide</h1>
<p>Find rooms, printers and food.</p>

<script>
alert("Welcome to campus");
<\/script>`,
      hints: [
        'Look for Welcome to campus. Those are the only words to change.',
        'The line keeps this shape:  alert("your words");'
      ],
      checks: [
        { error: true, head: 'The browser stopped before the message.', text: 'The alert line needs a quote mark and a round bracket on each side of the words.' },
        { alert: 0, has: 'library', head: 'The message does not mention the library yet.', text: 'Change the words between the quote marks to Start at the library, then check again.' },
        { alert: 0, is: 'Start at the library', head: 'The message is close.', text: 'It should say Start at the library. Compare that with your line, word by word.' }
      ],
      done: { head: 'The page now says: Start at the library.', text: 'You changed one part of the line. alert is the command, the brackets hold the message, the quote marks show where the words start and stop, and the semicolon ends the line.' },
      solution: `<h1>Campus guide</h1>
<p>Find rooms, printers and food.</p>

<script>
alert("Start at the library");
<\/script>`,
      wrong: [
        { code: `<h1>Campus guide</h1>
<p>Find rooms, printers and food.</p>

<script>
alert(Start at the library);
<\/script>`, says: 'The browser stopped before the message.' },
        { code: `<h1>Campus guide</h1>
<p>Find rooms, printers and food.</p>

<script>
alert("Welcome to the library");
<\/script>`, says: 'The message is close.' }
      ] },

    { id: 'must2', tab: 'Must do 2', marks: 30,
      title: 'Fix a message that does not show',
      goal: 'This page should say: The cafe opens at 8 am. No message shows, because of two small mistakes.',
      steps: [
        'Press Run. The page opens, but there is no message.',
        'Read the line that starts with let. Every opening quote mark needs a closing one.',
        'Read the next line. Compare its first word with alert, letter by letter.',
        'Fix both mistakes, then press Check my code.'
      ],
      code: `<h1>Cafe</h1>
<p>Coffee, tea and hot food.</p>

<script>
let opens = "8 am;
Alert("The cafe opens at " + opens);
<\/script>`,
      hints: [
        'In the let line, the closing quote mark goes after 8 am and before the semicolon.',
        'Capital letters count in JavaScript. The command is written in small letters only.'
      ],
      checks: [
        { error: true, head: 'The browser stopped before the message.', text: 'At least one mistake is left.' },
        { alert: 0, is: 'The cafe opens at 8 am', head: 'A message shows, but the words have changed.', text: 'It should say The cafe opens at 8 am. Keep opens outside the quote marks, with a plus sign in front of it.' }
      ],
      done: { head: 'Fixed. The page says: The cafe opens at 8 am.', text: 'One missing quote mark or one wrong capital letter stops the code. When no message shows, check those first.' },
      solution: `<h1>Cafe</h1>
<p>Coffee, tea and hot food.</p>

<script>
let opens = "8 am";
alert("The cafe opens at " + opens);
<\/script>`,
      wrong: [
        { code: `<h1>Cafe</h1>
<p>Coffee, tea and hot food.</p>

<script>
let opens = "8 am";
Alert("The cafe opens at " + opens);
<\/script>`, says: 'The browser stopped before the message.' },
        { code: `<h1>Cafe</h1>
<p>Coffee, tea and hot food.</p>

<script>
let opens = "8 am";
alert("The cafe opens at opens");
<\/script>`, says: 'A message shows, but the words have changed.' }
      ] },

    { id: 'should', tab: 'Should do', marks: 40,
      title: 'Store a room, then use it',
      goal: 'When this page opens, the message should say: Go to room C4. Store the room in a variable first. If the room changes one day, you change one word.',
      steps: [
        'Between the script tags, make a variable called room. Its value is "C4".',
        'On the next line, write an alert that joins "Go to room " and room with a plus sign.',
        'Press Run and read the message. Then press Check my code.'
      ],
      code: `<h1>Lost property</h1>
<p>Did you leave something behind?</p>

<script>

<\/script>`,
      hints: [
        'The first line has this shape:  let name = "value";',
        'The second line has this shape:  alert("words " + name);  Leave a space before the closing quote mark.'
      ],
      checks: [
        { error: true, head: 'The browser stopped before the message.', text: 'Read your two lines from left to right.' },
        { alert: 0, head: 'No message shows yet.', text: 'Write a line that starts with alert, under the line that starts with let.' },
        { alert: 0, has: 'C4', head: 'The message does not show C4.', text: 'If it says room at the end, take the quote marks off the name room. A name in quote marks is only a word.' },
        { alert: 0, is: 'Go to room C4', head: 'The words are nearly right.', text: 'The message should say Go to room C4. If two words are stuck together, add a space before the closing quote mark.' },
        { code: 'let\\s+room\\s*=\\s*["\']\\s*C4', head: 'The message is right. The variable is missing.', text: 'Store "C4" in a variable called room first, then use room in the alert line.' },
        { code: 'alert\\s*\\(.*\\+\\s*room\\b', head: 'The variable is there, but the message does not use it.', text: 'Take C4 out of the alert line. Put a plus sign and the name room in its place.' }
      ],
      done: { head: 'The message says: Go to room C4.', text: 'You wrote two lines of JavaScript. One stores a value and the next one uses it.' },
      solution: `<h1>Lost property</h1>
<p>Did you leave something behind?</p>

<script>
let room = "C4";
alert("Go to room " + room);
<\/script>`,
      wrong: [
        { code: `<h1>Lost property</h1>
<p>Did you leave something behind?</p>

<script>
let room = "C4";
alert("Go to room " + "room");
<\/script>`, says: 'The message does not show C4.' },
        { code: `<h1>Lost property</h1>
<p>Did you leave something behind?</p>

<script>
let room = "C4";
alert("Go to room" + room);
<\/script>`, says: 'The words are nearly right.' }
      ] },

    { id: 'could', tab: 'Could do', marks: 0,
      title: 'Use two variables in one message',
      goal: 'Write a message with two variables in it, for example: Bus 28 leaves from Gate 2. Choose your own bus and your own gate.',
      steps: [
        'Keep the variable called bus. Under it, make a second variable called gate.',
        'Write one alert that joins both variables into a full sentence. You will need more than one plus sign.',
        'Change the value of bus, then press Run. Only one word changed in the code, and the whole message is still right.'
      ],
      code: `<h1>Bus stop</h1>
<p>A bus leaves every ten minutes.</p>

<script>
let bus = "28";

<\/script>`,
      hints: [
        'Write the sentence on paper first. Draw a line under the two parts that can change. Those are the variables.',
        'Words in quote marks and names without them take turns:  "words " + name + " words " + name'
      ],
      checks: [
        { error: true, head: 'The browser stopped before the message.', text: 'Look at each place where words and names meet. There must be a plus sign between them.' },
        { code: 'let\\s+gate\\s*=', head: 'There is no variable called gate yet.', text: 'Write a second line that starts with let, and use the name gate.' },
        { alert: 0, head: 'No message shows yet.', text: 'Write a line that starts with alert, under the two variables.' },
        { code: 'alert\\s*\\((.*\\+)?\\s*bus\\s*[+)]', head: 'The message does not use the variable bus.', text: 'Put the name bus in the alert line, outside the quote marks, with plus signs around it.' },
        { code: 'alert\\s*\\((.*\\+)?\\s*gate\\s*[+)]', head: 'The message does not use the variable gate.', text: 'Put the name gate in the alert line, outside the quote marks, with a plus sign in front of it.' }
      ],
      done: { head: 'One message, two variables.', text: 'The sentence stays the same and the values can change. Lists, prices and bus times on real pages work this way.' },
      solution: `<h1>Bus stop</h1>
<p>A bus leaves every ten minutes.</p>

<script>
let bus = "28";
let gate = "Gate 2";
alert("Bus " + bus + " leaves from " + gate);
<\/script>`,
      wrong: [
        { code: `<h1>Bus stop</h1>
<p>A bus leaves every ten minutes.</p>

<script>
let bus = "28";
let gate = "Gate 2";
alert("Bus bus leaves from " + gate);
<\/script>`, says: 'The message does not use the variable bus.' }
      ] }
  ],
  stuck: [
    'If no message shows, look for a missing quote mark or round bracket.',
    'alert and let are written in small letters.',
    'If the message shows the name of the variable, take the quote marks off the name.'
  ],
  exit: {
    q: 'The page should say: Go to level 3. Which code does that?',
    options: [
      ['let level = 3; alert("Go to level " + level);', true, 'Yes. The words are in quote marks, the name is not, and the plus sign joins them.'],
      ['let level = 3; alert("Go to level level");', false, 'This says: Go to level level. A name inside quote marks is only a word, so its value is not used.'],
      ['alert(Go to level 3);', false, 'Words need quote marks. Without them the browser cannot read the line, and no message shows.'],
      ['Alert("Go to level 3");', false, 'The words are right, but the browser does not know Alert with a capital A. The command is alert.']
    ]
  },
  design: {
    online: 'Students work through the code lab alone and get feedback on every check. In a blended class, read the example aloud together first and name each part of the line. The lab is a SCORM item, so the mark goes to the gradebook.',
    watch: 'Beginners mix up the name of a variable and the words on the screen, so they put the name in quote marks. The checks look for that mistake and say what to take off.'
  }
}
