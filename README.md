# Nursery Scroll

An endless feed of short videos about how young children think, play, eat and learn, for the Greenwood team. It comes with a feed already loaded.

## Try it on your own computer

1. Install Node from nodejs.org (version 20 or newer).
2. Open a terminal in this folder and run `STAFF_CODE=pickacode node server.mjs`
   On Windows PowerShell: `$env:STAFF_CODE="pickacode"; node server.mjs`
3. Go to http://localhost:4321

## The free version on GitHub Pages

This is how it's set up here. `.github/workflows/site.yml` puts the app online and fetches new clips every morning. To switch it on, go to Settings, then Pages, and set Source to GitHub Actions. Then open the Actions tab, pick Site and choose Run workflow.

It then looks after itself. Twice a day it checks every channel, adds new clips, drops any that have been taken down and republishes. If YouTube can't be reached, the clips already there stay up. The bottom of the menu says when it last checked. If that goes past a week, the run in the Actions tab turns red.

The link is public, and staff can't add clips on this version, because there's nowhere to save them. If you get a YouTube key, save it under Settings, Secrets and variables, Actions, as `YOUTUBE_API_KEY`.

## The full version, with team picks

It needs a host that runs Node or Docker, plus a small disk that survives restarts. There's a Dockerfile, and nothing else to install. Set these on the host:

| Setting | What it does |
| --- | --- |
| `STAFF_CODE` | The code staff type to add a clip. Leave it out and adding is switched off. |
| `DATA_DIR` | Where team picks are kept. Point it at the disk that survives restarts. |
| `YOUTUBE_API_KEY` | Optional. Lets the app search all of YouTube by topic each day. |

Once it's up, staff open the link and choose Add to Home Screen.

Anyone with the link can watch. Only people with the staff code can add clips, or remove them for everyone.

## Where the clips come from

The feed refreshes twice a day on GitHub, or once a day while `server.mjs` is running. It reads the newest Shorts from every channel in `sources.json`, and keeps the older ones, so it grows. With a YouTube key it also runs the searches in that file, half one day and half the next. Without a key the searches do nothing.

TikTok and Instagram don't let other apps search them by topic. Those clips come from links staff paste in.

To change what gets in, edit `sources.json`:

- `channels`: `keep: "all"` takes everything a channel posts. `keep: "match"` only takes titles containing one of the `mustMention` words.
- `clips`: single clips.
- `searches`: what to search YouTube for.
- `topics`: the words that sort a clip into a topic.
- `block`: a title containing any of these words is left out.
- `drop`: channels to leave out completely, including their old clips.
- `first`: channels that turn up earlier in the feed, mostly people who work with children.

Christmas, Halloween and other seasonal clips only show at that time of year.

## The cards

There's a card after every six clips. They take turns: a true or myth question from `public/cards.json`, then something to try from `public/tries.json`. Questions come back later, sooner if you got them wrong. Say you'll try something and it asks how it went a day or so on.

## YouTube key

In Google Cloud, make a project, switch on "YouTube Data API v3" and create an API key. Limit the key to that one API. Each search uses 100 units of the daily allowance, and it runs 48 a day, which is about half of YouTube's usual free 10,000.

## What to know

Clips are chosen by channel and title. Nobody has watched them all, so some will be off the mark, and advice from abroad won't always match the EYFS or your own policies. Hide takes a clip out for one person. The `block` list takes it out for everyone at the next refresh.

Likes, saved clips and quiz answers stay on each person's own phone. The app has no accounts and doesn't record who watches what. YouTube, TikTok and Instagram see their own players being used, as they would on any website.

## The Nature Walk

