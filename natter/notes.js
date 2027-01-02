// The small print each language needs: the plain form of a word, short answers and English that differ from the usual, and a few one-off tips.

// A word as it turns up in a line, then how it goes on its own card: word | sound | meaning | a note to go with it. Left blank, it stays as it is.
// Add =meaning after the word when the same spelling means two things.
const CARDS = {
cy: `ddinas > dinas | | city | After "the" it softens: y ddinas.
orsaf > gorsaf | | station | After "the" it loses its g: yr orsaf.
gamgymeriadau > camgymeriadau | | mistakes | After "o" the first letter softens: o gamgymeriadau.
bell > pell | | far | After "hi'n" it softens: hi'n bell.
felys > melys | | sweet | After "yn" it softens: yn felys.
beswch > peswch | | a cough | After "o" it softens: o beswch.
gnau > cnau | | nuts | After "i" it softens: i gnau.
gilo > cilo | | a kilo | After "cymera i" it softens: gilo.
draffig > traffig | | traffic | After "lot o" it softens: draffig.
gwynto'n > gwynto | | to smell | Mae'n gwynto'n dda means it smells good.`,
pl: `autobusem > | | by bus | Autobus is the bus. The -em on the end means by.
dziennie > | | a day | Dzień is a day, as in dzień dobry. Dziennie means each day.
z mlekiem > | | with milk | Milk on its own is mleko.`,
tr: `paket mi > paket | | to take away | The mi only turns it into a question.
günde > | | a day | Gün is a day. Günde means in a day.
ateşiniz > | | your fever | Ateş is a fever. The ending makes it yours.`,
fr: `fruits à coque > | | tree nuts | Peanuts aren't included. They're cacahuètes.`,
it: `frutta a guscio > | | tree nuts | Peanuts aren't included. They're arachidi.`,
ja: `お持ち帰りですか > お持ち帰りで | omochikaeri de | to take away | With desu ka on the end it's the question they ask you.
まだ > | | still, not yet
左ですね > 左 | hidari | left | Right is migi.
甘いですよ > 甘い | amai | sweet
丈夫ですよ > 丈夫 | jōbu | sturdy
何=nothing > 何も | nani mo | nothing | Nani on its own means what.
行かない > 行かない？ | ikanai? | shall we go? | Said flat, with no question in it, ikanai means "not going".
ナッツと > ナッツ | nattsu | nuts | Peanuts are pīnattsu. Say both to be safe.
ピーナッツの > ピーナッツ | pīnattsu | peanuts`,
ko: `버스를 > 버스 | beoseu | bus | The little ending shows what the word is doing in the line.
목이 > 목 | mok | throat | The little ending shows what the word is doing in the line.
열이 > 열 | yeol | fever
배가 > 배 | bae | stomach
에어컨이 > 에어컨 | eeokeon | air con
가방을 > 가방 | gabang | bag
음식이 > 음식 | eumsik | food
왼쪽이요 > 왼쪽 | oenjjok | left | Right is oreunjjok.
생선이요 > 생선 | saengseon | fish
견과류하고 > 견과류 | gyeongwaryu | nuts | Peanuts are ttangkong. Say both to be safe.
주밖에 > 주 | ju | weeks | Bakke on the end means no more than that.`,
hi: `गले > गला | gala | throat | Before little words like mein and se it changes to gale.
मेवों > मेवे | meve | nuts | Peanuts are moongphali. Say both to be safe.
हफ़्तों > हफ़्ते | hafte | weeks | Before se it changes to hafton.
दरवाज़े > दरवाज़ा | darvaaza | door | Before ke it changes to darvaaze.
दो लोगों > दो लोग | do log | two people | Before ke it changes to logon.
कल > | | yesterday, or tomorrow | It's one word for both. The rest of the line tells you which.
दूर > | | far | Say doo-r. It isn't like an English door.`,
zh: `喜欢 > | | to like | There's no single word for yes. You say the verb back: like.
没有 > | | haven't, don't have | There's no single word for no. This is the one for "haven't".
东西 > | | things, food
车 > 公交车 | gōngjiāochē | bus | In the line it's just chē, which is anything with wheels.
斤 > | | half a kilo | A jīn is 500 grams. Market prices in China go by the jīn.
两 > | | two | The two you count with is èr. Two of something is liǎng.`,
sv: `fisken > | | the fish | Swedish puts "the" on the end: fisk, fisken.
stationen > | | the station | Swedish puts "the" on the end: station, stationen.`,
};
const cardsMade = {};
const cardFor = (lang, t, en) => { const m = cardsMade[lang] ??= Object.fromEntries((CARDS[lang] || '').split('\n').filter(Boolean).map(x => { const [k, v] = x.split(/ > ?/), [w, r, e, note] = v.split('|').map(y => y.trim()); return [k, { t: w, r, en: e, note }]; })); return m[`${t}=${en}`] || m[t]; };

