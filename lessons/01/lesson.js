/* Lesson 1: Make your first page */
LESSON = {
  n: 1, title: 'Make your first page', minutes: 45,
  from: 'HTML foundations',
  intention: 'Build a page from headings and paragraphs.',
  can: [
    'Say what a tag does, and why most tags come in pairs',
    'Use h1, h2 and p to give a page a clear order',
    'Find the tag that is missing a slash or a bracket'
  ],
  why: 'Every page of the campus guide starts with a heading and some text. The tags tell the browser which is which, so a new student can find the right part quickly, and so can a screen reader.',
  words: [
    ['HTML', 'the language of tags that says what each part of a page is'],
    ['tag', 'a short code in angle brackets, like <p>, that says what the words are'],
    ['closing tag', 'the tag with a slash, like </p>, that says where the part ends'],
    ['heading', 'the title of a page or of one part of it: h1 is the main one, h2 is the next level down'],
    ['paragraph', 'a block of normal text, made with p'],
    ['screen reader', 'a program that reads a page aloud for people who cannot see it well']
  ],
  start: [
    { q: 'What will the page show?',
      code: `<h1>Lost property</h1>
<p>Ask at the front desk.</p>`,
      options: [
        ['The words, with their tags around them as in the code', false, 'The browser reads the tags and hides them. Only the words between the tags show.'],
        ['A large heading, then a line of normal text', true, 'Yes. The h1 tags make the main heading, and the p tags make normal text.'],
        ['One line of text, all in the same size', false, 'Each pair of tags makes its own part. The heading is large and stands on its own line.']] },
    { q: 'What does the slash mean in </h1>?',
      options: [
        ['A new line starts here', false, 'The next part does start on a new line, but the slash has another job. It marks the end of the heading.'],
        ['The page ends here', false, 'Only the heading ends. The page goes on, so you can write more tags after it.'],
        ['The heading ends here', true, 'Yes. Everything between <h1> and </h1> is the heading.']] }
  ],
  show: {
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Printing on campus</title>
</head>
<body>
  <h1>Printing on campus</h1>
  <p>You can print in every building.</p>

  <h2>Cost</h2>
  <p>One page costs 10 cents.</p>
</body>
</html>`,
    notes: [
      ['<title>Printing on campus</title>', 'The name on the browser tab. It sits in head, so it does not show on the page itself.'],
      ['<body>', 'Everything the reader sees goes between <body> and </body>. In the first three tasks you write only this part.'],
      ['<h1>Printing on campus</h1>', 'The main heading. A page has one h1, and it says what the whole page is about.'],
      ['<h2>Cost</h2>', 'A smaller heading for one part of the page. The p under it holds the normal text.']
    ]
  },
  tasks: [
    { id: 'must1', tab: 'Must do 1', marks: 30,
      title: 'Change the words, keep the tags',
      goal: 'This page already works. The cafe has a new opening time, and it wants a line about food.',
      steps: [
        'Read the code. Which words do you expect to be the largest? Press Run and check.',
        'Find the line that starts with <p>Open. Change 8 am to 7 am.',
        'Under that line, write one more paragraph about the food. Start with <p> and end with </p>.',
        'Press Run to see your page. Then press Check my code.'
      ],
      code: `<h1>Campus cafe</h1>
<p>Hot drinks and lunch, next to the library.</p>

<h2>Opening times</h2>
<p>Open from 8 am to 4 pm.</p>`,
      hints: [
        'The tags stay as they are. Only the words between <p> and </p> change.',
        'A new paragraph has this shape:  <p>your words</p>'
      ],
      checks: [
        { sel: 'h1', count: 1, head: 'The page should have one main heading.', text: 'The first line starts with <h1> and ends with </h1>. Check that the slash is still there.' },
        { sel: 'p', has: '7 am', head: 'The page does not say 7 am yet.', text: 'Find the line that starts with <p>Open and change 8 am to 7 am. Leave the tags as they are.' },
        { sel: 'p', min: 3, head: 'There is no new paragraph yet.', text: 'Words without tags join the text around them. Put <p> before your new words and </p> after them.' },
        { nocode: '<p>[^<]*(<p>|<h|$)', head: 'One paragraph never ends.', text: 'It starts with <p>, so it needs </p> after its last word. Check that the slash is there.' }
      ],
      done: { head: 'The page has the new time and your own paragraph.', text: 'The words changed and the tags stayed. Every new part gets its own pair of tags.' },
      solution: `<h1>Campus cafe</h1>
<p>Hot drinks and lunch, next to the library.</p>

<h2>Opening times</h2>
<p>Open from 7 am to 4 pm.</p>
<p>Soup and sandwiches from 6 dollars.</p>`,
      wrong: [
        { code: `<h1>Campus cafe</h1>
<p>Hot drinks and lunch, next to the library.</p>

<h2>Opening times</h2>
<p>Open from 7 am to 4 pm.</p>
Soup and sandwiches from 6 dollars.`, says: 'There is no new paragraph yet.' },
        { code: `<h1>Campus cafe</h1>
<p>Hot drinks and lunch, next to the library.</p>

<h2>Opening times</h2>
<p>Open from 7 am to 4 pm.</p>
<p>Soup and sandwiches from 6 dollars.<p>`, says: 'One paragraph never ends.' }
      ] },

    { id: 'must2', tab: 'Must do 2', marks: 30,
      title: 'Find the two broken tags',
      goal: 'The lost property page should show a heading, a place and the opening times. Two tags have a character missing.',
      steps: [
        'Press Run. The line about the lift is as large as the heading, and the words Opening times are missing.',
        'Look at the last tag in the line with Lost property. Compare it with the last tag in the line below.',
        'Look at the first tag in the line with Opening times. Every tag starts with < and ends with >.',
        'Fix both lines. Then press Check my code.'
      ],
      code: `<h1>Lost property<h1>
<p>Level 1, next to the lift.</p>

<h2 Opening times</h2>
<p>Weekdays from 10 am to 3 pm.</p>`,
      hints: [
        'A closing tag has a slash after its first bracket, like </p>.',
        'A smaller heading has this shape:  <h2>words</h2>'
      ],
      checks: [
        { sel: 'h1', count: 1, head: 'The browser still sees two main headings.', text: 'The first line ends with <h1>, so a second heading starts there and takes in the next line. A closing tag needs a slash.' },
        { sel: 'h1', is: 'Lost property', head: 'The heading does not stop after Lost property.', text: 'It takes in the text below it. Put its closing tag straight after the word property.' },
        { sel: 'h2', is: 'Opening times', head: 'The words Opening times are still missing.', text: 'The first tag in that line has no > at its end. Without it, the browser reads your words as part of the tag and hides them.' }
      ],
      done: { head: 'Both headings work now.', text: 'When text is too large or words disappear, look at the tag before them. A missing slash or a missing > is the usual reason.' },
      solution: `<h1>Lost property</h1>
<p>Level 1, next to the lift.</p>

<h2>Opening times</h2>
<p>Weekdays from 10 am to 3 pm.</p>`,
      wrong: [
        { code: `<h1>Lost property
<p>Level 1, next to the lift.</p>

<h2>Opening times</h2>
<p>Weekdays from 10 am to 3 pm.</p>`, says: 'The heading does not stop after Lost property.' },
        { code: `<h1>Lost property</h1>
<p>Level 1, next to the lift.</p>

<h2 Opening times</h2>
<p>Weekdays from 10 am to 3 pm.</p>`, says: 'The words Opening times are still missing.' }
      ] },

    { id: 'should', tab: 'Should do', marks: 40,
      title: 'Turn plain text into a page',
      goal: 'Someone sent you the words for the study rooms page. The last four lines have no tags, so the browser runs them together. Give each line the tag it needs.',
      steps: [
        'Press Run. In the code each line stands alone. On the page they all run together.',
        'Make Where the rooms are and How to book into smaller headings with h2.',
        'Make the line under each of them into a paragraph with p.',
        'Press Run again, then press Check my code.'
      ],
      code: `<h1>Study rooms</h1>
<p>Six quiet rooms for small groups.</p>

Where the rooms are
Level 2 of the library.

How to book
Use the form on the rooms page.`,
      hints: [
        'A new line in the code does not make a new line on the page. Only tags do that.',
        'Each part has this shape:  <h2>short title</h2>  and under it  <p>one sentence</p>'
      ],
      checks: [
        { sel: 'h1', count: 1, head: 'The page should have one main heading.', text: 'Study rooms is the main heading. The other two titles are for parts of the page, so they need h2.' },
        { sel: 'h2', is: 'Where the rooms are', head: 'Where the rooms are is not a heading of its own yet.', text: 'Put <h2> before those words and </h2> straight after them.' },
        { sel: 'h2', is: 'How to book', head: 'How to book is not a heading of its own yet.', text: 'It needs the same pair of tags as the first small heading: <h2> before the words and </h2> after them.' },
        { sel: 'p', has: 'Level 2', head: 'The line about Level 2 is not a paragraph yet.', text: 'It is an answer, not a title. Put it between <p> and </p>.' },
        { sel: 'p', has: 'Use the form', head: 'The line about the form is not a paragraph yet.', text: 'It is an answer, not a title. Put it between <p> and </p>.' },
        { nocode: '<(p|h2)>[^<]*(<(p|h[12])>|$)', head: 'One closing tag is missing.', text: 'Read your new lines one by one. Each one ends with the same tag it starts with, plus a slash.' }
      ],
      done: { head: 'The browser now knows what each line is.', text: 'You chose each tag for what the words are, not for how large they look. A screen reader uses the same headings to move around the page.' },
      solution: `<h1>Study rooms</h1>
<p>Six quiet rooms for small groups.</p>

<h2>Where the rooms are</h2>
<p>Level 2 of the library.</p>

<h2>How to book</h2>
<p>Use the form on the rooms page.</p>`,
      wrong: [
        { code: `<h1>Study rooms</h1>
<p>Six quiet rooms for small groups.</p>

<h1>Where the rooms are</h1>
<p>Level 2 of the library.</p>

<h1>How to book</h1>
<p>Use the form on the rooms page.</p>`, says: 'The page should have one main heading.' },
        { code: `<h1>Study rooms</h1>
<p>Six quiet rooms for small groups.</p>

<h2>Where the rooms are</h2>
<h2>Level 2 of the library.</h2>

<h2>How to book</h2>
<h2>Use the form on the rooms page.</h2>`, says: 'The line about Level 2 is not a paragraph yet.' }
      ] },

    { id: 'could', tab: 'Could do', marks: 0,
      title: 'Write a whole page file',
      goal: 'A page file has a few more tags around the part you have been writing. Fill it in with a page about one place you would want to find on your first day.',
      steps: [
        'Between <title> and </title>, write a short name for the page. It shows on the browser tab, so you do not see it in this lab.',
        'Between <body> and </body>, write one h1 and at least two parts. Each part has an h2 and a p.',
        'Read only your headings. Do they tell a new student which questions the page answers?'
      ],
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <title></title>
</head>
<body>

</body>
</html>`,
      hints: [
        'head holds information about the page. body holds everything the reader sees.',
        'Inside body, the order is: h1, then h2 and p, then h2 and p again.'
      ],
      checks: [
        { sel: 'body title', match: '\\w', head: 'The title is still empty.', text: 'Write a short name for the page between <title> and </title>. It helps people find the right tab again.' },
        { sel: 'h1', count: 1, head: 'The page needs one main heading.', text: 'Write one h1 at the start of body. It says what the whole page is about.' },
        { code: '<body[^>]*>.*<h1', head: 'The main heading is not inside body.', text: 'Everything the reader sees goes between <body> and </body>. Move your heading there.' },
        { sel: 'h2 + p', min: 2, head: 'The page needs two parts, each with a heading and a paragraph.', text: 'Write an h2 with a p straight under it. Then do the same for the second part.' }
      ],
      done: { head: 'That is a whole page file.', text: 'Save this code in a file called index.html, and any browser can open it.' },
      solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Bike shed</title>
</head>
<body>
  <h1>Bike shed</h1>
  <h2>Where it is</h2>
  <p>Behind the gym, next to the tennis courts.</p>
  <h2>What it costs</h2>
  <p>Nothing. Bring your own lock.</p>
</body>
</html>`,
      wrong: [
        { code: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Bike shed</title>
  <h1>Bike shed</h1>
</head>
<body>
  <h2>Where it is</h2>
  <p>Behind the gym, next to the tennis courts.</p>
  <h2>What it costs</h2>
  <p>Nothing. Bring your own lock.</p>
</body>
</html>`, says: 'The main heading is not inside body.' }
      ] }
  ],
  stuck: [
    'If text is too large, look at the heading above it. Its closing tag needs a slash, like </h1>.',
    'If words are missing, look for a tag that has lost its < or >.',
    'If two lines run together, give each line its own pair of tags. A new line in the code is not enough.'
  ],
  exit: {
    q: 'A page about the gym has a part called Opening times. Which line gives that part its heading?',
    options: [
      ['<h1>Opening times</h1>', false, 'h1 is the main heading of the whole page, and this page is about the gym. A part of the page gets h2.'],
      ['<h2>Opening times<h2>', false, 'The second tag has no slash, so the heading never ends. It takes in the text below it.'],
      ['<h2>Opening times</h2>', true, 'Yes. h2 says it is the heading of one part, and </h2> says where the heading ends.'],
      ['<p>Opening times</p>', false, 'The words would show, but as normal text. Readers and screen readers would not know that a new part starts here.']]
  },
  design: {
    online: 'Runs as one SCORM item in Blackboard, with a short discussion after it. Students finish the two Must do tasks alone, then post the headings of their own page, and one classmate says what they expect the page to answer.',
    watch: 'Beginners expect a new line in the code to be a new line on the page, and they pick heading tags to make text larger. Should do starts from plain text that runs together, so every tag has a job they can see.'
  }
}
