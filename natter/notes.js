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
