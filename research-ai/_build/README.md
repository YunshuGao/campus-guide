# Using generative AI in your research degree: how this module is made

A learning design sample by Yunshu Gao. No university owns it or has approved it.
It was built with AI coding tools, mainly Claude Code.

## What is in this folder

- `content.json` holds every word of the module: the four parts, the activities, the check, the plan, the sources with the passages the module relies on, and the review dates.
- `build.py` turns `content.json` into `../index.html`, `../content.js` and the SCORM 1.2 package in `../files`.
- `check.py` checks the content file and the built page.
- `test_browser.py` runs the module in Microsoft Edge with Playwright.

One level up, `module.js`, `module.css` and `course.js` are written by hand. They hold no wording. The look comes from the site's own `assets/look.css` and `assets/page.css`.

## To change the module

1. Edit `content.json`.
2. Run `python build.py`.
3. Run `python check.py`. It must end with `0 failed`.
4. Run `python test_browser.py --axe <path to axe.min.js> --scorm-api <path to scorm12.min.js of scorm-again>`. It must end with `0 failed`.
5. Commit the content file and the built files together.

Needs Python 3 with lxml and Playwright, and Microsoft Edge. axe-core and scorm-again are passed in by path and are not kept here.

## The yearly review

The next review is due in December 2027, or sooner if a source changes.

1. Open each address in `sources` and in `watch`.
2. Compare each page with the `passages` kept for it in `content.json`. A passage that has changed or gone means the sentences that quote it must change too.
3. Update `dated`, `read`, `sources_read`, `reviewed`, `next_review` and the `review` lines.
4. Rebuild, run both scripts, and update the numbers in `about.tested`.

A quotation is written in the text as `{q:source|the words}`. `check.py` fails if the words are not in a passage kept for that source.

## What the scripts hold the module to

- Every choice in every activity and in the check has its own feedback, and each question has one right answer.
- Every outcome has a part, an activity and at least one check question.
- Every source has an address, the date on the source and the date it was read.
- One h1, headings in order, a label for every box, a question for every group of choices, real buttons, and live regions for feedback.
- No em or en dashes, no exclamation marks, Australian spelling.
- No request to any other website, no cookie, and one small item in the browser's own storage.
- No sideways scroll at 320, 375, 768 and 1280 pixels wide, and no axe-core violations at those widths.
- The whole module can be done with the keyboard alone, and a reload brings the answers back.
- The SCORM 1.2 manifest passes the SCORM 1.2 schema files, and the package reports a status, a score and one line for each answer to a stand-in runtime.

## What is not done

- It has not been loaded into a learning management system.
- A research integrity expert has not reviewed the content.
- No research candidate has used it.
- It has not been tested with a screen reader.
