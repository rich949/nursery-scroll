# How the later stages are written

Stage 1 is the 37 places. Stages 2 to 5 live here, one file per language and stage: `el2.js`, `el3.js`, `cy2.js` and so on. Each file is a list of units inside one `addStage('el2', ...)`, and `course.js` reads them. `node natter/course/check.mjs el2` checks one.

One unit, with every part in this order:

```
@el2-want
title: Say what you want to do
can: say what you want to do, not just what you want to have
who: Ring
back: cafe
role: a friend who's planning a day out with you
goals: Say what you want to do/Ask what they want to do/Agree on one thing
twist: They can't stay out late, so the plan has to change.
idea: Put θέλω να in front of something you do and you've said you want to do it. Only the bit after να changes.
hear: (only if you need it) Another way you'll hear people say it. Shown on the same card as the idea.
kick: (only if you need it) A few words above the three lines, when they aren't ones you'd say out loud.
want: Say you want to go to the sea./Ask if they want to eat there./...one for each of your four lines
# πάω=go
# φάω=eat
(8 words in all)
= Θέλω να=I want to/πάω=go/στη θάλασσα.=to the sea | I want to go to the sea.
(3 lines that show the pattern side by side)
+ Θέλω να=I want to/κοιμηθώ.=sleep | I want to sleep.
(6 lines with one or two bits swapped)
? Say you want to go home. | Θέλω να πάω σπίτι. | I want to go home.
(4 things to say with nothing to copy. Add another way of saying it after a fourth `|` and that counts as well.)
> Τι=what/θέλεις να=do you want to/κάνουμε=we do/σήμερα;=today | What do you want to do today?
(8 lines of conversation: them, you, them, you...)
% Η Μαρία=Maria/θέλει να=wants to/μάθει=learn/ελληνικά.=Greek | Maria wants to learn Greek.
(6 to 10 lines of one story, told by one person)
& What does Maria want to learn? / Greek / Cooking / To drive
(3 questions on the story: the right answer comes first, then two wrong ones)
```

Rules the checker enforces:

- `text=meaning` pieces, split by `/`, then ` | ` and the whole line in English. Pieces joined with spaces must read as the finished line, so punctuation stays on the piece it belongs to. Never use `/`, `=` or `|` for anything else. Keep each piece to one word or a group that only makes sense together, with a meaning of one to four words. Write `(the)`-style notes in brackets if a word has no English of its own.
- `#` words: 8, in their everyday dictionary or first-person form, and each must turn up (in some form) in the unit's lines or story. No word is taught twice in a language.
- `who` is one of Bun Olive Fizz Milo Ring Bea Zip Skip Kiki Penny Hettie Fern Sunny Lumo Dot Moka Bun Toot. `back` is one of cafe meet way market table chemist taverna harbour road hotel shop home beach bar bakery.
- `idea` is at most 45 words of plain English for somebody who hates grammar. No grammar terms (no "subjunctive", "aorist", "mutation", "conjugate", "tense", "noun", "verb"). Say what to do and what it gets you.
- No dashes as punctuation anywhere (no em or en dash), no emoji, straight quotes, British English. Don't use: delve, crucial, key (as an adjective), vital, robust, seamless, navigate, elevate, enhance, unlock, empower.
- `title` is 2 to 6 words, sentence case. `can` finishes "You can ...".

Rules only a person can check:

- It has to be how people really talk, standard modern spoken language, no textbook lines. Every line must be correct. If you aren't sure of a form, use one you are sure of.
- Use what earlier units taught, again and again. At least a third of the sentences should reuse patterns from earlier units in the same stage or the stage before. Words from stage 1 (cafés, shops, travel, family, work, weather, health, plans) are fair game.
- One new pattern a unit. If a line needs a pattern that comes later, change the line.
- Talk about ordinary adult life: work, money, children, neighbours, the doctor, plans going wrong, what you think of something.
- Line length: stage 2 is 3 to 9 words; stage 3 up to 14; stage 4 up to 18; stage 5 as long as people really go on for, up to 24.
- The four `?` answers and your four lines in the conversation must be things an English speaker would truly want to say. In the conversation, your lines answer what they just said.
- The story is a little story with something happening in it, not a list of sentences.
