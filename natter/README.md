# Natter

A language app in 16 languages for getting by in real conversations. Original name, characters and lesson format. It's separate from Nursery Scroll.

It assumes you know nothing. A slider on the first screen lets you say otherwise, and moves your starting point.

Pick any of the 16 first; none is assumed. Every language has 37 places (Welsh has one more, for getting people to speak it with you). They follow the same plan, with the food, prices and customs of each country. Each place is five levels. They're meant to go in this order, but nothing's locked, so you can open any of them:

1. Words: two or three at a time, meaning first, then picking the right one, then saying it.
2. Short answers: the least you can say back, taught with the question that prompts it.
3. Full lines: the short answer grown into the whole thing, one line a lesson.
4. Their side: what the other person asks.
5. Real conversation: the whole thing, then an open chat with no script.

Greek and Welsh go on from there to fluent, in four more stages with 44 units each. `COURSE.md` explains the stages. A unit teaches one pattern ("I want to...", "if I'd known...") in the same five levels: three lines side by side, then swapping a bit, then saying things with nothing to copy, then listening and a short story, then a conversation. Each stage ends with a test you pass on two different days. Greek also has six short lessons on the letters, and Welsh has them on its sounds.

The first lesson of all ends with someone asking what you'd like and you ordering a coffee. "I don't understand" and "More slowly, please" come in the lessons after that. Once the first place is done, a short set on numbers and prices comes next: one to ten, the tens, the bigger ones, then picking out a price you've only heard.

Things nobody could guess (the politeness words, two ways to say "you", how to read our spelling) get one short card each, the first time they matter. They're all kept under a link at the top of the home page.

What you say is marked on its meaning first and its spelling second. A good answer that isn't the one you were taught counts, and a wrong word that turns the meaning round doesn't, however close it sounds.

A new word is always met on its own before it turns up in a line. The exceptions are the tiny words in that first coffee order, which are explained on the spot. Whatever you get wrong comes back at the end of the lesson and again the next day. Each day starts with a short warm-up of older words that are due. A level is ticked once you know it: if more than one thing slipped, you go over those first. You can tick any level off by hand if you know it already, and untick it if you want it back.

Right answers earn points, more for saying it out loud and far less on a second go. There's a daily goal you choose at the start, a streak that forgives one missed day in seven (and only counts a day when you finish something), ranks (which need finished places as well as points), and a suitcase sticker for each finished place. Sounds and phone buzzing each have a switch in Settings.

Leave a lesson half way and it waits for you, one for each language. Tests don't, so it asks before you leave one. The web app can also put a daily reminder in your phone's calendar.

A coach reads what you missed, how long you took and where you asked for help, then adjusts. Sound and talking switch off separately: with talking off you pick or build your answers, with sound off everything is written out. On the web app, listening goes to Natter's own server. On claude.ai it tries the browser first, then Claude's dictation, then a box for the keyboard's own microphone, which is all the Claude phone app allows.

- `COURSE.md`: the five stages, and what's still to do.
- `SETUP.md`: instructions to send to people, and how to put the web app online.
- `course/`: stages 2 to 5 for Greek and Welsh, the letters, the stage tests, and `check.mjs`, which checks a file before it goes in.
- `server/`: the web app's server. It speaks and listens in all 16 languages by itself, holds no keys and keeps nothing.
- `advert/`: the advert (video, poster, the page they're made from, the voices, and the script that mixes the sound). The voices are computer ones made with free tools: Kokoro (Apache 2.0) for everything but French, which is Piper (trained on SIWIS, CC BY 4.0, so credit it if the advert is posted).
- `langs.js`: the six main places in every language. Add a language by copying a block: 48 scene lines, then 7 for when you're stuck.
- `voices/`: recordings of every line and word, one file per place, with a list of where each clip starts. Greek, Welsh and Spanish so far. They're needed because the Claude iPhone app won't play a phone's own voice. Made with Supertonic 3, and Piper for Welsh; the scripts are in `voices/make/`.
- `places/`: the other 31 places, one file per language, fetched when that language is opened. `places.js` reads them and explains the format.
- `mark.js`: decides whether what you said means the right thing.
- `replies.js`: what the other person says on a second go, when a line changes or they answer your question.
- `numbers.js`: the numbers and the prices in every language.
- `notes.js`: the cards, the guide to reading our spelling, and words whose meaning needs saying differently.
- `words.js`: what each word in those lines means, which words each place teaches, the short answers outside Greek, and the small pictures.
- `greek.js`: the 31 extra Greek places, the Greek short answers, and how the places are grouped.
- `cast.js`: the characters and backdrops, drawn in SVG.
- `style.css`: the look and all the animation.
- `app.js`: lessons, levels, rewards, speech, the coach and saved progress.

There are two versions, made from the same files:

- On claude.ai, as an artifact, where Claude's features use the account of whoever's signed in.
- As a web app anyone can open from a link and add to their home screen. `server/` runs it and `Dockerfile` packs it up. All the lessons, voices and listening are free to use. The coach, open chats and made-to-order lessons need your own Claude account, linked with a key that stays on your phone and goes straight to Anthropic. Progress stays on the phone too, and Settings has a way to copy it to another. `site/` holds what's different from the claude.ai version, and `sw.js` keeps a copy on the phone so lessons open without internet.

To run it here: `sh server/models.sh server/models`, `npm ci` in `server/` and `server/welsh/`, `node site/build.mjs server/app`, then `node server/server.mjs`.

The web app speaks with Supertonic 3, Kokoro (Chinese) and Piper (Welsh), and listens with Parakeet v3, Whisper, SenseVoice and Omnilingual ASR, all run with sherpa-onnx. In tests with computer voices it heard the nine European languages, Turkish, Chinese, Japanese and Korean well, and was rougher in Arabic, Hindi and Welsh.

Licences: Supertonic's code is MIT, and the model card has its own terms. Kokoro, Omnilingual ASR and sherpa-onnx are Apache 2.0, Whisper is MIT, Parakeet is NVIDIA's under CC BY 4.0 (credited in Settings), and SenseVoice has FunASR's own model licence. The Welsh voice's card points to Bangor University's recordings for its terms, which I couldn't open to check.

The phrases and word meanings were written by Claude and haven't been checked by native speakers.