// Short answers the usual cut gets wrong. The number is which of the learner's 24 lines in the first six places it goes with.
const CUT_OWN = {
  fr0: 'Bonjour !=hello/Un=a/café,=coffee/s\'il vous plaît.=please | Hello! A coffee, please.',
  ja3: 'カードで=Kādo de=by card/払えますか？=haraemasu ka?=can I pay | Can I pay by card?',
  ja8: '駅は=Eki wa=the station/どこですか？=doko desu ka?=where is | Where\'s the station?',
  ja10: 'どの=Dono=which/バスですか？=basu desu ka?=bus is it | Which bus?',
  ja23: 'すみません、=Sumimasen,=sorry/もう少し=mō sukoshi=a bit more/ゆっくり=yukkuri=slowly/お願いします。=onegai shimasu.=please | Sorry, a bit more slowly, please.',
  ko11: '아,=A,=oh/네.=ne.=yes/감사합니다.=Gamsahamnida.=thank you | Ah, right. Thank you.',
  ko15: '아니요,=Aniyo,=no/괜찮아요.=gwaenchanayo.=I\'m fine | No, I\'m fine.',
  zh3: '可以=Kěyǐ=can I/用=yòng=use/支付宝=Zhīfùbǎo=Alipay/吗？=ma?=(question) | Can I pay with Alipay?',
  zh8: '去=Qù=to go to/火车站=huǒchēzhàn=the train station/怎么走？=zěnme zǒu?=how do I go | How do I get to the station?',
  zh23: '不好意思，=Bù hǎoyìsi,=sorry/请说=qǐng shuō=please say it/慢一点。=màn yìdiǎn.=more slowly | Sorry, more slowly, please.',
  hi3: 'कार्ड=Card=card/चलेगा?=chalega?=will it do | Is card OK?',
  hi8: 'स्टेशन=Station=to the station/कैसे=kaise=how/जाऊँ?=jaoon?=do I go | How do I get to the station?',
  hi23: 'माफ़ कीजिए,=Maaf keejiye,=sorry/ज़रा=zara=a little/धीरे-धीरे=dheere-dheere=slowly/बोलिए।=boliye.=say it | Sorry, a little slower, please.',
  de12: 'Was=what/kosten=do they cost/die?=those | How much are those?',
};
const cutRow = (l, s) => { const [body, en] = s.split(' | '), raw = body.split('/').map(x => x.split('=')), wide = raw[0].length > 2, tight = /^(ja|zh)$/.test(l.id); return { t: raw.map(p => p[0]).join(tight ? '' : ' '), r: wide ? raw.map(p => p[1]).join(' ').replace(/[.,?]$/, '') : '', en, c: raw.map(p => ({ t: bareWord(p[0]), r: wide ? soundOf(l.id, p[1]) : '', en: p.at(-1) })) }; };

// Where a language says something a bit different, the English says so too. Line number: the English, then what the learner's asked to get across.
const EN_OWN = {
  el: { 1: ['A filter coffee with milk, please.', 'Ask for a filter coffee with milk.'] },
  it: { 1: ['A cappuccino, please.', 'Ask for a cappuccino.'] },
  pt: { 1: ['A milky coffee, please.', 'Ask for a milky coffee.'] },
  ja: { 1: ['A latte, please.', 'Ask for a latte.'], 26: ['{p1} a bag.'], 27: ['One bag, please.', 'You want one bag.'], 29: ['Mmm, delicious. Actually, two bags, please.', 'They\'re lovely. Change your mind: two bags.'], 35: ['The fish. And I\'m allergic to nuts and peanuts.', 'You ordered fish. Mention your nut and peanut allergy.'] },
  ko: { 9: ['My name\'s {n}. Nice to meet you.'], 23: ['Ah, right. Thanks for your help.'], 24: ['Welcome! What can I get you?'], 35: ['The fish. And I\'m allergic to nuts and peanuts.', 'You ordered fish. Mention your nut and peanut allergy.'] },
  hi: { 24: ['Hello! What can I get you?'], 35: ['The fish. And I\'m allergic to nuts and peanuts.', 'You ordered fish. Mention your nut and peanut allergy.'] },
  zh: { 7: ['Can I pay with Alipay?', 'You\'ve only got Alipay on your phone.'], 26: ['{p1} a jin, which is half a kilo.'] },
  fr: { 1: ['Hello! A coffee with milk, please.', 'Say hello, then ask for a coffee with milk.'], 24: ['Hello! What can I get you?'], 25: ['Hello! How much are the tomatoes?', 'Say hello, then find out what the tomatoes cost.'], 41: ['Hello, my throat hurts. Do you have anything for it?', 'Say hello. Your throat hurts. Ask for something.'] },
};

