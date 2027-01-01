# Natter

A language app in 16 languages for getting by in real conversations. Original name, characters and lesson format. It's separate from Nursery Scroll, but goes out on the same website, at `/natter/`.

It assumes you know nothing. A slider on the first screen lets you say otherwise, and moves your starting point.

Pick any of the 16 first; none is assumed. Every language has 37 places. They follow the same plan, with the food, prices and customs of each country. Each place is five levels, ticked off in order:

1. Words: two or three at a time, meaning first, then picking the right one, then saying it.
2. Short answers: the least you can say back, taught with the question that prompts it.
3. Full lines: the short answer grown into the whole thing, one line a lesson.
4. Their side: what the other person asks.
5. Real conversation: the whole thing, then an open chat with no script.

A new word is always met on its own before it turns up in a line. Whatever you get wrong comes back at the end of the lesson and again the next day. Each day starts with a short warm-up of older words that are due. A level is ticked once you know it: if more than one thing slipped, you go over those first. If you know a level already, you can tick it off by hand.

Right answers earn points, more for saying it out loud and far less on a second go. There's a daily goal, a streak that forgives one missed day in seven, ranks (which need finished places as well as points), and a suitcase sticker for each finished place. Sounds and phone buzzing each have a switch in Settings.

A coach reads what you missed, how long you took and where you asked for help, then adjusts. Sound and talking switch off separately: with talking off you pick or build your answers, with sound off everything is written out. Listening tries the browser first, then Claude's dictation, then a box for the keyboard's own microphone, which is all the Claude phone app allows.

- `GREEK-PATH.md`: the plan for taking Greek from here to fluent.
- `advert/`: the advert (video, poster, the page they're made from, the voices, and the script that mixes the sound). The voices are computer ones made with free tools: Kokoro (Apache 2.0) for everything but French, which is Piper (trained on SIWIS, CC BY 4.0, so credit it if the advert is posted).
- `langs.js`: the six main places in every language. Add a language by copying a block: 48 scene lines, then 7 for when you're stuck.
- `voices/`: recordings of every line and word, one file per place, with a list of where each clip starts. Greek so far. They're needed because the Claude iPhone app won't play a phone's own voice. Made with Supertonic 3 (MIT); the scripts are in `voices/make/`.
- `places/`: the other 31 places, one file per language, fetched when that language is opened. `places.js` reads them and explains the format.
- `words.js`: what each word in those lines means, which words each place teaches, the short answers outside Greek, and the small pictures.
- `greek.js`: the 31 extra Greek places, the Greek short answers, and how the places are grouped.
- `cast.js`: the characters and backdrops, drawn in SVG.
- `style.css`: the look and all the animation.
- `app.js`: lessons, levels, rewards, speech, the coach and saved progress.

There are two versions, made from the same files:

- On claude.ai, as an artifact. This has the open chat, the coach, lessons written for your own situation and Claude's voice.
- As an app to add to a phone's home screen, made by `node natter/site/build.mjs <folder>`. It works without internet and keeps progress on that phone. Level 5 ends with the whole conversation, "What to work on" takes the coach's place, and there are no Claude features. `site/` holds what's different: the add-to-phone note, the icons, the fonts (SIL Open Font License) and `sw.js`, which keeps the copy on the phone.

The phrases and word meanings were written by Claude and haven't been checked by native speakers.
