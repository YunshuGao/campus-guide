/* Built from _build/content.json by _build/build.py. Edit the content file, not this one. */
window.MODULE = {
 "id": "research-ai-module",
 "ui": {
  "skip": "Skip to the module",
  "noscript_head": "The activities and the check need JavaScript.",
  "noscript": "The reading, the plan and the sources work without it.",
  "by_the_end": "By the end you can:",
  "progress_title": "Your progress",
  "steps_done": "{n} of {total} steps done",
  "todo": "To do",
  "done": "Done",
  "saved_browser": "Saved in this browser.",
  "saved_course": "Saved to your course.",
  "saved_not": "This browser is not saving your answers. The module still works.",
  "saved_course_not": "Your course did not confirm the save. The module still works.",
  "part": "Part {n}: {title}",
  "sources_for_part": "Sources for this part:",
  "check_one": "Check my answer",
  "check_many": "Check my answers",
  "right": "Right.",
  "not_yet": "Not yet.",
  "again": "Choose again when you are ready.",
  "none_head": "No answer yet.",
  "none_one": "Choose one of the options, then press Check my answer.",
  "none_q": "Choose an answer, then press Check my answers again.",
  "no_group_head": "No group yet.",
  "no_group": "Choose a group for this one.",
  "sorted": "{n} of {total} are in the right group.",
  "sorted_blank": "Items with no group yet: {n}.",
  "sorted_notes": "There is a note under each one.",
  "you_chose": "You chose {given}. This one goes under {right}.",
  "result": "Your result: {n} of {total}",
  "result_blank": "Questions with no answer yet: {n}.",
  "go_back": "Go back to:",
  "then": "Then change your answers here and check again.",
  "all_right": "Every answer is right. Take your plan to your next meeting with your advisors.",
  "plan_label": "Your plan",
  "copy": "Copy the plan",
  "copied": "Copied.",
  "copy_fallback": "The plan is selected. Copy it with your keyboard.",
  "show_sent": "Show what would be reported",
  "clear": "Clear my answers in this browser",
  "sent_none": "Nothing yet. Answer an activity first.",
  "sent_status": "Status and score",
  "sent_answers": "Answers, one line each",
  "sent_cols": [
   "Item",
   "Answer",
   "Result",
   "Time"
  ],
  "sent_right": "correct",
  "sent_wrong": "wrong",
  "footer": "Last reviewed {reviewed}."
 },
 "parts": [
  {
   "id": "part1",
   "title": "Check what it tells you",
   "activity": {
    "id": "a1",
    "kind": "choice",
    "options": [
     {
      "right": false,
      "feedback": "Authors, a journal and a DOI are the layout of a reference. None of them shows that the paper exists. Check before you cite."
     },
     {
      "right": false,
      "feedback": "The answer would be another output of the same tool, so it needs the same check. Look in a place the tool did not write: your library search, the journal's own site, or doi.org."
     },
     {
      "right": true,
      "feedback": "For this reference, doi.org answers that the DOI cannot be found. Search for the title next, and if no database has it, do not cite it. When you do find a paper, read it and check that it says what the tool said. Then cite the paper you read."
     },
     {
      "right": false,
      "feedback": "The sentence now has no support. Find a real source for the claim, or take the claim out."
     }
    ]
   }
  },
  {
   "id": "part2",
   "title": "Decide what goes in",
   "activity": {
    "id": "a2",
    "kind": "sort",
    "groups": [
     {
      "id": "fine",
      "label": "Usually fine"
     },
     {
      "id": "ask",
      "label": "Check first"
     },
     {
      "id": "out",
      "label": "Keep out"
     }
    ],
    "items": [
     {
      "group": "fine",
      "why": "It is your own writing, with nothing personal or confidential in it. Your university's rule still applies, and so does saying how you used the tool, which Part 3 covers."
     },
     {
      "group": "out",
      "why": "Names and health details are personal information about your participants. The OAIC recommends that organisations do not enter personal information into publicly available generative AI tools. TEQSA's tips say that some types of information, such as sensitive patient data, should never be uploaded to commercial external platforms. The conditions of your ethics approval apply as well."
     },
     {
      "group": "ask",
      "why": "It is their work, so the decision is theirs. Ask before you put any of it into a tool."
     },
     {
      "group": "fine",
      "why": "Code with no data in it holds no personal information. Take out any passwords or access keys first. If the code belongs to a shared project, ask the others first."
     },
     {
      "group": "ask",
      "why": "The funder's rule decides. NHMRC, for one, lists the preparation of grant applications as an appropriate use, and it holds applicants accountable for errors that come from it. Read the rule of the funder you are applying to."
     },
     {
      "group": "out",
      "why": "The agreement sets who may see the data. NHMRC's principle is to assume that anything entered into one of these tools could be made public, and that would break the agreement. For a tool your university manages, ask your advisors and the partner first."
     }
    ]
   }
  },
  {
   "id": "part3",
   "title": "Say how you used it",
   "activity": {
    "id": "a3",
    "kind": "choice",
    "options": [
     {
      "right": false,
      "feedback": "Your university asks for a declaration, and structure and grammar are both uses. A short, exact statement covers it."
     },
     {
      "right": false,
      "feedback": "True, and too vague to help a reader. It leaves out which tool, what it did and where. For papers, COPE asks authors to disclose how the tool was used and which tool was used."
     },
     {
      "right": true,
      "feedback": "It names the tool, the tasks and the places, and it says who is responsible. If your university sets the wording, use its wording."
     },
     {
      "right": false,
      "feedback": "COPE's position is that AI tools cannot be listed as authors, because they cannot take responsibility for the work. Disclose the tool in the methods section, or where the journal asks for it."
     }
    ]
   }
  },
  {
   "id": "part4",
   "title": "Agree it with your advisors",
   "activity": {
    "id": "a4",
    "kind": "choice",
    "options": [
     {
      "right": false,
      "feedback": "Your university's rules apply whether or not your advisors have mentioned them. TEQSA warns that using AI against your institution's rules can result in a finding of academic misconduct. Raise it yourself."
     },
     {
      "right": false,
      "feedback": "You could, and you would still not know what your university allows or what your discipline expects. One conversation with your advisors answers both."
     },
     {
      "right": true,
      "feedback": "You bring the rule, your tools and your tasks, and you leave with something agreed that you can write down. The next section has the page."
     },
     {
      "right": false,
      "feedback": "Other candidates may be in a different discipline or under a different funder, and TEQSA notes that rules might be different in various disciplines. Check with your own advisors."
     }
    ]
   }
  }
 ],
 "plan": {
  "lines": [
   "AI use plan",
   "Candidate:",
   "Advisors:",
   "Date agreed:",
   "",
   "1. Where my university's rule is: {rule}",
   "2. Tools I plan to use: {tools}",
   "3. What I will use them for: {tasks}",
   "4. What stays out of public tools: personal information about participants, anything under a confidentiality agreement, and other people's work unless they agree.",
   "5. How I check: I confirm that each reference exists and says what the tool said, and I review every output before it goes into my work.",
   "6. My record: the date, the tool and the task, kept with my research records.",
   "7. How I say it: a statement that names the tool, the tasks and the sections, in the wording my university and each journal ask for.",
   "8. When we look at this again: at each milestone, and when a rule changes."
  ],
  "empty": "not found yet"
 },
 "check": {
  "questions": [
   {
    "part": "part1",
    "options": [
     {
      "right": true,
      "feedback": "Both checks happen in places the tool did not write."
     },
     {
      "right": false,
      "feedback": "Those are layout. They show nothing about whether the paper exists, so look it up yourself."
     },
     {
      "right": false,
      "feedback": "That answer is another output of the same tool, and it needs the same check."
     }
    ]
   },
   {
    "part": "part1",
    "options": [
     {
      "right": false,
      "feedback": "A real paper can be cited for something it does not say. Read it first."
     },
     {
      "right": true,
      "feedback": "You are accountable for what you publish, so cite what you have read."
     },
     {
      "right": false,
      "feedback": "Style can wait. Check what the paper says first."
     }
    ]
   },
   {
    "part": "part2",
    "options": [
     {
      "right": false,
      "feedback": "This is usually fine under your university's rule. One of the other options holds personal information."
     },
     {
      "right": false,
      "feedback": "Code with no data in it holds no personal information. One of the other options does."
     },
     {
      "right": true,
      "feedback": "Names make it personal information. The OAIC recommends that organisations do not enter personal information into publicly available generative AI tools."
     }
    ]
   },
   {
    "part": "part2",
    "options": [
     {
      "right": false,
      "feedback": "NHMRC's policy says the model may store, process or integrate what you enter."
     },
     {
      "right": true,
      "feedback": "That is principle P1.2 of the policy. Use it as a test for anything you are about to paste."
     },
     {
      "right": false,
      "feedback": "NHMRC's policy warns that assumptions about a model's confidentiality may become quickly invalid or outdated. Check the tool's privacy options and your university's guidelines."
     }
    ]
   },
   {
    "part": "part3",
    "options": [
     {
      "right": false,
      "feedback": "The amount of text does not change it. COPE's position is that an AI tool cannot be listed as an author."
     },
     {
      "right": false,
      "feedback": "COPE's position has no such exception: an AI tool cannot be listed as an author. Read the journal's own rule as well."
     },
     {
      "right": true,
      "feedback": "That is COPE's reason. The authors are fully responsible for the content, including the parts a tool produced."
     }
    ]
   },
   {
    "part": "part3",
    "options": [
     {
      "right": true,
      "feedback": "It says which tool, what for, where, and who checked."
     },
     {
      "right": false,
      "feedback": "A reader cannot tell which tool, what it did or where."
     },
     {
      "right": false,
      "feedback": "No statement tells a reader nothing. TEQSA's advice is to be upfront about the use of AI tools, in accordance with the policies that apply to you."
     }
    ]
   },
   {
    "part": "part4",
    "options": [
     {
      "right": false,
      "feedback": "By then you cannot change how you worked. Raise it early."
     },
     {
      "right": false,
      "feedback": "Then your first conversation about AI is also a conversation about a problem. Raise it early."
     },
     {
      "right": true,
      "feedback": "You get a plan to follow and a record to point to."
     }
    ]
   },
   {
    "part": "part4",
    "options": [
     {
      "right": false,
      "feedback": "TEQSA's advice to students says that what is allowed depends on your university or college's policies, and that rules might be different in various disciplines."
     },
     {
      "right": true,
      "feedback": "Your university's rule and your own advisors settle it for you."
     },
     {
      "right": false,
      "feedback": "That advisor approved it for that candidate, under that university's rule. Ask your own advisors."
     }
    ]
   }
  ]
 }
};
