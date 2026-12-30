# Greenwood Clips

An endless feed of short videos about how young children think, play, eat and learn, for the Greenwood team. It comes with a feed already loaded.

## Try it on your own computer

1. Install Node from nodejs.org (version 20 or newer).
2. Open a terminal in this folder and run `STAFF_CODE=pickacode node server.mjs`
   On Windows PowerShell: `$env:STAFF_CODE="pickacode"; node server.mjs`
3. Go to http://localhost:4321

## The free version on GitHub Pages

This is how it's set up here. `.github/workflows/site.yml` puts the app online and fetches new clips every morning. To switch it on, go to Settings, then Pages, and set Source to GitHub Actions. Then open the Actions tab, pick Site and choose Run workflow.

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

The feed refreshes once a day while the app is running. It reads the newest Shorts from every channel in `sources.json`, and keeps the older ones, so it grows. With a YouTube key it also runs every search in that file.

TikTok and Instagram don't let other apps search them by topic. Those clips come from links staff paste in.

To change what gets in, edit `sources.json`:

- `channels`: `keep: "all"` takes everything a channel posts. `keep: "match"` only takes titles containing one of the `mustMention` words.
- `clips`: single clips.
- `searches`: what to search YouTube for.
- `topics`: the words that sort a clip into a topic.
- `block`: a title containing any of these words is left out.

## YouTube key

In Google Cloud, make a project, switch on "YouTube Data API v3" and create an API key. Limit the key to that one API. Each search uses 100 units of the daily allowance, and there are about 40 searches, so check your project's quota page.

## What to know

Clips are chosen by channel and title. Nobody has watched them all, so some will be off the mark, and advice from abroad won't always match the EYFS or your own policies. Hide takes a clip out for one person. The `block` list takes it out for everyone at the next refresh.

Likes, saved clips and quiz answers stay on each person's own phone. The app has no accounts and doesn't record who watches what. YouTube, TikTok and Instagram see their own players being used, as they would on any website.
