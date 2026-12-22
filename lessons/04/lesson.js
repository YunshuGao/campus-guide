/* Lesson 4: Bring structure and style together */
LESSON = {
  n: 4, title: 'Bring structure and style together', minutes: 45,
  from: 'HTML and CSS consolidation',
  intention: 'Build one whole page with both HTML and CSS.',
  can: [
    'Say which job belongs to HTML and which belongs to CSS',
    'Build a page with a heading, a list, a link and a style block',
    'Decide whether a mistake is in the tags or in the rules'
  ],
  why: 'In lesson 1 the printing page had two headings and two paragraphs. Now it gets a list, a link and a look of its own. When something goes wrong on a page this size, it helps to know where to look first.',
  words: [
    ['structure', 'what each part of the page is: a heading, a list, a link. HTML says this.'],
    ['style', 'how each part looks: its colour, font or border. CSS says this.'],
    ['match', 'when the name in a rule is the same as a tag on the page; without a match, the rule does nothing']
  ],
  start: [
    { q: 'Which words will be maroon?',
      code: `<style>
  li { color: maroon; }
</style>
<p>Printers are on</p>
<ul>
  <li>Level 1</li>
  <li>Level 3</li>
</ul>`,
      options: [
        ['All the words on the page', false, 'The rule names li, so it does not reach the paragraph.'],
        ['Level 1 and Level 3', true, 'Yes. The rule finds every li on the page, and nothing else.'],
        ['No words, because ul has no rule', false, 'The rule names li, so it reaches the items directly. ul does not need a rule of its own.']] },
    { q: 'A heading has the right words, but it is black and should be navy. Where do you look first?',
      options: [
        ['In the style block', true, 'Yes. How a part looks is the job of CSS, so look for the rule that names the heading.'],
        ['In the line with the heading', false, 'The words are right, so that line is doing its job. The colour comes from a rule.'],
        ['Nowhere. Start the page again', false, 'There is no need. The words are right, so only one rule needs a look.']] }
  ],
  show: {
    code: `<style>
  body { background-color: white; font-family: Verdana, sans-serif; }
  h1 { color: darkgreen; }
  h2 { border-bottom: 2px solid darkgreen; }
</style>

<h1>Printing</h1>
<p>One page costs 10 cents.</p>

<h2>Where to print</h2>
<ul>
  <li>Library, Level 1</li>
  <li>Building C, Level 3</li>
</ul>
<p>You can <a href="https://example.com/print">add money here</a>.</p>`,
    notes: [
      ['<style>', 'CSS comes first. It says how the parts look, and none of it shows as words on the page.'],
      ['h2 { border-bottom: 2px solid darkgreen; }', 'The name in the rule matches a tag below. border-bottom draws only the bottom line of a border.'],
      ['<h1>Printing</h1>', 'HTML starts here. It says what each part is and in which order the reader meets it.'],
      ['<li>Library, Level 1</li>', 'A part inside another part. The li opens and closes inside the ul, so it belongs to that list.']
    ]
  },
  tasks: [
    { id: 'must1', tab: 'Must do 1', marks: 30,
      title: 'Change one thing in the HTML and one in the CSS',
      goal: 'This printing page already works. Make one change in each half, and see what each half controls.',
      steps: [
        'Read the three rules. Which words will be navy? Press Run and check.',
        'In the HTML, under the Building C line, add an li line for Building D, Level 2.',
        'In the style block, change navy to darkgreen in the li rule only.',
        'Press Run and look at your new line. Then press Check my code.'
      ],
      code: `<style>
  body { background-color: white; }
  h1 { color: navy; }
  li { color: navy; }
</style>

<h1>Printing</h1>
<p>You can print at these places:</p>
<ul>
  <li>Library, Level 1</li>
  <li>Building C, Level 3</li>
</ul>`,
      hints: [
        'The HTML starts after </style>. The new li line goes above </ul>.',
        'A rule changes the tag that it names. For the list, that is the rule that starts with li.'
      ],
      checks: [
        { sel: 'li', has: 'Building D', head: 'Building D is not on the page yet.', text: 'Copy the line with Building C, put the copy under it, and change the words.' },
        { sel: 'li', min: 3, head: 'The page should have three places.', text: 'Keep the library and Building C, and give Building D its own li line.' },
        { sel: 'ul > li', min: 3, head: 'Building D is outside the list.', text: '</ul> ends the list, and the new line comes after it. Move the line up, so it sits above </ul>.' },
        { sel: 'li', css: 'color', is: 'rgb(0, 100, 0)', head: 'The list is not dark green yet.', text: 'Find the rule that starts with li and change navy to darkgreen, written as one word.' },
        { sel: 'h1', css: 'color', is: 'rgb(0, 0, 128)', head: 'The main heading changed colour too.', text: 'Only the li rule should change. Put navy back in the h1 rule.' }
      ],
      done: { head: 'Three places, one rule.', text: 'HTML made your new line an li. The li rule then found it, so it got the colour without a rule of its own.' },
      solution: `<style>
  body { background-color: white; }
  h1 { color: navy; }
  li { color: darkgreen; }
</style>

<h1>Printing</h1>
<p>You can print at these places:</p>
<ul>
  <li>Library, Level 1</li>
  <li>Building C, Level 3</li>
  <li>Building D, Level 2</li>
</ul>`,
      wrong: [
        { code: `<style>
  body { background-color: white; }
  h1 { color: navy; }
  li { color: darkgreen; }
</style>

<h1>Printing</h1>
<p>You can print at these places:</p>
<ul>
  <li>Library, Level 1</li>
  <li>Building C, Level 3</li>
</ul>
<li>Building D, Level 2</li>`, says: 'Building D is outside the list.' },
        { code: `<style>
  body { background-color: white; }
  h1 { color: darkgreen; }
  li { color: navy; }
</style>

<h1>Printing</h1>
<p>You can print at these places:</p>
<ul>
  <li>Library, Level 1</li>
  <li>Building C, Level 3</li>
  <li>Building D, Level 2</li>
</ul>`, says: 'The list is not dark green yet.' }
      ] },

    { id: 'must2', tab: 'Must do 2', marks: 30,
      title: 'Is it in the tags or in the rules?',
      goal: 'The three steps should be one list with numbers and a border around it. One mistake is in the HTML, and one is in the CSS.',
      steps: [
        'Press Run. Step 3 has a dot and no number, and there is no border.',
        'A number or a dot shows what a part is, so look in the HTML. Which line ends the list?',
        'A border is how a part looks, so look in the style block. Which tag does the last rule name? Is that tag on the page?',
        'Fix both. Then press Check my code.'
      ],
      code: `<style>
  h1 { color: darkgreen; }
  ul { border: 3px solid darkgreen; }
</style>

<h1>How to print</h1>
<ol>
  <li>Log in at any computer.</li>
  <li>Send your file to Campus Print.</li>
</ol>
<li>Tap your card on the printer.</li>`,
      hints: [
        'Every step has to come before </ol>, because </ol> ends the list.',
        'A rule reaches only the tag it names. Compare the name in the rule with the tags on the page.'
      ],
      checks: [
        { sel: 'ol', min: 1, head: 'The steps have lost their numbers.', text: 'You may see the border now, but ul makes dots, and these steps have an order. Put ol back in the HTML and change the name in the rule.' },
        { sel: 'ol > li', count: 3, head: 'Step 3 is still outside the list.', text: '</ol> ends the list, and step 3 comes after it. Move </ol> down to the last line.' },
        { sel: 'ol', count: 1, head: 'The page has two lists now.', text: 'A second <ol> counts from 1 again. Keep one <ol> and one </ol>, with all three steps between them.' },
        { code: '</ol>', head: 'The list never ends.', text: 'Put </ol> back, below the last step, so that anything you add later stays outside the list.' },
        { sel: 'ol', css: 'border-top-style', is: 'solid', head: 'There is still no border around the list.', text: 'The last rule is for ul, and this page has no ul. The name in the rule has to match the tag of the list.' }
      ],
      done: { head: 'Two mistakes fixed, each in its own place.', text: 'If a part is the wrong kind of thing, look at the tags. If it looks wrong, look at the rules and compare the names.' },
      solution: `<style>
  h1 { color: darkgreen; }
  ol { border: 3px solid darkgreen; }
</style>

<h1>How to print</h1>
<ol>
  <li>Log in at any computer.</li>
  <li>Send your file to Campus Print.</li>
  <li>Tap your card on the printer.</li>
</ol>`,
      wrong: [
        { code: `<style>
  h1 { color: darkgreen; }
  ul { border: 3px solid darkgreen; }
</style>

<h1>How to print</h1>
<ul>
  <li>Log in at any computer.</li>
  <li>Send your file to Campus Print.</li>
  <li>Tap your card on the printer.</li>
</ul>`, says: 'The steps have lost their numbers.' },
        { code: `<style>
  h1 { color: darkgreen; }
  ol { border: 3px solid darkgreen; }
</style>

<h1>How to print</h1>
<ol>
  <li>Log in at any computer.</li>
  <li>Send your file to Campus Print.</li>
</ol>
<ol>
  <li>Tap your card on the printer.</li>
</ol>`, says: 'The page has two lists now.' }
      ] },

    { id: 'should', tab: 'Should do', marks: 40,
      title: 'Build the help page for printing',
      goal: 'Students need a page for the day the printer does not work. Write its parts in the HTML first, then give them a look in the CSS.',
      steps: [
        'Under the h1, write an h2 with the words Check first. Under it, write a list with dots and two or more things to check, such as the paper.',
        'Under the list, write a paragraph with a link to https://example.com/help in it.',
        'In the style block, write a rule that gives h1 a colour and a rule that gives ul a solid border.',
        'Press Run after each part. Then press Check my code.'
      ],
      code: `<style>
  body { background-color: white; }

</style>

<h1>Printer not working?</h1>`,
      hints: [
        'The order in the HTML is: h2, then ul with its li lines, then p with the link inside it.',
        'The shapes of the two rules are  h1 { color: name; }  and  ul { border: width solid colour; }'
      ],
      checks: [
        { sel: 'h2', has: 'check first', head: 'There is no h2 with the words Check first yet.', text: 'It goes under the main heading, as a pair of h2 tags with the words between them.' },
        { sel: 'ul > li', min: 2, head: 'The list needs two or more items.', text: 'Start with <ul>, write one li line for each thing to check, and end with </ul>.' },
        { sel: 'a', attr: 'href', match: '^https://example\\.com/help/?$', head: 'No link opens the help page yet.', text: 'The address goes in href, with a quote mark on each side and https:// at the start.' },
        { sel: 'p a', min: 1, head: 'The link is not inside a paragraph.', text: 'Put <p> before the link and </p> after it. A few words around the link help, too.' },
        { sel: 'a', match: '[A-Za-z]{3}', head: 'The link has no words to press.', text: 'Write words between the first tag and </a> that say what the link opens.' },
        { sel: 'h1', css: 'color', not: 'rgb(16, 36, 62)', head: 'The main heading has no colour of its own yet.', text: 'Write a rule for h1 inside the style block, with color and a value. A rule below </style> shows as text on the page.' },
        { sel: 'ul', css: 'border-top-style', is: 'solid', head: 'The list has no border around it yet.', text: 'Write a rule for ul, which is the whole list. The border needs a width, the word solid and a colour. A rule for li would draw a box around each item.' }
      ],
      done: { head: 'A whole page, built by you.', text: 'First you decided what each part is, then how it looks. Every page of the guide can be made in that order.' },
      solution: `<style>
  body { background-color: white; }
  h1 { color: maroon; }
  ul { border: 2px solid maroon; }
</style>

<h1>Printer not working?</h1>
<h2>Check first</h2>
<ul>
  <li>Is there paper in the tray?</li>
  <li>Is there money on your card?</li>
</ul>
<p>Still stuck? <a href="https://example.com/help">Ask for help</a></p>`,
      wrong: [
        { code: `<style>
  body { background-color: white; }

</style>
h1 { color: maroon; }
ul { border: 2px solid maroon; }

<h1>Printer not working?</h1>
<h2>Check first</h2>
<ul>
  <li>Is there paper in the tray?</li>
  <li>Is there money on your card?</li>
</ul>
<p>Still stuck? <a href="https://example.com/help">Ask for help</a></p>`, says: 'The main heading has no colour of its own yet.' },
        { code: `<style>
  body { background-color: white; }
  h1 { color: maroon; }
  li { border: 2px solid maroon; }
</style>

<h1>Printer not working?</h1>
<h2>Check first</h2>
<ul>
  <li>Is there paper in the tray?</li>
  <li>Is there money on your card?</li>
</ul>
<p>Still stuck? <a href="https://example.com/help">Ask for help</a></p>`, says: 'The list has no border around it yet.' }
      ] },

    { id: 'could', tab: 'Could do', marks: 0,
      title: 'One colour, one place to change it',
      goal: 'The guide will have many pages, and its colour may change one day. Here the same colour is written three times. Write it once.',
      steps: [
        'Take out the three rules and write one rule for all three tags. Put commas between their names: h1, h2, a',
        'Choose a new dark colour in that rule. Press Run and check that all three parts change.',
        'Add one more rule that helps the reader. You decide what the page needs.'
      ],
      code: `<style>
  h1 { color: darkgreen; }
  h2 { color: darkgreen; }
  a { color: darkgreen; }
</style>

<h1>Printing</h1>
<h2>Paper sizes</h2>
<p>Every printer has A4 and A3.</p>
<h2>Refunds</h2>
<p>Ask at the <a href="https://example.com/desk">help desk</a>.</p>`,
      hints: [
        'One rule can name several tags. After the names comes one pair of curly brackets, as in every rule.',
        'If two rules give the same tag a colour, the later rule wins. An old rule below your new one hides it.'
      ],
      checks: [
        { code: '\\b(h1|h2|a)\\s*,\\s*(h1|h2|a)\\s*,\\s*(h1|h2|a)\\s*\\{', head: 'There is no shared rule yet.', text: 'Write the three names with commas between them, then one pair of curly brackets. Without the commas, the browser looks for an a inside an h2 inside an h1.' },
        { sel: 'h1', css: 'color', not: 'rgb(0, 100, 0)', head: 'The main heading is still dark green.', text: 'Change the colour in the shared rule. If nothing moves, an old rule for h1 is still below it, and the later rule wins.' },
        { sel: 'h2', css: 'color', not: 'rgb(0, 100, 0)', head: 'The smaller headings are still dark green.', text: 'An old rule for h2 is still below the shared rule, and the later rule wins. Take the old one out.' },
        { sel: 'a', css: 'color', not: 'rgb(0, 100, 0)', head: 'The link is still dark green.', text: 'An old rule for a is still below the shared rule, and the later rule wins. Take the old one out.' }
      ],
      done: { head: 'One change, three parts.', text: 'When a colour is written in one rule, one word changes the look of the whole page.' },
      solution: `<style>
  h1, h2, a { color: purple; }
  body { background-color: white; }
</style>

<h1>Printing</h1>
<h2>Paper sizes</h2>
<p>Every printer has A4 and A3.</p>
<h2>Refunds</h2>
<p>Ask at the <a href="https://example.com/desk">help desk</a>.</p>`,
      wrong: [
        { code: `<style>
  h1 h2 a { color: purple; }
</style>

<h1>Printing</h1>
<h2>Paper sizes</h2>
<p>Every printer has A4 and A3.</p>
<h2>Refunds</h2>
<p>Ask at the <a href="https://example.com/desk">help desk</a>.</p>`, says: 'There is no shared rule yet.' },
        { code: `<style>
  h1, h2, a { color: purple; }
  h1 { color: darkgreen; }
  h2 { color: darkgreen; }
  a { color: darkgreen; }
</style>

<h1>Printing</h1>
<h2>Paper sizes</h2>
<p>Every printer has A4 and A3.</p>
<h2>Refunds</h2>
<p>Ask at the <a href="https://example.com/desk">help desk</a>.</p>`, says: 'The main heading is still dark green.' }
      ] }
  ],
  stuck: [
    'Is a part the wrong kind of thing, such as a dot where a number should be? Look at the tags.',
    'Does a part look wrong, such as a missing colour or line? Look in the style block.',
    'If a rule does nothing, compare its name with the tag on the page, letter by letter.'
  ],
  exit: {
    q: 'The words Opening times have the right colour, but they are as small as normal text, and a screen reader does not call them a heading. What do you fix first?',
    options: [
      ['The rule: make the font larger', false, 'The words would look like a heading, but a screen reader would still read a paragraph. First fix what the part is.'],
      ['The words: write them in capital letters', false, 'Capital letters change how the words look, not what the part is.'],
      ['The tag: change p to h2', true, 'Yes. The part is the wrong kind of thing, so the fix is in the HTML. Then the rules for h2 reach it too.'],
      ['The rule: choose a stronger colour', false, 'The colour is already right, and colour does not tell a screen reader that this is a heading.']]
  },
  design: {
    online: 'The rehearsal before the diagnostic in lesson 5. Runs as one SCORM item in Blackboard. In a blended class, two students swap their help pages, and each one names one thing the tags do and one thing the rules do.',
    watch: 'Students often change a tag to get a look. In Must do 2, changing ol to ul brings the border but takes the numbers away, and the feedback explains why the tag stays and the rule changes.'
  }
}
