/* Lesson 2: Add lists, links and pictures */
LESSON = {
  n: 2, title: 'Add lists, links and pictures', minutes: 45,
  from: 'HTML content and structure',
  intention: 'Add lists, links and pictures that help a reader.',
  can: [
    'Choose between a list with dots (ul) and a list with numbers (ol)',
    'Make a link that opens the right page and says where it goes',
    'Add a picture with alt text that gives the same information in words'
  ],
  why: 'A new student wants to know what to do, where to go and what the place looks like. Lists, links and pictures answer those questions on every page of the guide.',
  words: [
    ['list', 'ul makes dots and ol makes numbers; each item in either list is an li'],
    ['attribute', 'extra information inside the first tag, like href in a link or src in a picture'],
    ['href', 'the address that a link opens'],
    ['src', 'the file name of a picture'],
    ['alt text', 'words that say what a picture tells the reader; a screen reader reads them aloud']
  ],
  start: [
    { q: 'What will the page show in front of each line?',
      code: `<ol>
  <li>Get your student card</li>
  <li>Find your first room</li>
</ol>`,
      options: [
        ['Nothing, because no numbers are typed', false, 'You do not type the numbers. ol tells the browser to add them.'],
        ['A dot', false, 'Dots come from ul. This list is an ol, and the o stands for ordered.'],
        ['The numbers 1 and 2', true, 'Yes. ol is an ordered list, so the browser counts the items for you.']] },
    { q: 'Which part of this link does the reader see on the page?',
      code: `<a href="https://example.com/bus">Bus times</a>`,
      options: [
        ['Bus times', true, 'Yes. The words between the tags are what people read and press. The address stays in href.'],
        ['https://example.com/bus', false, 'That is the address the link opens. It stays in the code.'],
        ['The address and the words', false, 'Only the words between the tags show. The address works in the background.']] }
  ],
  show: {
    code: `<h1>Your first day</h1>
<ol>
  <li>Pick up your student card.</li>
  <li>Check the <a href="https://example.com/bus">bus times</a>.</li>
</ol>

<h2>What to bring</h2>
<ul>
  <li>Photo ID</li>
  <li>A water bottle</li>
</ul>
<img src="map.png" alt="Map: the bus stop is next to the library">`,
    notes: [
      ['<ol>', 'A list with numbers. The browser counts for you, so use it when the order matters.'],
      ['href="https://example.com/bus"', 'The address the link opens. The reader sees only the words between <a> and </a>. A link can sit inside a list item.'],
      ['<ul>', 'A list with dots, for things in any order. In both kinds of list, each item is an li.'],
      ['alt="Map: the bus stop is next to the library"', 'What the picture tells the reader, in words. A screen reader reads it aloud, and the page shows it if the picture does not load.']
    ]
  },
  tasks: [
    { id: 'must1', tab: 'Must do 1', marks: 30,
      title: 'Add a bus and fix the link words',
      goal: 'This page already works. A third bus now stops here, and the words in the link could say more.',
      steps: [
        'Read the code. Do you expect dots or numbers in front of the buses? Press Run and check.',
        'Under the Bus 40 line, add one more li line: Bus 7 from the shops.',
        'Change the words click here to bus timetable. Leave the address in href as it is.',
        'Press Run, then press the link. The lab shows the address it opens. Then press Check my code.'
      ],
      code: `<h1>Getting here by bus</h1>
<p>These buses stop next to the library:</p>
<ul>
  <li>Bus 12 from the station</li>
  <li>Bus 40 from the beach</li>
</ul>
<p>Plan your trip: <a href="https://example.com/bus">click here</a></p>`,
      hints: [
        'The new line goes between the Bus 40 line and </ul>.',
        'A link has this shape:  <a href="address">words people read</a>  Change only the words.'
      ],
      checks: [
        { sel: 'li', has: 'Bus 7', head: 'Bus 7 is not on the page yet.', text: 'Copy the whole line with Bus 40, put the copy under it, and change the words.' },
        { sel: 'li', min: 3, head: 'The page should have three buses.', text: 'Keep Bus 12 and Bus 40, and give Bus 7 its own li line.' },
        { sel: 'ul > li', min: 3, head: 'Bus 7 is outside the list.', text: '</ul> ends the list, and the new line comes after it. Move the line up, so it sits above </ul>.' },
        { sel: 'a', attr: 'href', match: '^https://example\\.com/bus/?$', head: 'The address in the link has changed.', text: 'href should still be "https://example.com/bus", with a quote mark on each side. Change the words between the tags instead.' },
        { sel: 'a', not: 'click here', head: 'The link still says click here.', text: 'Some people hear only the links on a page. Use words that say what this one opens, such as bus timetable.' },
        { sel: 'a', match: '[A-Za-z]{3}', head: 'The link has no words now.', text: 'Write the words between the first tag and </a>. Without them there is nothing to press.' }
      ],
      done: { head: 'Three buses, and a link that says where it goes.', text: 'Each li is one item in the list. In a link, href is for the browser and the words are for people.' },
      solution: `<h1>Getting here by bus</h1>
<p>These buses stop next to the library:</p>
<ul>
  <li>Bus 12 from the station</li>
  <li>Bus 40 from the beach</li>
  <li>Bus 7 from the shops</li>
</ul>
<p>Plan your trip: <a href="https://example.com/bus">bus timetable</a></p>`,
      wrong: [
        { code: `<h1>Getting here by bus</h1>
<p>These buses stop next to the library:</p>
<ul>
  <li>Bus 12 from the station</li>
  <li>Bus 40 from the beach</li>
</ul>
<li>Bus 7 from the shops</li>
<p>Plan your trip: <a href="https://example.com/bus">bus timetable</a></p>`, says: 'Bus 7 is outside the list.' },
        { code: `<h1>Getting here by bus</h1>
<p>These buses stop next to the library:</p>
<ul>
  <li>Bus 12 from the station</li>
  <li>Bus 40 from the beach</li>
  <li>Bus 7 from the shops</li>
</ul>
<p>Plan your trip: <a href="bus timetable">click here</a></p>`, says: 'The address in the link has changed.' }
      ] },

    { id: 'must2', tab: 'Must do 2', marks: 30,
      title: 'Fix a link that never ends and a missing map',
      goal: 'Only the words cafe menu should be a link, and the map should show under the text. Two small mistakes stop that.',
      steps: [
        'Press Run. The line about the library has become a link too, and words show where the map should be.',
        'Look at the line with cafe menu. Find the first tag of the link. Where is its closing tag?',
        'Look at the word straight after img. Compare it with the same place in the example on the Learn page.',
        'Fix both lines. Press Run and scroll down on the page to see the map. Then press Check my code.'
      ],
      code: `<h1>Find the cafe</h1>
<p>Read the <a href="https://example.com/cafe">cafe menu</p>
<p>The cafe is opposite the library.</p>
<img scr="map.png" alt="Map: the cafe is opposite the library">`,
      hints: [
        'A link is a pair of tags, like a heading. The closing tag goes straight after the last word of the link.',
        'A picture has this shape:  <img src="file name" alt="what it tells you">  Read each word letter by letter.'
      ],
      checks: [
        { sel: 'a', count: 1, head: 'The link still does not end.', text: 'Without a closing tag, the browser makes the rest of the page part of the link. Put </a>, with its slash, straight after the word menu.' },
        { sel: 'a', is: 'cafe menu', head: 'The link does not cover the right words.', text: 'Only cafe menu should be the link. The first tag goes before cafe and </a> goes after menu.' },
        { sel: 'img', attr: 'src', match: '^map\\.png$', head: 'The map still does not show.', text: 'The browser looks for the file name in src. Read that word in your code letter by letter.' },
        { sel: 'img', attr: 'alt', match: '[A-Za-z]{3}', head: 'The map has lost its alt text.', text: 'Keep alt and its words in the img tag. Someone who cannot see the map hears them instead.' }
      ],
      done: { head: 'The link ends where it should, and the map shows.', text: 'The browser does not warn you about a wrong letter in a tag. Reading src, href and the closing tag letter by letter finds most of these mistakes.' },
      solution: `<h1>Find the cafe</h1>
<p>Read the <a href="https://example.com/cafe">cafe menu</a></p>
<p>The cafe is opposite the library.</p>
<img src="map.png" alt="Map: the cafe is opposite the library">`,
      wrong: [
        { code: `<h1>Find the cafe</h1>
<p>Read the <a href="https://example.com/cafe">cafe menu<a></p>
<p>The cafe is opposite the library.</p>
<img src="map.png" alt="Map: the cafe is opposite the library">`, says: 'The link still does not end.' },
        { code: `<h1>Find the cafe</h1>
<p>Read the <a href="https://example.com/cafe">cafe menu</a></p>
<p>The cafe is opposite the library.</p>
<img scr="map.png" alt="Map: the cafe is opposite the library">`, says: 'The map still does not show.' }
      ] },

    { id: 'should', tab: 'Should do', marks: 40,
      title: 'Write the page for a lost card',
      goal: 'A student has lost a card and has three things to do, in order. Write the list, the link and the picture yourself.',
      steps: [
        'Under the line that ends with in this order, write a list with numbers. Its items: lock the card, ask at the student desk, order a new card.',
        'Under the list, write a link to https://example.com/cards with words that say what it opens.',
        'At the end of the page, add the picture map.png. Press Run, scroll down and find the student desk on the map. Then write alt text that says where it is.',
        'Press Run, then press Check my code.'
      ],
      code: `<h1>Lost your student card?</h1>
<p>Do these three things today, in this order.</p>

<h2>Where to go</h2>
<p>Take photo ID with you.</p>`,
      hints: [
        'The order matters, so choose the list that counts. Each item is one li line between its first and last tag.',
        'The two shapes are  <a href="address">words</a>  and  <img src="file name" alt="what it tells you">'
      ],
      checks: [
        { sel: 'ol, ul', min: 1, head: 'There is no list yet.', text: 'Start with the tag for a list with numbers, write three li lines, then close the list.' },
        { sel: 'ol', min: 1, head: 'The list has dots, not numbers.', text: 'These steps have an order. ul makes dots and ol makes numbers, so change the first and the last tag of the list.' },
        { sel: 'ol > li', min: 3, head: 'The list needs three items.', text: 'Each thing to do gets its own line: <li>words</li>. All three lines go inside the list.' },
        { sel: 'a', min: 1, head: 'There is no link yet.', text: 'A link has the address in href and the words between its tags:  <a href="address">words</a>' },
        { sel: 'a', attr: 'href', match: '^https://example\\.com/cards/?$', head: 'The link does not open the cards page.', text: 'Check the address in href letter by letter. It starts with https:// and has a quote mark on each side.' },
        { sel: 'a', match: '[A-Za-z]{3}', head: 'The link has no words.', text: 'Write some between the first tag and </a>, such as the name of the page it opens.' },
        { sel: 'img', attr: 'src', match: '^map\\.png$', head: 'The map is not on the page yet.', text: 'Add an img tag with map.png in src. It has no closing tag, because there are no words inside it.' },
        { sel: 'img', attr: 'alt', match: '(?=.*[Dd]esk)(?=.*([Cc]afe|[Rr]oom|[Ll]ibrary|[Bb]us|[Rr]ight|[Cc]orner))', head: 'The alt text does not say where to go yet.', text: 'Think of someone who hears the page. The word map does not help them. Say where the student desk is, such as the place it is next to.' }
      ],
      done: { head: 'A list, a link and a map, all written by you.', text: 'You chose numbers because the order matters, and your alt text does the same job as the map.' },
      solution: `<h1>Lost your student card?</h1>
<p>Do these three things today, in this order.</p>
<ol>
  <li>Lock the card online.</li>
  <li>Ask at the student desk.</li>
  <li>Order a new card.</li>
</ol>
<p><a href="https://example.com/cards">Lock or order a card</a></p>

<h2>Where to go</h2>
<p>Take photo ID with you.</p>
<img src="map.png" alt="The student desk is next to the cafe">`,
      wrong: [
        { code: `<h1>Lost your student card?</h1>
<p>Do these three things today, in this order.</p>
<ul>
  <li>Lock the card online.</li>
  <li>Ask at the student desk.</li>
  <li>Order a new card.</li>
</ul>
<p><a href="https://example.com/cards">Lock or order a card</a></p>

<h2>Where to go</h2>
<p>Take photo ID with you.</p>
<img src="map.png" alt="The student desk is next to the cafe">`, says: 'The list has dots, not numbers.' },
        { code: `<h1>Lost your student card?</h1>
<p>Do these three things today, in this order.</p>
<ol>
  <li>Lock the card online.</li>
  <li>Ask at the student desk.</li>
  <li>Order a new card.</li>
</ol>
<p><a href="https://example.com/cards">Lock or order a card</a></p>

<h2>Where to go</h2>
<p>Take photo ID with you.</p>
<img src="map.png" alt="map">`, says: 'The alt text does not say where to go yet.' }
      ] },

    { id: 'could', tab: 'Could do', marks: 0,
      title: 'Put the opening times in a table',
      goal: 'When every item has the same details, a table lets people compare them. Finish this one so that it covers three places.',
      steps: [
        'Press Run and match the code to the page. Each tr is a row, th is a heading cell, and td is a normal cell.',
        'Add two more rows, one for the cafe and one for the printers. Choose the times yourself.',
        'Add a third column called Closes. Every row needs one more cell.'
      ],
      code: `<h1>Opening times</h1>
<table>
  <tr>
    <th>Place</th>
    <th>Opens</th>
  </tr>
  <tr>
    <td>Library</td>
    <td>8 am</td>
  </tr>
</table>`,
      hints: [
        'Copy the whole library row, from <tr> to </tr>, and paste it above </table>.',
        'A new column is one new th in the first row, and one new td in each of the other rows.'
      ],
      checks: [
        { sel: 'tr', min: 4, head: 'The table needs two more rows.', text: 'Copy the library row from <tr> to </tr>, paste it twice above </table>, then change the words.' },
        { sel: 'th', min: 3, head: 'There is no third column yet.', text: 'Start at the top: add a th with the word Closes under Opens, in the first row.' },
        { sel: 'tr:not(:has(> :nth-child(3)))', count: 0, head: 'One row is shorter than the others.', text: 'The first row has three cells now, so every row needs three. Count the td lines in each row.' }
      ],
      done: { head: 'Three places, three columns.', text: 'Every row has the same number of cells, and that keeps the columns in line.' },
      solution: `<h1>Opening times</h1>
<table>
  <tr>
    <th>Place</th>
    <th>Opens</th>
    <th>Closes</th>
  </tr>
  <tr>
    <td>Library</td>
    <td>8 am</td>
    <td>8 pm</td>
  </tr>
  <tr>
    <td>Cafe</td>
    <td>7 am</td>
    <td>4 pm</td>
  </tr>
  <tr>
    <td>Printers</td>
    <td>8 am</td>
    <td>6 pm</td>
  </tr>
</table>`,
      wrong: [
        { code: `<h1>Opening times</h1>
<table>
  <tr>
    <th>Place</th>
    <th>Opens</th>
    <th>Closes</th>
  </tr>
  <tr>
    <td>Library</td>
    <td>8 am</td>
  </tr>
  <tr>
    <td>Cafe</td>
    <td>7 am</td>
  </tr>
  <tr>
    <td>Printers</td>
    <td>8 am</td>
  </tr>
</table>`, says: 'One row is shorter than the others.' }
      ] }
  ],
  stuck: [
    'If the rest of the page turns into a link, look for a missing </a>.',
    'If a picture does not show, read src and the file name letter by letter.',
    'If a link opens the wrong place, check that the address starts with https:// and has two quote marks.'
  ],
  exit: {
    q: 'A page needs three things: steps to follow in order, the way to the timetable page, and a map. Which tags do you need?',
    options: [
      ['ul, a and img', false, 'ul makes dots. These steps have an order, so the list has to count: that is ol.'],
      ['ol, a and img', true, 'Yes. ol counts the steps, a opens the timetable page, and img shows the map.'],
      ['ol, href and src', false, 'href and src are attributes. They sit inside the a tag and the img tag and cannot work alone.'],
      ['p, h2 and img', false, 'p and h2 show words. They do not count steps, and they do not open another page.']]
  },
  design: {
    online: 'Runs as one SCORM item in Blackboard. In a blended class, pairs write alt text for the same picture on their own, compare, and post the better one to a Blackboard discussion.',
    watch: 'Many students think alt text is a label, such as the word map or the file name. The last check in Should do asks what the map tells you, so they write information and not a name.'
  }
}
