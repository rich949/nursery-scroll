# Natter

A speaking-first language app in 15 languages. Original name, characters and lesson format. It's separate from Nursery Scroll and isn't part of the site that repo publishes.

Each situation goes: watch it, say your lines, reply without the words (twice, quicker the second time), then an open chat with a character. A coach reads what you missed, how long you took and where you asked for help, then plans the next session.

Sound and talking switch off separately. With talking off you choose or build your replies; with sound off everything is written out.

- `langs.js`: the six situations and every phrase. Add a language by copying a block: 48 scene lines, then 7 for when you're stuck.
- `cast.js`: the characters and backdrops, drawn in SVG.
- `style.css`: the look and all the animation.
- `app.js`: lessons, speech, the coach and saved progress.

It runs as a claude.ai artifact, which is where the open chat, the coach and Claude's voice come from. Opened anywhere else, the scenes and phrases still work but those don't.

The phrases were written by Claude and haven't been checked by native speakers.
