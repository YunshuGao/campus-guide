/* Lesson 6: Add a menu and a form */
LESSON = {
  n: 6, title: 'Add a menu and a form', minutes: 45,
  from: 'HTML forms and navigation',
  intention: 'Add a menu that opens pages and a form that asks clear questions.',
  can: [
    'Build a menu with nav, links and a part that opens and closes',
    'Build a form with a label, an input, a select and a button',
    'Tie each label to its box, so that everyone knows what to write there'
  ],
  why: 'The guide now has several pages, so people need a way to move between them. A form lets a student ask for something, such as a study room, without writing an email.',
  words: [
    ['nav', 'the part of a page that holds its main links'],
    ['details and summary', 'a part that opens and closes: summary is the line you press, and details holds the rest'],
    ['form', 'a group of questions with a button to send the answers'],
    ['input', 'a box to type in'],
    ['select', 'a box that opens a list of choices; each choice is an option'],
    ['label', 'the words that name a box; for in the label has the same value as id in the box']
  ],
  start: [
    { q: 'What does the page show before anyone presses anything?',
      code: `<details>
  <summary>Places</summary>
  <a href="cafe.html">Cafe</a>
</details>`,
      options: [
        ['Places and Cafe', false, 'The Cafe link is there, but details keeps it closed until someone presses the summary.'],
        ['Nothing at all', false, 'The summary always shows, so that people have a line to press.'],
        ['Only the word Places', true, 'Yes. The summary always shows, and the rest waits until someone presses it.']] },
    { q: 'What ties this label to its box?',
      code: `<label for="name">Your name</label>
<input id="name">`,
      options: [
        ['The label comes straight before the box', false, 'That is not enough. Two parts can stand next to each other and still not belong together.'],
        ['for and id have the same value', true, 'Yes. for="name" points to id="name". Press the label, and the cursor goes to the box.'],
        ['The word name is in Your name', false, 'The words in a label are for people. The browser compares for with id.']] }
  ],
  show: {
    code: `<nav>
  <a href="index.html">Home</a>
  <details>
    <summary>Places</summary>
    <a href="library.html">Library</a>
    <a href="cafe.html">Cafe</a>
  </details>
</nav>

<h1>Ask a question</h1>
<form>
  <p>
    <label for="email">Your email</label>
    <input id="email">
  </p>
  <p>
    <label for="topic">Topic</label>
    <select id="topic">
      <option>Printing</option>
      <option>Lost property</option>
    </select>
  </p>
  <button>Send</button>
</form>`,
    notes: [
      ['<nav>', 'The main links of the guide go in nav. A screen reader can jump straight to it.'],
      ['<summary>Places</summary>', 'The line people press, with a mouse or with the Enter key. The rest of details stays closed until then.'],
      ['<label for="email">Your email</label>', 'for="email" points to the box with id="email". A screen reader reads these words aloud when someone reaches the box.'],
      ['<option>Printing</option>', 'One choice in the list. select holds all the choices, so nobody has to type or guess the words.']
    ]
  },
  tasks: [
    { id: 'must1', tab: 'Must do 1', marks: 30,
      title: 'Add two pages to the menu',
      goal: 'This menu already works. Two more pages are ready. Printing belongs in the main menu, and Lost property belongs inside Places.',
      steps: [
        'Count the links in the code. Press Run and count the links you can see. Press Places to find the others.',
        'Under the Bus times line, add a link to print.html with the word Printing.',
        'Inside Places, under the Cafe line, add a link to lost.html with the words Lost property.',
        'Press Run, then press your new links. The lab shows which page each one opens. Then press Check my code.'
      ],
      code: `<nav>
  <a href="index.html">Home</a>
  <a href="bus.html">Bus times</a>
  <details>
    <summary>Places</summary>
    <a href="library.html">Library</a>
    <a href="cafe.html">Cafe</a>
  </details>
</nav>

<h1>Campus guide</h1>
<p>Find your way around in your first week.</p>`,
      hints: [
        'Copy a line that works and paste it below. Then change two things: the address in href and the words.',
        'A link is inside Places when its line sits between <summary> and </details>.'
      ],
      checks: [
        { sel: 'a[href="print.html"]', min: 1, head: 'No link opens print.html yet.', text: 'Copy the Bus times line, put the copy under it, and change the address in href to print.html.' },
        { sel: 'nav > a[href="print.html"]', min: 1, head: 'The Printing link is not in the main menu.', text: 'It has to sit inside nav and above <details>, so that it always shows.' },
        { sel: 'nav > a[href="print.html"]', is: 'Printing', head: 'The new link has the wrong words.', text: 'href is the page a link opens. The words between the tags are what people read. Change them to Printing.' },
        { sel: 'a[href="lost.html"]', min: 1, head: 'No link opens lost.html yet.', text: 'Copy the Cafe line, put the copy under it, and change the address in href to lost.html.' },
        { sel: 'details a[href="lost.html"]', min: 1, head: 'Lost property is outside Places.', text: 'It shows all the time, because its line is not inside details. Move the line up, so it sits above </details>.' },
        { sel: 'details a[href="lost.html"]', is: 'Lost property', head: 'The new link inside Places has the wrong words.', text: 'The address is right. Change the words between the tags to Lost property.' }
      ],
      done: { head: 'Both pages are in the menu.', text: 'A link straight inside nav always shows. A link inside details waits until someone presses the summary.' },
      solution: `<nav>
  <a href="index.html">Home</a>
  <a href="bus.html">Bus times</a>
  <a href="print.html">Printing</a>
  <details>
    <summary>Places</summary>
    <a href="library.html">Library</a>
    <a href="cafe.html">Cafe</a>
    <a href="lost.html">Lost property</a>
  </details>
</nav>

<h1>Campus guide</h1>
<p>Find your way around in your first week.</p>`,
      wrong: [
        { code: `<nav>
  <a href="index.html">Home</a>
  <a href="bus.html">Bus times</a>
  <a href="print.html">Bus times</a>
  <details>
    <summary>Places</summary>
    <a href="library.html">Library</a>
    <a href="cafe.html">Cafe</a>
    <a href="lost.html">Lost property</a>
  </details>
</nav>

<h1>Campus guide</h1>
<p>Find your way around in your first week.</p>`, says: 'The new link has the wrong words.' },
        { code: `<nav>
  <a href="index.html">Home</a>
  <a href="bus.html">Bus times</a>
  <a href="print.html">Printing</a>
  <details>
    <summary>Places</summary>
    <a href="library.html">Library</a>
    <a href="cafe.html">Cafe</a>
  </details>
  <a href="lost.html">Lost property</a>
</nav>

<h1>Campus guide</h1>
<p>Find your way around in your first week.</p>`, says: 'Lost property is outside Places.' }
      ] },

    { id: 'must2', tab: 'Must do 2', marks: 30,
      title: 'Tie each label to its box',
      goal: 'This form looks finished, but its two labels are not tied to anything. Someone who uses a screen reader reaches a box and does not hear what it is for.',
      steps: [
        'Press Run. On the page, press the words What did you lose? The cursor should go into the box, and it does not.',
        'Look at for in the first label and id in the input. Compare them letter by letter and make them the same.',
        'Look at for in the second label. The select below it has a name but no id. Give it an id that is the same as for.',
        'Press Run and press both labels again. Then press Check my code.'
      ],
      code: `<h1>Report lost property</h1>
<form>
  <p>
    <label for="item">What did you lose?</label>
    <input id="Item">
  </p>
  <p>
    <label for="place">Where were you?</label>
    <select name="place">
      <option>Library</option>
      <option>Cafe</option>
    </select>
  </p>
  <button>Send</button>
</form>`,
      hints: [
        'Capital letters count. To the browser, item and Item are two different names.',
        'Each pair has this shape:  <label for="x">  and then  <input id="x">  or  <select id="x">'
      ],
      checks: [
        { code: 'for=["\']([^"\']+)["\'][^<]*</label>\\s*<input[^>]*\\bid=["\']\\1["\']', head: 'The first label is still not tied to its box.', text: 'Compare for in the label with id in the input, letter by letter. Capital letters count, so the two have to look exactly the same.' },
        { code: 'for=["\']([^"\']+)["\'][^<]*</label>\\s*<select[^>]*\\bid=["\']\\1["\']', head: 'The second label is still not tied to its list.', text: 'A label looks for an id. name has another job: it goes with the answer when a form is sent. Give the select an id with the same value as for.' },
        { sel: 'form option', min: 2, head: 'The list has lost its choices.', text: 'Keep Library and Cafe inside the select, each in its own option tag.' }
      ],
      done: { head: 'Both labels are tied to their boxes.', text: 'Now people can press the words to reach the box, and a screen reader says the question when someone gets there.' },
      solution: `<h1>Report lost property</h1>
<form>
  <p>
    <label for="item">What did you lose?</label>
    <input id="item">
  </p>
  <p>
    <label for="place">Where were you?</label>
    <select id="place" name="place">
      <option>Library</option>
      <option>Cafe</option>
    </select>
  </p>
  <button>Send</button>
</form>`,
      wrong: [
        { code: `<h1>Report lost property</h1>
<form>
  <p>
    <label for="Item">What did you lose?</label>
    <input id="item">
  </p>
  <p>
    <label for="place">Where were you?</label>
    <select id="place">
      <option>Library</option>
      <option>Cafe</option>
    </select>
  </p>
  <button>Send</button>
</form>`, says: 'The first label is still not tied to its box.' },
        { code: `<h1>Report lost property</h1>
<form>
  <p>
    <label for="item">What did you lose?</label>
    <input id="item">
  </p>
  <p>
    <label name="place">Where were you?</label>
    <select name="place">
      <option>Library</option>
      <option>Cafe</option>
    </select>
  </p>
  <button>Send</button>
</form>`, says: 'The second label is still not tied to its list.' }
      ] },

    { id: 'should', tab: 'Should do', marks: 40,
      title: 'Write the form that books a study room',
      goal: 'The form asks two questions, a name and a day, and it has a button. The lab does not send the answers anywhere.',
      steps: [
        'Inside form, write a label with the words Your name and an input with the id name. Tie them together.',
        'Under them, write a label with the word Day and a select with the id day. Give it three or more days to choose from. Tie them together too.',
        'Add a button with the word Book.',
        'Press Run and press each label to test it. Then press Check my code.'
      ],
      code: `<nav>
  <a href="index.html">Home</a>
  <a href="rooms.html">Rooms</a>
</nav>

<h1>Book a study room</h1>
<form>

</form>`,
      hints: [
        'Work on one pair at a time: first the label with for, then the box with the same value in id.',
        'A list of choices has this shape:  <select id="x">  then one  <option>word</option>  for each choice, then  </select>'
      ],
      checks: [
        { sel: 'form input', min: 1, head: 'There is no box to type in yet.', text: 'Write an input tag inside the form. It has no closing tag, because there are no words inside it.' },
        { sel: 'form input#name', min: 1, head: 'The input does not have the id name yet.', text: 'Add id="name" inside the input tag. The label needs it to find the box.' },
        { sel: 'label[for="name"], label:has(#name)', min: 1, head: 'No label is tied to the name box.', text: 'Words next to a box, or words inside it that disappear when you type, are not a label. Put Your name between label tags, with for="name" in the first one.' },
        { sel: 'form select#day', min: 1, head: 'There is no list with the id day yet.', text: 'Write a select with id="day" under the name box, and close it with </select>.' },
        { sel: 'select#day option', min: 3, head: 'The list needs three or more days.', text: 'Each day goes between its own option tags, inside the select. Words without option tags do not show.' },
        { sel: 'label[for="day"], label:has(#day)', min: 1, head: 'No label is tied to the list of days.', text: 'It needs the same pair as the name box: for in the label and id in the select, both with the value day.' },
        { sel: 'form button', has: 'book', head: 'There is no Book button in the form yet.', text: 'Put a button with the word Book under the list, above </form>.' }
      ],
      done: { head: 'Your form asks two clear questions.', text: 'Every box has a label tied to it. People who look, people who listen and people who use only a keyboard can all fill it in.' },
      solution: `<nav>
  <a href="index.html">Home</a>
  <a href="rooms.html">Rooms</a>
</nav>

<h1>Book a study room</h1>
<form>
  <p>
    <label for="name">Your name</label>
    <input id="name">
  </p>
  <p>
    <label for="day">Day</label>
    <select id="day">
      <option>Monday</option>
      <option>Wednesday</option>
      <option>Friday</option>
    </select>
  </p>
  <button>Book</button>
</form>`,
      wrong: [
        { code: `<nav>
  <a href="index.html">Home</a>
  <a href="rooms.html">Rooms</a>
</nav>

<h1>Book a study room</h1>
<form>
  <p>
    <input id="name" placeholder="Your name">
  </p>
  <p>
    <label for="day">Day</label>
    <select id="day">
      <option>Monday</option>
      <option>Wednesday</option>
      <option>Friday</option>
    </select>
  </p>
  <button>Book</button>
</form>`, says: 'No label is tied to the name box.' },
        { code: `<nav>
  <a href="index.html">Home</a>
  <a href="rooms.html">Rooms</a>
</nav>

<h1>Book a study room</h1>
<form>
  <p>
    <label for="name">Your name</label>
    <input id="name">
  </p>
  <p>
    <label for="day">Day</label>
    <select id="day">
      Monday
      Wednesday
      Friday
    </select>
  </p>
  <button>Book</button>
</form>`, says: 'The list needs three or more days.' }
      ] },

    { id: 'could', tab: 'Could do', marks: 0,
      title: 'Choose the right box for each answer',
      goal: 'A good form helps people give an answer that works. Improve this one, so that the browser checks the email and there is room for a longer answer.',
      steps: [
        'Add type="email" to the first input. Press Run and type sam in the box, then sam@example.com. Watch the border.',
        'The answer to What is wrong? needs more room. Change the second input to <textarea id="problem"></textarea>.',
        'Above the button, add an input with type="checkbox" and the id copy. Tie a label to it with the words Send me a copy.'
      ],
      code: `<style>
  input:invalid { border: 4px solid maroon; }
</style>

<h1>Report a broken printer</h1>
<form>
  <p>
    <label for="email">Your email</label>
    <input id="email">
  </p>
  <p>
    <label for="problem">What is wrong?</label>
    <input id="problem">
  </p>
  <button>Send</button>
</form>`,
      hints: [
        'input:invalid means an input with an answer that the browser does not accept. The type tells the browser what to accept.',
        'For a checkbox, the label usually comes after the box:  <input type="checkbox" id="x">  <label for="x">words</label>'
      ],
      checks: [
        { type: ['#email', 'sam'], sel: '#email:invalid', count: 1, head: 'The email box still accepts any words.', text: 'Add type="email" inside the first input tag. Then the browser looks for an @ in the answer.' },
        { sel: 'textarea#problem', count: 1, head: 'The second answer still has one line only.', text: 'Change the whole input tag to a textarea with the id problem. Unlike input, textarea has a closing tag.' },
        { sel: 'form input[type="checkbox"]', min: 1, head: 'There is no checkbox yet.', text: 'It is an input with type="checkbox". Put it above the button, inside the form.' },
        { sel: 'form:has(input[type="checkbox"]#copy):has(label[for="copy"]), label:has(input[type="checkbox"])', min: 1, head: 'No label is tied to the checkbox.', text: 'Give the checkbox the id copy and the label the same value in for. Then people can press the words as well as the small box.' }
      ],
      done: { head: 'The browser now helps with the answers.', text: 'The right kind of box stops many mistakes before a form is sent, and every box still has its own label.' },
      solution: `<style>
  input:invalid { border: 4px solid maroon; }
</style>

<h1>Report a broken printer</h1>
<form>
  <p>
    <label for="email">Your email</label>
    <input id="email" type="email">
  </p>
  <p>
    <label for="problem">What is wrong?</label>
    <textarea id="problem"></textarea>
  </p>
  <p>
    <input type="checkbox" id="copy">
    <label for="copy">Send me a copy</label>
  </p>
  <button>Send</button>
</form>`,
      wrong: [
        { code: `<style>
  input:invalid { border: 4px solid maroon; }
</style>

<h1>Report a broken printer</h1>
<form>
  <p>
    <label for="email">Your email</label>
    <input id="email" type="email">
  </p>
  <p>
    <label for="problem">What is wrong?</label>
    <textarea id="problem"></textarea>
  </p>
  <p>
    <input type="checkbox" id="copy"> Send me a copy
  </p>
  <button>Send</button>
</form>`, says: 'No label is tied to the checkbox.' }
      ] }
  ],
  stuck: [
    'If pressing a label does nothing, compare for with id letter by letter. Capital letters count.',
    'If a link shows all the time and should be hidden, check that its line sits above </details>.',
    'If a list of choices is empty, check that each choice has its own option tags.'
  ],
  exit: {
    q: 'A form has the words Your email above a box. A person who uses a screen reader reaches the box and does not hear those words. What is the best fix?',
    options: [
      ['Move the words closer to the box', false, 'Being close helps people who look at the page. The browser still does not know that the two belong together.'],
      ['Write the words inside the box with placeholder', false, 'Those words disappear as soon as someone types, so the question is gone when they need it. A placeholder is not a label.'],
      ['Make the words larger and darker', false, 'That helps people who look at the page. It does not tie the words to the box.'],
      ['Tie the words to the box with label, for and id', true, 'Yes. The words go in a label, and for has the same value as the id of the box. Now a screen reader says them, and pressing them moves the cursor there.']]
  },
  design: {
    online: 'Runs as one SCORM item in Blackboard. In a blended class, follow it with a short test in pairs: one student turns away from the screen, the other reads out only what is tied to each box, and together they fill in the form.',
    watch: 'Students put words next to a box and think that is a label. Must do 2 asks them to press the words and see that nothing happens, so the missing tie is something they can notice themselves.'
  }
}
