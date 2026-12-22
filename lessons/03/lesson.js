/* Lesson 3: Style a page with CSS */
LESSON = {
  n: 3, title: 'Style a page with CSS', minutes: 45,
  from: 'Introduction to CSS',
  intention: 'Change how a page looks without touching its words.',
  can: [
    'Write a CSS rule with a selector, a property and a value',
    'Change colour, font, background and border',
    'Find the missing bracket or semicolon that stops a rule'
  ],
  why: 'One rule can change every heading on a page at once. That gives the campus guide one clear look, and you can change the look later without touching the words.',
  words: [
    ['CSS', 'the language that says how a page looks'],
    ['rule', 'one instruction about how something looks'],
    ['selector', 'the part that says which tag to change'],
    ['property', 'the thing you want to change, such as color or border'],
    ['value', 'what you want it to be, such as navy'],
    ['style block', 'the place for your rules, between <style> and </style>']
  ],
  start: [
    { q: 'Which words will be green?',
      code: `<style>
  h2 { color: green; }
</style>
<h2>Hot drinks</h2>
<h2>Cold drinks</h2>`,
      options: [
        ['Hot drinks and Cold drinks', true, 'Yes. The rule finds every h2 on the page.'],
        ['Only Hot drinks', false, 'A rule is not used up after one heading. It reaches every h2 on the page.'],
        ['None. The page shows the word green', false, 'Rules change how things look. They do not add words.']] },
    { q: 'Look at this rule. Which part is the property?',
      code: `h1 { color: navy; }`,
      options: [
        ['h1', false, 'h1 is the selector. It says which tag to change.'],
        ['navy', false, 'navy is the value. It says what the colour will be.'],
        ['color', true, 'Yes. The property is the thing you change, and the value comes after the colon.']] }
  ],
  show: {
    code: `<style>
  body { background-color: white; }
  h1 { color: navy; font-family: Georgia, serif; }
  p { border: 2px solid navy; padding: 10px; }
</style>

<h1>Cafe menu</h1>
<p>Soup of the day with bread, 8 dollars</p>
<p>Toasted sandwich, 7 dollars</p>`,
    notes: [
      ['<style>', 'Rules go between <style> and </style>. They change how the page looks and never add words to it.'],
      ['h1 { color: navy;', 'h1 is the selector, color is the property and navy is the value. In CSS, color has no u.'],
      ['font-family: Georgia, serif;', 'A second property in the same rule. Each one ends with a semicolon. serif is the second choice, for a computer without Georgia.'],
      ['border: 2px solid navy;', 'Three values in a row: how thick, what kind of line and which colour. The rule reaches both paragraphs.']
    ]
  },
  tasks: [
    { id: 'must1', tab: 'Must do 1', marks: 30,
      title: 'Give the cafe menu a new look',
      goal: 'This page already works. Change two values in the style block, and leave the words of the menu alone.',
      steps: [
        'Read the three rules and picture the page. Then press Run and compare.',
        'In the h1 rule, change navy to another dark colour, such as purple, maroon or darkgreen.',
        'In the p rule, change 2px to 6px.',
        'Press Run. How many paragraphs did that one change reach? Then press Check my code.'
      ],
      code: `<style>
  body { background-color: white; }
  h1 { color: navy; }
  p { border: 2px solid navy; padding: 10px; }
</style>

<h1>Cafe menu</h1>
<p>Soup of the day with bread, 8 dollars</p>
<p>Toasted sandwich, 7 dollars</p>`,
      hints: [
        'Change only the word after the colon. The colon and the semicolon stay.',
        'A colour name is one word, like darkgreen. A size has no space inside it, like 4px.'
      ],
      checks: [
        { sel: 'h1', css: 'color', not: 'rgb(0, 0, 128)', head: 'The heading is still navy.', text: 'Find the rule that starts with h1 and change the word navy after color.' },
        { sel: 'h1', css: 'color', not: 'rgb(16, 36, 62)', head: 'The browser does not know that colour.', text: 'It skips a value it cannot read. Colour names are one word with no space, such as darkgreen. Check the colon and the semicolon too.' },
        { sel: 'p', css: 'border-top-width', match: '^(5\\.|6)', head: 'The border is not 6px yet.', text: 'Find border: 2px in the p rule and change it to 6px. There is no space between the number and px.' }
      ],
      done: { head: 'The menu has a new look, and its words are the same.', text: 'You changed the values and nothing else. One p rule reached every paragraph on the page.' },
      solution: `<style>
  body { background-color: white; }
  h1 { color: purple; }
  p { border: 6px solid navy; padding: 10px; }
</style>

<h1>Cafe menu</h1>
<p>Soup of the day with bread, 8 dollars</p>
<p>Toasted sandwich, 7 dollars</p>`,
      wrong: [
        { code: `<style>
  body { background-color: white; }
  h1 { color: dark green; }
  p { border: 6px solid navy; padding: 10px; }
</style>

<h1>Cafe menu</h1>
<p>Soup of the day with bread, 8 dollars</p>
<p>Toasted sandwich, 7 dollars</p>`, says: 'The browser does not know that colour.' },
        { code: `<style>
  body { background-color: white; }
  h1 { color: purple; }
  p { border: 6 px solid navy; padding: 10px; }
</style>

<h1>Cafe menu</h1>
<p>Soup of the day with bread, 8 dollars</p>
<p>Toasted sandwich, 7 dollars</p>`, says: 'The border is not 6px yet.' }
      ] },

    { id: 'must2', tab: 'Must do 2', marks: 30,
      title: 'Fix two rules that do nothing',
      goal: 'The main heading should be navy in the font Georgia, and the smaller heading should be maroon. Two characters are missing, so neither rule works.',
      steps: [
        'Press Run. The area behind the bus times is white, so the p rule works. The two headings have no colour of their own.',
        'Look at the end of the line color: navy. Compare it with the end of the line below.',
        'Look at the p rule. It starts with a curly bracket. Where does it end?',
        'Fix both rules. Then press Check my code.'
      ],
      code: `<style>
  h1 {
    color: navy
    font-family: Georgia;
  }
  p { background-color: white;
  h2 { color: maroon; }
</style>

<h1>Bus times</h1>
<h2>To the station</h2>
<p>Every 15 minutes from 7 am to 9 pm.</p>`,
      hints: [
        'A semicolon ends each property. A closing curly bracket ends each rule.',
        'A rule with two properties has this shape:  tag { property: value; property: value; }'
      ],
      checks: [
        { sel: 'h1', css: 'color', is: 'rgb(0, 0, 128)', head: 'The main heading is still not navy.', text: 'Look at the end of color: navy. Without a semicolon, the browser reads the next line as part of the same value and skips both.' },
        { sel: 'h1', css: 'font-family', match: '^"?Georgia', head: 'The main heading has lost its font.', text: 'Keep the line font-family: Georgia; in the h1 rule, with its colon and its semicolon.' },
        { sel: 'h2', css: 'color', is: 'rgb(128, 0, 0)', head: 'The smaller heading is still not maroon.', text: 'The p rule is still open when the h2 rule starts, so the browser takes h2 as a part of p. Close the p rule on its own line.' },
        { sel: 'p', css: 'background-color', is: 'rgb(255, 255, 255)', head: 'The bus times have lost their white background.', text: 'Keep background-color: white; in the p rule, between its two curly brackets.' }
      ],
      done: { head: 'All three rules work.', text: 'When a rule does nothing, look at the line above it as well. A missing ; or } there can stop the next line.' },
      solution: `<style>
  h1 {
    color: navy;
    font-family: Georgia;
  }
  p { background-color: white; }
  h2 { color: maroon; }
</style>

<h1>Bus times</h1>
<h2>To the station</h2>
<p>Every 15 minutes from 7 am to 9 pm.</p>`,
      wrong: [
        { code: `<style>
  h1 {
    color: navy
    font-family: Georgia;
  }
  p { background-color: white; }
  h2 { color: maroon; }
</style>

<h1>Bus times</h1>
<h2>To the station</h2>
<p>Every 15 minutes from 7 am to 9 pm.</p>`, says: 'The main heading is still not navy.' },
        { code: `<style>
  h1 {
    color: navy;
    font-family: Georgia;
  }
  p { background-color: white;
  h2 { color: maroon; }
  }
</style>

<h1>Bus times</h1>
<h2>To the station</h2>
<p>Every 15 minutes from 7 am to 9 pm.</p>`, says: 'The smaller heading is still not maroon.' }
      ] },

    { id: 'should', tab: 'Should do', marks: 40,
      title: 'Write two rules of your own',
      goal: 'This notice needs to stand out. Give the heading white words on navy, and give the paragraph its own font and a border.',
      steps: [
        'Between <style> and </style>, write a rule for h1. It needs two properties: one for the words and one for the area behind them.',
        'Write a rule for p with the font Verdana and a solid border. You choose the width and the colour of the border.',
        'Press Run after each rule, so you can see which line made the change. Then press Check my code.'
      ],
      code: `<style>

</style>

<h1>Study group tonight</h1>
<p>Room 12 at 6 pm. Bring one question you are stuck on.</p>`,
      hints: [
        'color is for the words. background-color is for the area behind them.',
        'The border needs three values after the colon: a width in px, the word solid, and a colour.'
      ],
      checks: [
        { sel: 'h1', css: 'background-color', is: 'rgb(0, 0, 128)', head: 'The heading has no navy background yet.', text: 'The property is background-color, with a hyphen and without a u. It goes inside h1 { } with the value navy.' },
        { sel: 'h1', css: 'color', is: 'rgb(255, 255, 255)', head: 'The words in the heading are not white yet.', text: 'background-color changed the area behind the words. The words have their own property, called color.' },
        { sel: 'p', css: 'font-family', match: '^"?Verdana', head: 'The paragraph is not in Verdana yet.', text: 'The property is font-family, with a hyphen. Write it inside p { } and end it with a semicolon.' },
        { sel: 'p', css: 'border-top-style', is: 'solid', head: 'The paragraph has no border yet.', text: 'border needs a width, the word solid and a colour, with spaces between them. Without the word solid, no line shows.' }
      ],
      done: { head: 'The notice stands out, and its words are the same.', text: 'You picked a tag, named each property and gave it a value. Every rule in CSS is made that way.' },
      solution: `<style>
  h1 { color: white; background-color: navy; }
  p { font-family: Verdana; border: 3px solid navy; }
</style>

<h1>Study group tonight</h1>
<p>Room 12 at 6 pm. Bring one question you are stuck on.</p>`,
      wrong: [
        { code: `<style>
  h1 { color: white; background-colour: navy; }
  p { font-family: Verdana; border: 3px solid navy; }
</style>

<h1>Study group tonight</h1>
<p>Room 12 at 6 pm. Bring one question you are stuck on.</p>`, says: 'The heading has no navy background yet.' },
        { code: `<style>
  h1 { color: white; background-color: navy; }
  p { font-family: Verdana; border: 3px navy; }
</style>

<h1>Study group tonight</h1>
<p>Room 12 at 6 pm. Bring one question you are stuck on.</p>`, says: 'The paragraph has no border yet.' }
      ] },

    { id: 'could', tab: 'Could do', marks: 0,
      title: 'Design the specials board',
      goal: 'The cafe wants a board that people can read from the door. You choose the look, and there is more than one good answer.',
      steps: [
        'Choose one dark colour and one light colour, and use only these two.',
        'Write a rule for h1, a rule for h2 and a rule for p.',
        'In the p rule, try a new property: padding: 12px; puts space around the words.',
        'Press Run and read the board from two steps away. Change anything that is hard to read.'
      ],
      code: `<style>

</style>

<h1>Specials</h1>
<h2>Today</h2>
<p>Pumpkin soup with a bread roll, 9 dollars</p>
<h2>Tomorrow</h2>
<p>Rice with roast vegetables, 10 dollars</p>`,
      hints: [
        'Dark words on a light background, or light words on a dark one. Two middle colours are hard to read together.',
        'Padding shows best when the paragraph also has a border or a background.'
      ],
      checks: [
        { code: '\\bh1\\b[^{}<]*\\{[^}]*:[^}]*\\}', head: 'There is no rule for h1 yet.', text: 'Write one in the style block, with at least one property and its value between the curly brackets.' },
        { code: '\\bh2\\b[^{}<]*\\{[^}]*:[^}]*\\}', head: 'There is no rule for h2 yet.', text: 'Today and Tomorrow are both h2, so one rule reaches them both.' },
        { code: '\\bp\\b[^{}<]*\\{[^}]*:[^}]*\\}', head: 'There is no rule for p yet.', text: 'The two dishes are paragraphs. Give them a font, a border or a background.' },
        { sel: 'p', css: 'padding-top', not: '0px', head: 'The words still have no space around them.', text: 'Add padding to the p rule. The value needs px straight after the number, like 12px.' }
      ],
      done: { head: 'The board has a look of its own.', text: 'Two colours, clear contrast and some space help a reader more than many effects do.' },
      solution: `<style>
  h1 { color: white; background-color: darkgreen; padding: 12px; }
  h2 { color: darkgreen; }
  p {
    background-color: white;
    border: 2px solid darkgreen;
    padding: 12px;
  }
</style>

<h1>Specials</h1>
<h2>Today</h2>
<p>Pumpkin soup with a bread roll, 9 dollars</p>
<h2>Tomorrow</h2>
<p>Rice with roast vegetables, 10 dollars</p>`,
      wrong: [
        { code: `<style>
  h1 { color: darkgreen; }
  h2 { color: darkgreen; }
  p { border: 2px solid darkgreen; padding: 12; }
</style>

<h1>Specials</h1>
<h2>Today</h2>
<p>Pumpkin soup with a bread roll, 9 dollars</p>
<h2>Tomorrow</h2>
<p>Rice with roast vegetables, 10 dollars</p>`, says: 'The words still have no space around them.' }
      ] }
  ],
  stuck: [
    'If nothing changes, check that the rule is inside <style> and </style>.',
    'If one rule does nothing, look at the line above it. A missing ; or } there stops what comes next.',
    'Check the spelling: color has no u, and background-color and font-family have a hyphen.'
  ],
  exit: {
    q: 'You want every h2 to have white words on a dark green background. Which rule does that?',
    options: [
      ['h2 { color: darkgreen; background-color: white; }', false, 'This gives dark green words on white. color is for the words, and background-color is for the area behind them.'],
      ['h2 { white; darkgreen; }', false, 'These are values without properties. The browser cannot tell which one is for the words.'],
      ['<h2> { color: white; background-color: darkgreen; }', false, 'A selector is the name of the tag without its angle brackets: h2, not <h2>.'],
      ['h2 { color: white; background-color: darkgreen; }', true, 'Yes. Each property has its value, and the selector h2 reaches every h2 on the page.']]
  },
  design: {
    online: 'Runs as one SCORM item in Blackboard. In a blended class, show one page with and without its style block and ask what changed and what stayed the same. Online students do the same comparison in Must do 1.',
    watch: 'Many students mix up color and background-color, or write colour with a u as they do in class. Should do needs both properties on one heading, and the feedback names the one that is missing.'
  }
}
