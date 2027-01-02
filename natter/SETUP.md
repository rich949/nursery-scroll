# Setting up Natter

## To send to people

Natter teaches you to hold a conversation in another language. It's free. It should work on an iPhone with iOS 15.4 or newer (that's an iPhone 6s or later, once it's updated) and on an Android phone with Chrome 97 or newer, so most phones that have been updated since 2022.

Getting it on your phone:

1. Open the link I sent you, in Safari on an iPhone or Chrome on Android.
2. On an iPhone, tap the share button, then Add to Home Screen. On Android, open the menu, then Add to Home screen or Install app.
3. Open it from the new icon and pick your language.
4. Turn your ringer on and the volume up. The first time you tap the microphone, say yes when it asks.

That gets you every lesson, all the voices and the microphone. The voices and the microphone need internet.

If you'd like the extras as well (a coach who plans around your mistakes, chats with no script, and lessons made for whatever you've got coming up), you can link your own Claude account. You pay Anthropic for what you use, and it costs nothing if you don't bother.

1. Go to platform.claude.com and make an account. It's separate from the Claude app, and a Pro or Max plan doesn't cover it.
2. In Billing, buy a little credit. Leave auto-reload off and it stops when the credit runs out, so you can't get a surprise bill.
3. In API keys, make a key called Natter and copy it. You only see it once.
4. In Natter, open Settings, tap Link your Claude and paste it in.

Treat the key like a password: don't send it to anyone. It stays on your phone and only ever goes to Claude. If you lose your phone, delete the key on the same page and it stops working.

If you want a nudge each day, open Settings, pick a time and add the reminder to your calendar.

Your progress is kept on your phone. To move it to a new one, open Settings and tap Move your progress.

## To put it online

It needs a Google Cloud account with billing switched on. Open Google Cloud Shell, make sure the right project is picked at the top, and paste these in:

    git clone --depth 1 -b claude/adoring-curie-oy0uim https://github.com/rich949/nursery-scroll
    sh nursery-scroll/natter/server/deploy.sh

Cloud Shell may ask you to authorise it. The first go is slow, because it fetches about 1.9 GB of voices and listeners. Leave the tab open. At the end it prints the address.

To put a newer version up at the same address:

    git -C nursery-scroll pull
    sh nursery-scroll/natter/server/deploy.sh

To take it down, delete the service called natter in Cloud Run.

Nobody using it means nothing running. At most two copies run at once. Set a budget alert in Google Cloud Billing anyway: it emails you, but it doesn't stop anything.
