# Natter

A language app in 15 languages for getting by in real conversations. Original name, characters and lesson format. It's separate from Nursery Scroll and isn't part of the site that repo publishes.

It assumes you know nothing. A slider on the first screen lets you say otherwise, and moves your starting point.

Each place (a café, a party, a street corner and so on) is seven short lessons: two of single words, two that join those words into your own lines, one on what the other person will ask, one that runs the whole conversation, then an open chat with no script. A new word is always picture and meaning first, then picking the right one, then saying it. Lines show what every word means underneath. Whatever you get wrong comes back at the end of the lesson, and again the next day.

A coach reads what you missed, how long you took and where you asked for help, then adjusts. Sound and talking switch off separately: with talking off you pick or build your answers, with sound off everything is written out.

- `langs.js`: the six places and every phrase. Add a language by copying a block: 48 scene lines, then 7 for when you're stuck.
- `words.js`: what each word in those lines means, which words each place teaches, and the small pictures.
- `cast.js`: the characters and backdrops, drawn in SVG.
- `style.css`: the look and all the animation.
- `app.js`: lessons, speech, the coach and saved progress.

It runs as a claude.ai artifact, which is where the open chat, the coach and Claude's voice come from. Opened anywhere else, the lessons still work but those don't.

The phrases and word meanings were written by Claude and haven't been checked by native speakers.