// ---------- things nobody could guess ----------
// Each is shown once, at the start of the lesson it's first any use in: where | heading | what to know | then any questions, as question / right / wrong / wrong.
// "where" is a place and the earliest lesson in it, or "any" and how many lessons they've done.
const TIPS = {
el: `cafe 3 | Plain, medium or sweet? | They'll ask how you want your coffee. Σκέτο (skéto) is no sugar, μέτριο (métrio) is medium and γλυκό (ghlikó) is sweet.
any 9 | Two ways to say "you" | Greek has a friendly "you" and a polite one. Έχεις; is for a friend and έχετε; is for a stranger, or more than one person. In shops, stick with the polite one.
way 5 | Buying a ride | On Athens buses you can tap a bank card. Anywhere else, ask the driver or look for a kiosk.
any 20 | Words change after να | After να, a lot of words swap their ending, and some change completely. Μαγειρεύω is "I cook", but "I want to cook" is θέλω να μαγειρέψω. Learn them as a pair. | Which one goes after θέλω να? / μαγειρέψω / μαγειρεύω`,
cy: `cafe 5 | The first letter moves | Welsh words sometimes change their first letter after another word. Coffi can turn up as goffi, and Caerdydd as Gaerdydd. It's the same word, so listen for the rest of it.
meet 1 | There's no single yes | Welsh answers with a word that matches the question. Dych chi'n...? (are you, do you) gets ydw. Oes...? (is there) gets oes. To say no, put nac in front: nac ydw, nac oes. | Oes llaeth? (Is there milk?) How do you say yes? / Oes / Ydw | Dych chi'n dysgu Cymraeg? (Are you learning Welsh?) How do you say yes? / Ydw / Oes | Oes car gyda chi? (Have you got a car?) How do you say no? / Nac oes / Nac ydw
any 9 | Two ways to say "you" | Ti is for friends, children and pets. Chi is for everyone else, and for more than one person. If you aren't sure, chi is always polite.`,
es: `any 9 | Two ways to say "you" | Tú is the friendly one, and in Spain you'll hear it in most shops and bars. Usted is the polite one, for older people and officials: ¿puede...? where a friend gets ¿puedes...?`,
fr: `cafe 3 | Say bonjour first | In France you say bonjour before you ask for anything, in a shop, a café or on a bus. Skip it and you'll sound rude, however good the rest is.
any 9 | Two ways to say "you" | Vous is for strangers, shops and more than one person. Tu is for friends, family and children. Start with vous and let them switch first.`,
it: `any 9 | Two ways to say "you" | Tu is for friends and children. Lei is for everyone you don't know, and it changes the word around it: scusa to a friend, scusi to a stranger.`,
de: `any 9 | Two ways to say "you" | Sie is for adults you don't know, and it always has a capital letter. Du is for friends and children, and ihr is for a group of friends. Wait to be offered du.`,
nl: `any 9 | Two ways to say "you" | Je is the friendly one, and you'll hear it almost everywhere. U is the polite one, for doctors, officials and older people.`,
pt: `cafe 3 | Ask for the right coffee | In Portugal um café is a small black espresso. Uma meia de leite is half coffee, half milk, in a cup.
any 9 | Two ways to say "you" | Tu is for friends and family. With strangers, Portuguese mostly leaves "you" out and lets the word do the work: tem is the polite "do you have", tens is the friendly one.`,
sv: `any 4 | Where's "the"? | Swedish puts "the" on the end of the word. Station is a station and stationen is the station.
any 9 | One word for "you" | Du does for everybody, strangers and doctors too. You don't need a polite version.`,
pl: `any 9 | How to be polite | Ty is for friends. With strangers, Polish uses pan for a man and pani for a woman, where we'd say "you". The lines here mostly get round it, so you're safe with either.`,
tr: `any 9 | Two ways to say "you" | Sen is for friends and children. Siz is for strangers, older people and groups. It shows on the end of the word: your fever is ateşin to a friend and ateşiniz to anyone else.`,
ja: `any 9 | Polite and casual | The lines here end in desu or masu, which is polite and safe with anyone. With friends people drop those endings, so you'll hear shorter versions at the party.
checkin 0 | Shoes and floors | Take your shoes off where you see a step up or a row of slippers. The ground floor is called the first floor, so 二階 (ni-kai) is one flight up.`,
ko: `any 9 | The polite ending | Almost every line here ends in yo. That's the polite ending, and it's safe with anyone. Close friends drop it, but wait until they do.
checkin 0 | Shoes and floors | Take your shoes off at the door in homes and many guest houses. The ground floor is called the first floor, 일 층 (il cheung).`,
zh: `cafe 3 | Paying by phone | Most places take Alipay or WeChat Pay, and you can link a foreign card to either before you go. Not every shop takes the card itself.
meet 1 | There's no single yes or no | Chinese answers with the word from the question. 喜欢吗？ (do you like it?) gets 喜欢 for yes and 不喜欢 for no. | 远吗？ yuǎn ma? (Is it far?) How do you say yes? / 远 yuǎn / 喜欢 xǐhuan
checkin 0 | Floors | The ground floor is called the first floor, so 二楼 (èr lóu) is one flight up.
hire 0 | Driving in China | A UK licence or an international permit isn't enough to drive in mainland China. You need a local licence, or a temporary one, so check before you book.`,
ar: `cafe 3 | How sweet? | With Turkish coffee they'll ask about sugar. Sada is none, mazbut is medium and ziyada is sweet.
any 2 | Egyptian, not textbook | This is how people talk in Cairo. Some of the voices were taught the formal kind, so if the sound and our spelling disagree, go with the spelling.
any 9 | Talking to a man or a woman | "You" changes with who you're talking to. Enta and ʿandak are for a man, enti and ʿandik are for a woman.`,
hi: `any 9 | Three ways to say "you" | Aap is the polite one, and it's what you'll use here. Tum is for friends. Tu is only for someone very close, and it can sound rude.`,
};
const tipsMade = {};
const tipsOf = lang => tipsMade[lang] ??= (TIPS[lang] || '').split('\n').filter(Boolean).map((row, i) => { const [at, h, p, ...qs] = row.split(' | '), [where, n] = at.split(' '); return { id: `tip-${lang}-${i}`, where, n: +n, h, p, qs: qs.map(q => { const [t, ...a] = q.split(' / '); return { q: t, a }; }) }; });