A separate game for children of 3 and up (little ones may need a grown-up's help), in `public/walk/`. It doesn't share anything with the feed. Once it's on the main branch it's at the same address with `/walk/` on the end. On your own computer, that's http://localhost:4321/walk/

**Not for parents yet.** It was checked twice in January 2027, and changed a lot after each one. Nobody from road safety, data protection or a forest school has looked at it yet. It needs Rich's yes before it goes on the main branch.

The aim is to help a child notice more when they're really outside. Before they go, they choose the season, the weather and what sort of hunt it is: a bird hunt, a bug hunt and so on. Then they're shown the checklist, and off they go with a grown-up always close by. The walk only goes forwards: our street, the park, the canal, the playground, the woods, then home. Each place starts at one end and has a path round to a sign at the other. Touching an animal, bug, tree, mushroom or berry fills the screen with a picture first ("What can you see?"), then its name and a short paragraph about it, which reads itself out from start to finish and ends with how to find a real one. Most things have something to do as well, like lifting the log or finding out what floats, and every one of those ends by sending them outside. They can stop at anything. If it isn't on the checklist they still get the whole page, and the last line says so kindly. Once something's been found it ticks itself off if it's on the list, stops glowing and wriggling, and has a small tick beside it for the rest of that walk. "Take me there" walks them to anything they can't find. If they get to a sign and something on the list is still behind them, it asks once if they'd like to keep looking.

On the street they never walk in the road. They stay on the pavement, holding their grown-up's hand, with the grown-up on the road side. They cross once, at the far end, and come back along the other side. Some walks it's at the lights, on the green man, and some walks it's a zebra. Either way they stop, look both ways and wait until everything in sight has stopped. Near water they hold hands too. The rules are in `road.js`.

Our nursery is one of the buildings on the street, right where the walk starts. The sign is the real logo (`sign.png`). `scenery.js` draws the building and `world.js` hangs the sign.

There are no points, prizes or streaks. It gets dark after 15 minutes and they go home. It's always getting dark by the time they reach the woods, because that's where the owl, the badger and the other evening animals live. A grown-up can choose 20, or add 10 more for a child who needs longer. There's one walk a day unless a grown-up starts another. Any list can be printed to take outside, from the last page of the walk or the For grown-ups page.

The music is off to start with. If it's turned on, the child's footsteps play it. The tunes are by Bach, Pachelbel and Satie, all out of copyright, and the piano is made in code.

- `finds.js` has all the names, the paragraph for each find and where to look outside, and `words.js` most of the other spoken lines. Change the wording there. What's said during an activity is in `closer.js` and `more.js`.
- `kinds.js` and `lists.js` have the hunting lists, and `places.js` the five places: what's in each, the order they come in, and the path through each one.
- It's made to look like a hand-cut block print. `palette.js` does that: it has the 32 inks, and turns every curve into knife cuts. Every drawing goes through it, so a new one will match.
- The lettering is ours too. `tools/walk-font/cut.py` draws every letter and makes the three files in `fonts/`. It needs Python with fonttools, brotli and shapely: `python tools/walk-font/cut.py public/walk/fonts`.
- `art.js`, `art2.js` and `art3.js` have the drawings, `scenery.js` the trees and houses, `child.js` the eight children and their grown-up, `closer.js` and `more.js` the 42 activities, `sound.js` the sounds and music, `world.js` draws the places and `main.js` does the rest.
- Each creature lives in only one place on any walk, so nobody meets the same blackbird twice (`homes` in `world.js` picks which, and gives the park the most).
- What turns up, and where, follows the real month and the weather. `out.js` has the months and the weather for every find, `places.js` the spots and patches where each one can be in different weather (`plan` in `world.js` shuffles them for every walk and spreads them out), and `sky.js` works out what sort of day it is. The sources are in `tools/walk-weather/sources.md`. They were read as search results, so somebody who knows their wildlife should check them.
- The child can pick any season. The real one is already chosen. Everybody leaves footprints when it's frosty or snowy.
- There are seven sorts of day: sunny, cloudy, rainy, windy, frosty, snowy and foggy. Today's weather is the one already chosen, and the child can pick another before they set off, as long as you'd get it at that time of year.
- Today's weather comes from `weather.json`, which the daily job makes from a MET Norway forecast for 52 places around the UK. Location is off until a grown-up turns it on in the settings. Then the device picks the nearest place from that file by itself, so where the child is never leaves the device and isn't saved. Without a yes, it's the weather most of the UK is having.
- **The forecast isn't switched on yet.** The weather service wants a way to get in touch with whoever uses it. In the repository's settings, add a variable called `WALK_WEATHER_CONTACT` with the game's web address or an email address in it. It's sent to MET Norway with each request. Until then the game uses weather that's usual for the month. It's been tested on made-up forecasts, never on a live one. If fewer than 45 of the places come back, the last good forecast stays up, and the job fails out loud if that's more than a day old.
- The For grown-ups page is open to anyone. The settings are behind a sum: how long a walk lasts, sound, music, a still picture and the weather where you are.
- Words matter here. They should be true and make a child want to look, so it's muddy and never dirty, and nothing's creepy. When a child has seen a real one they pick from four words that are all true of it. Those are in `fits`, near the end of `finds.js`, and the little pictures for them are in `signs.js`. "Poisonous" stays, because it keeps them safe.
- It's made for a phone or tablet first: drag a finger to walk, or tap where you want to go. A keyboard works for everything too (arrow keys, Enter and space), but the game only mentions it once a key is pressed. It hasn't been tested with real children, a screen reader, a switch or eye gaze.
- The voice is recorded in advance, in `voice/`, so it sounds the same on every device. Each find's page has one file, and `voice.js` says where each line starts in it. It's made with Kokoro, a free computer voice (Apache 2.0 licence). If you change any spoken words, run `tools/walk-voice/record.sh` and it records the lines that are missing. Until you do, the new line is silent. To change the voice itself, edit the top of `tools/walk-voice/record.py` and run it with `--all`.
- There are no accounts or adverts. The notebook and settings are saved in the browser and the game doesn't send them anywhere. Whoever hosts the page can still see the internet address of any device that opens it, as with any website. The For grown-ups page says so.