// How to read the spellings, one card for each language. Sound = how to say it.
const READING = {
el: ['We write Greek words in our letters underneath, until you know theirs.', 'gh=a soft g from the back of the throat, like a gargle/dh=th as in this. A plain th is as in thin/h=the ch in loch, a bit softer before ee and e/é=the mark shows which part to lean on: as in café'],
ar: ['Egyptian has a few sounds we don\'t. Get close and people will follow.', 'ʿ=a squeeze deep in the throat. Leave it out and you\'ll still be understood/\'=a catch, like the middle of uh-oh/kh=the ch in loch/gh=a soft gargle/h=a strong breathy h, like steaming up a window/double letters=hold them: sok-kar'],
ja: ['Japanese is easier to say than it looks. Give every beat the same weight.', 'ā ō ū=hold it for two beats. It can change the word/double letters=a tiny pause before them: chot-to/r=between an r and an l, one quick tap/desu masu=the u nearly disappears: dess, mass/wa o=small words that show what the line is about'],
zh: ['The marks over the letters are tones: the tune of the word. The same sound with another tune is another word.', 'mā=high and level, like holding a note/má=going up, like asking "what?"/mǎ=dips low, then up/mà=drops, like a firm "no!"/q=ch, with a smile/x=sh, with a smile/zh=j, with your tongue curled back/c=ts, as in cats'],
ko: ['Two of these trip everyone up.', 'eo=aw, as in saw, but shorter. It isn\'t "ee-oh"/eu=oo, with your lips spread as if you\'re smiling/ae=e, as in bed/double letters=tight and sharp, with no puff of air: kk, tt, pp/r=between an r and an l, one quick tap'],
hi: ['We\'ve spelt Hindi the way you\'d say it.', 'aa=a, as in father. A single a is short, like the u in cup/ee oo=long, as in see and food/ain ein oon=the n is in your nose. Don\'t quite finish it/kh gh th dh bh=the letter with a puff of air. Th is a breathy t, never the one in thin/door=say doo-r. It means far/main=rhymes with the French "main", not our "main". It means I/bus aray=said like "bus" and "array"'],
es: ['Spanish says nearly every letter, the same way every time.', 'j, and g before e and i=the ch in loch/z, and c before e and i=th, as in thin, in most of Spain/ll=y, as in yes/ñ=ny, as in canyon/h=silent/rr=a rolled r'],
fr: ['French drops a lot of letters at the end of words.', 'last letters=usually silent: vous is voo, trois is trwa/ou=oo. A plain u is ee, said with round lips/on an en in=the n goes in your nose/oi=wa/é=ay, without the slide at the end/r=from the back of the throat'],
it: ['Italian says every letter.', 'ch=k: che is kay/c before e and i=ch: ciao/gh=a hard g/gli=lyee, as in million/gn=ny, as in canyon/double letters=hold them: nonno'],
de: ['German is regular once you know these.', 'w=v/v=f/z=ts/ch=as in loch, or a hissed h after i and e/ei=eye. And ie is ee/ö ü=say ay or ee with round lips/ß=ss'],
cy: ['Every letter counts, and they nearly always sound the same. There are six short goes at this on the home page too.', 'dd=th, as in this/ll=put your tongue where you\'d say l, and blow/f=v. And ff is f/w=oo/u=ee in the south/ch=as in loch'],
pt: ['In Portugal people swallow the vowels they aren\'t leaning on.', 's at the end=sh/ão=ow, through your nose/nh=ny, as in canyon/lh=ly, as in million/ç=s/e at the end=hardly there'],
nl: ['Dutch looks harder than it is.', 'g, and ch=the ch in loch/ij ei=ay, close to eye/oe=oo/ui=ow, said with round lips/j=y, as in yes/uu=ee with round lips'],
sv: ['Swedish goes up and down like a tune.', 'å=aw/ä=e, as in bed/ö=er, with round lips/j=y, as in yes/k before e i y ä ö=sh: köpa/sj sk=a breathy sh, further back'],
pl: ['Polish looks frightening and then turns out to be regular. Lean on the last part but one.', 'w=v/ł=w/cz=ch. And sz is sh/ż rz=zh, as in measure/c=ts/ą ę=on and en, through your nose/ś ć ź=softer, said with a smile'],
tr: ['Turkish says every letter, one way each.', 'c=j, as in jam/ç=ch/ş=sh/ğ=silent. It makes the sound before it longer/ı=the er in butter/ö ü=er and ee, with round lips'],
};
const readingOf = lang => { const r = READING[lang]; return r && { h: 'How to read it', p: r[0], rows: r[1].split('/').map(x => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }) }; };

// Which "you" a line uses, where a language has more than one. [friendly, polite]
const YOUS = {
  fr: [/\b(tu|te|toi|ton|ta|tes)\b|\bt'/i, /\b(vous|votre|vos)\b/i], de: [/\b(du|dich|dir|dein\w*|ihr|euch)\b/, /\b(Sie|Ihnen|Ihr\w*)\b/], cy: [/\b(ti|ti'n|dy)\b/i, /\b(chi|chi'n|eich)\b/i], nl: [/\b(je|jij|jou|jouw|jullie)\b/i, /\b(u|uw)\b/i], el: [/\b(σου|σε|εσύ|εσένα)\b/i, /(^|[^\p{L}])(σας|εσείς|εσάς)(?!\p{L})/iu],
};
// "S'il vous plaît" and "plîs" aren't about who you're talking to, and a welcome isn't either.
const youOf = (lang, t) => { const y = YOUS[lang]; if (!y) return ''; const s = t.replace(/s'il (vous|te) plaît/gi, '').replace(/gyda chi|i chi/gi, 'chi'), p = y[1].test(s), f = y[0].test(s); return p && !f ? 'Said politely' : f && !p ? 'Said to a friend' : ''; };
