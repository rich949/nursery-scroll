PLACES.hi = `
@bakery
want: Ask for a veg puff and some bread./You want brown. Check it's fresh./Ask for it sliced./You'd like something sweet. Ask what's good.
twist: The veg puffs have sold out, so suggest a paneer one.
नमस्ते!=Namaste!=hello/क्या=Kya=what/दूँ=doon=shall I give/आपको?=aapko?=you | Hello! What can I get you?
एक=Ek=a/*वेज पफ़=veg puff=veg puff/और=aur=and/एक=ek=a/*ब्रेड=bread=bread/दीजिए।=deejiye.=please give me | A veg puff and a loaf of bread, please.
व्हाइट=White=white/ब्रेड=bread=bread/या=ya=or/ब्राउन?=brown?=brown
*ब्राउन।=Brown.=brown/*ताज़ी=Taazi=fresh/है ना?=hai na?=isn't it | Brown. It's fresh, isn't it?
अभी-अभी=Abhi-abhi=just now/*ओवन से=oven se=from the oven/निकली है।=nikli hai.=it came out
बढ़िया।=Badhiya.=great/*स्लाइस करके=Slice karke=sliced/दे दीजिए।=de deejiye.=please give it | Great. Sliced, please.
*और कुछ=Aur kuchh=anything else/चाहिए?=chaahiye?=do you need
कुछ=Kuchh=something/*मीठा।=meetha.=sweet/क्या=Kya=what/अच्छा है?=achchha hai?=is good | Something sweet. What's good?
>एक=Ek=a/ब्रेड=bread=bread/दीजिए।=deejiye.=please give me
>ब्राउन=Brown=brown/दीजिए।=deejiye.=please give me
>स्लाइस करके=Slice karke=sliced/दीजिए।=deejiye.=please give it
>कुछ=Kuchh=something/मीठा।=meetha.=sweet

@taverna
can: get a table at a restaurant
role: a busy waiter at a restaurant by a lake
want: You haven't booked. Ask for a table for two./Outside, near the lake if possible./No problem, you'll wait./Great. Ask to see the menu.
नमस्ते!=Namaste!=hello/आपकी=Aapki=your/बुकिंग=booking=booking/है?=hai?=is there | Hello! Do you have a booking?
नहीं।=Nahin.=no/*दो लोगों=Do logon=two people/के लिए=ke liye=for/*टेबल=table=table/मिलेगी?=milegi?=can we get | No. Can we get a table for two?
अंदर=Andar=inside/या=ya=or/बाहर?=baahar?=outside
*बाहर,=Baahar,=outside/हो सके तो=ho sake to=if possible/*झील=jheel=lake/के पास।=ke paas.=near | Outside, near the lake if possible.
दस=Das=ten/मिनट=minute=minutes/लगेंगे।=lagenge.=it will take/चलेगा?=Chalega?=is that OK | It'll take ten minutes. Is that OK?
*कोई बात नहीं,=Koi baat nahin,=no problem/हम=hum=we/*इंतज़ार=intazaar=waiting/कर लेंगे।=kar lenge.=will do
आपकी=Aapki=your/टेबल=table=table/*तैयार है।=taiyaar hai.=is ready/आइए!=Aaiye!=come | Your table's ready. This way!
बढ़िया!=Badhiya!=great/ज़रा=Zara=just/*मेन्यू=menu=menu/दिखाइए।=dikhaiye.=please show us | Great! Could you show us the menu?
>दो लोगों=Do logon=two people/के लिए=ke liye=for/टेबल।=table.=table
>बाहर,=Baahar,=outside/प्लीज़।=please.=please
>कोई बात नहीं।=Koi baat nahin.=no problem
>मेन्यू=Menu=menu/दीजिए।=deejiye.=please give me

@order
goals: Order a starter/Ask what's special today/Order a drink
twist: The palak paneer has just run out, so offer the dal makhani.
want: First, order a tomato soup./Ask what's special today./Say you'll have that, and two rotis./Order a sweet lassi.
जी,=Ji,=yes/क्या=kya=what/लेंगे=lenge=will have/आप?=aap?=you | Yes, what will you have?
*पहले=Pehle=first/एक=ek=a/टमाटर का=tamaatar ka=tomato/*सूप=soup=soup/दीजिए।=deejiye.=please give me | First, a tomato soup, please.
और=Aur=and/खाने में?=khaane mein?=to eat | And for the main course?
*आज=Aaj=today/*खास=khaas=special/क्या है?=kya hai?=what is | What's special today?
हमारा=Hamaara=our/*पालक पनीर=paalak paneer=spinach with paneer/बहुत=bahut=very/अच्छा है।=achchha hai.=is good | Our palak paneer is very good.
बढ़िया,=Badhiya,=great/*वही=vahi=that one/दीजिए,=deejiye,=please give me/और=aur=and/दो=do=two/*रोटी।=roti.=rotis | Great, I'll have that, and two rotis.
और=Aur=and/पीने में?=peene mein?=to drink | And to drink?
एक=Ek=a/मीठी=meethi=sweet/*लस्सी=lassi=lassi/दीजिए।=deejiye.=please give me | A sweet lassi, please.
>एक=Ek=a/सूप=soup=soup/दीजिए।=deejiye.=please give me | A soup, please.
>खास=Khaas=special/क्या है?=kya hai?=what is | What's special?
>वही=Vahi=that one/दीजिए।=deejiye.=please give me | That one, please.
>एक=Ek=a/लस्सी।=lassi.=lassi | A lassi.

@menu
want: Ask what this dish is./Ask if it has nuts in it./You're vegetarian. Ask what would be good./Say great, you'll try that one.
मेन्यू=Menu=menu/के बारे में=ke baare mein=about/कुछ=kuchh=anything/पूछना है?=poochhna hai?=do you want to ask | Would you like to ask anything about the menu?
हाँ,=Haan,=yes/यह=yeh=this/*डिश=dish=dish/क्या है?=kya hai?=what is | Yes, what is this dish?
इसमें=Ismein=in this/*बैंगन,=baingan,=aubergine/टमाटर=tamaatar=tomato/और=aur=and/मसाले=masaale=spices/हैं।=hain.=there are | It has aubergine, tomato and spices.
इसमें=Ismein=in this/*मेवे=meve=nuts/हैं?=hain?=are there
नहीं,=Nahin,=no/बस=bus=just/*लहसुन=lehsun=garlic/और=aur=and/*हरा धनिया।=hara dhaniya.=fresh coriander | No, just garlic and fresh coriander.
मैं=Main=I/*वेजिटेरियन=vegetarian=vegetarian/हूँ।=hoon.=am/क्या=Kya=what/अच्छा रहेगा?=achchha rahega?=would be good | I'm vegetarian. What would be good?
*दाल=Daal=dal/मखनी=makhani=buttery/लीजिए।=leejiye.=have/सबको=Sabko=everyone/पसंद है।=pasand hai.=likes it | Have the dal makhani. Everyone likes it.
बढ़िया,=Badhiya,=great/यही=yahi=this one/*ट्राई करते हैं।=try karte hain.=let's try | Great, let's try that one.
>यह=Yeh=this/क्या है?=kya hai?=what is
>मेवे=Meve=nuts/हैं?=hain?=are there | Are there nuts?
>मैं=Main=I/वेजिटेरियन=vegetarian=vegetarian/हूँ।=hoon.=am | I'm vegetarian.
>यही=Yahi=this one/दीजिए।=deejiye.=please give me | This one, please.

@bar
want: Order two beers./One small, one large./Yes, and a bottle of water with no ice./Now. Then say cheers.
नमस्ते!=Namaste!=hello/क्या=Kya=what/पिएँगे=piyenge=will drink/आप?=aap?=you | Hello! What are you drinking?
दो=Do=two/*बीयर=beer=beers/दीजिए।=deejiye.=please give me
छोटी=Chhoti=small/या=ya=or/बड़ी?=badi?=large
एक=Ek=one/*छोटी,=chhoti,=small/एक=ek=one/*बड़ी।=badi.=large | One small, one large.
*गिलास=Gilaas=glasses/भी=bhi=too/दूँ?=doon?=shall I give | Would you like glasses too?
हाँ,=Haan,=yes/और=aur=and/एक बोतल=ek botal=a bottle of/पानी,=paani,=water/*बिना बर्फ़ के।=bina barf ke.=without ice | Yes, and a bottle of water, no ice.
पेमेंट=Payment=payment/अभी=abhi=now/करेंगे=karenge=will you make/या=ya=or/*बाद में?=baad mein?=later | Will you pay now or later?
*अभी।=Abhi.=now/*चीयर्स!=Cheers!=cheers
>दो=Do=two/बीयर।=beer.=beers
>छोटी=Chhoti=small/दीजिए।=deejiye.=please give me | Small ones, please.
>हाँ,=Haan,=yes/प्लीज़।=please.=please
>अभी।=Abhi.=now

@souvlaki
title: Get a kathi roll
can: order a kathi roll your way
role: a fast-talking kathi roll seller with a queue, who uses the polite aap with customers
twist: The chicken needs five more minutes, so offer paneer straight away.
want: Two chicken rolls./No onion, but extra chutney./Yes, and a bit of lemon too./Ask for them packed. Ask how much it is.
हाँ जी,=Haan ji,=yes/क्या=kya=what/दूँ?=doon?=shall I give | Yes, what can I get you?
दो=Do=two/*चिकन=chicken=chicken/रोल=roll=rolls/दीजिए।=deejiye.=please give me | Two chicken rolls, please.
*सब कुछ=Sab kuchh=everything/डाल दूँ?=daal doon?=shall I put in | Shall I put everything in?
*प्याज़=Pyaaz=onion/*मत डालिए,=mat daaliye,=don't put in/लेकिन=lekin=but/*चटनी=chutney=chutney/ज़्यादा।=zyaada.=extra | No onion, but extra chutney.
*अंडा=Anda=egg/भी=bhi=too/डालूँ?=daaloon?=shall I put in | Shall I put egg in too?
हाँ,=Haan,=yes/और=aur=and/थोड़ा=thoda=a bit of/*नींबू=neemboo=lemon/भी।=bhi.=too | Yes, and a bit of lemon too.
यहीं=Yaheen=right here/खाएँगे=khaenge=will you eat/या=ya=or/पैक=pack=pack/कर दूँ?=kar doon?=shall I do | Will you eat here or shall I pack them?
पैक=Pack=pack/कर दीजिए।=kar deejiye.=please do/*कितने हुए?=Kitne hue?=how much is it | Pack them, please. How much is it?
>दो=Do=two/रोल=roll=rolls/दीजिए।=deejiye.=please give me | Two rolls, please.
>प्याज़=Pyaaz=onion/मत डालिए।=mat daaliye.=don't put in
>हाँ,=Haan,=yes/प्लीज़।=please.=please
>पैक=Pack=pack/कर दीजिए।=kar deejiye.=please do | Pack them, please.

@bill
want: Say the food was very tasty./No, you're full. Ask for the bill./Together. But there's a mistake./No problem. Tell them to keep the change.
सब=Sab=everything/ठीक था?=theek tha?=was all right | Was everything all right?
खाना=Khaana=food/बहुत=bahut=very/*स्वादिष्ट=svaadisht=tasty/था।=tha.=was | The food was very tasty.
शुक्रिया!=Shukriya!=thank you/कुछ=Kuchh=something/मीठा=meetha=sweet/लेंगे?=lenge?=will you have | Thank you! Would you like something sweet?
नहीं,=Nahin,=no/*पेट भर गया।=pet bhar gaya.=I'm full/*बिल=Bill=bill/दीजिए।=deejiye.=please give me | No, I'm full. The bill, please.
बिल=Bill=bill/एक साथ=ek saath=together/या=ya=or/*अलग-अलग?=alag-alag?=separately | The bill together or separately?
*एक साथ।=Ek saath.=together/लेकिन=Lekin=but/इसमें=ismein=in it/*ग़लती=galti=mistake/है।=hai.=there is | Together. But there's a mistake in it.
अरे,=Aray,=oh/माफ़ कीजिए।=maaf keejiye.=sorry/अभी=Abhi=right away/ठीक करता हूँ।=theek karta hoon.=I'll fix it | Oh, sorry. I'll fix it right away.
कोई बात नहीं।=Koi baat nahin.=no problem/*बाकी=Baaki=what's left/आप=aap=you/*रख लीजिए।=rakh leejiye.=please keep
>बहुत=Bahut=very/स्वादिष्ट!=svaadisht!=tasty
>बिल=Bill=bill/दीजिए।=deejiye.=please give me
>एक साथ।=Ek saath.=together
>कोई बात नहीं।=Koi baat nahin.=no problem

@book
role: the owner of a noisy restaurant called Sitara, on the phone
want: Say you want to book a table./Four people, tomorrow evening./At nine. Ask if that's possible./Give your name and say thank you.
हेलो,=Hello,=hello/सितारा=Sitaara=Sitara/रेस्टोरेंट।=restaurant.=restaurant | Hello, Sitara Restaurant.
नमस्ते।=Namaste.=hello/मुझे=Mujhe=I/टेबल=table=table/*बुक करनी है।=book karni hai.=want to book | Hello. I'd like to book a table.
*कितने=Kitne=how many/लोगों=logon=people/के लिए?=ke liye?=for
*चार=Chaar=four/लोग।=log.=people/*कल=Kal=tomorrow/*शाम को।=shaam ko.=in the evening | Four people. Tomorrow evening.
*कितने बजे=Kitne baje=at what time/आएँगे?=aaenge?=will you come | What time will you come?
*नौ बजे।=Nau baje.=at nine/हो जाएगा?=Ho jaega?=is it possible
जी,=Ji,=yes/*बिल्कुल।=bilkul.=certainly/किस=Kis=which/नाम से?=naam se?=under the name | Yes, certainly. What name is it?
मेरा नाम=Mera naam=my name/{n}={n}={n}/है।=hai.=is/बहुत=Bahut=very much/शुक्रिया!=shukriya!=thank you | My name's {n}. Thanks very much!
>टेबल=Table=table/बुक करनी है।=book karni hai.=I want to book | I want to book a table.
>चार=Chaar=four/लोग।=log.=people | Four people.
>नौ बजे।=Nau baje.=at nine
>{n}={n}={n}/के नाम से।=ke naam se.=in the name of

@bus
want: Ask where the stop for the city centre is./Ask how often the bus comes./Ask where to get a ticket./Ask which stop to get off at.
नमस्ते,=Namaste,=hello/कुछ=kuchh=something/ढूँढ रहे हैं?=dhoondh rahe hain?=are you looking for
जी,=Ji,=yes/सिटी सेंटर का=city centre ka=for the city centre/*बस स्टॉप=bus stop=bus stop/*कहाँ है?=kahaan hai?=where is | Yes, where's the bus stop for the city centre?
*सामने,=Saamne,=opposite/चाय की=chaay ki=tea/*दुकान=dukaan=shop/के पास।=ke paas.=near | Opposite, by the tea shop.
बस=Bus=bus/*कितनी-कितनी देर में=kitni-kitni der mein=how often/आती है?=aati hai?=does it come | How often does the bus come?
*हर=Har=every/बीस=bees=twenty/मिनट में।=minute mein.=minutes
और=Aur=and/*टिकट=ticket=ticket/कहाँ=kahaan=where/मिलेगा?=milega?=will I get | And where do I get a ticket?
कंडक्टर से,=Conductor se,=from the conductor/बस में ही।=bus mein hi.=on the bus itself | From the conductor, on the bus.
शुक्रिया।=Shukriya.=thank you/किस=Kis=which/स्टॉप पर=stop par=at stop/*उतरूँ?=utroon?=should I get off
>बस स्टॉप=Bus stop=bus stop/कहाँ है?=kahaan hai?=where is | Where's the bus stop?
>कितनी-कितनी देर में?=Kitni-kitni der mein?=how often
>टिकट=Ticket=ticket/कहाँ=kahaan=where/मिलेगा?=milega?=will I get | Where do I get a ticket?
>कौन सा=Kaun sa=which/स्टॉप?=stop?=stop

@taxi
want: To the railway station. Ask how much it is./That's fine. You're in a bit of a hurry./Your train is at ten./Ask them to stop here. Tell them to keep the change.
नमस्ते!=Namaste!=hello/कहाँ=Kahaan=where/जाना है?=jaana hai?=do you want to go | Hello! Where do you want to go?
रेलवे स्टेशन।=Railway station.=railway station/*कितना लगेगा?=Kitna lagega?=how much will it be | The railway station. How much will it be?
*करीब=Kareeb=about/*तीन सौ=teen sau=three hundred/रुपये।=rupaye.=rupees | About 300 rupees.
ठीक है।=Theek hai.=OK/मुझे=Mujhe=I/थोड़ी=thodi=a bit/*जल्दी है।=jaldi hai.=am in a hurry
आज=Aaj=today/बहुत=bahut=a lot of/*ट्रैफ़िक=traffic=traffic/है।=hai.=there is
मेरी=Meri=my/*ट्रेन=train=train/दस बजे=das baje=at ten/की है।=ki hai.=is | My train is at ten.
*पहुँच जाएँगे।=Pahunch jaenge.=we'll get there/कहाँ=Kahaan=where/रोकूँ?=rokoon?=shall I stop | We'll get there. Where shall I stop?
यहीं=Yaheen=right here/*रोक दीजिए।=rok deejiye.=please stop/बाकी=Baaki=what's left/रख लीजिए।=rakh leejiye.=please keep | Stop right here, please. Keep the change.
>स्टेशन,=Station,=station/प्लीज़।=please.=please | The station, please.
>ठीक है।=Theek hai.=OK
>मुझे=Mujhe=I/जल्दी है।=jaldi hai.=am in a hurry
>यहीं,=Yaheen,=right here/प्लीज़।=please.=please | Right here, please.

@ferry
who: Zip
back: road
title: Buy a train ticket
can: buy a train ticket
role: a brisk ticket clerk behind the glass at a railway station
goals: Buy your tickets/Ask how long it takes/Find out which platform
twist: It's foggy and the eight o'clock train is cancelled.
want: Two tickets for Agra. Ask when the train is./At eleven. Ask how long it takes./AC. Ask which platform./OK. Now ask about the return.
जी,=Ji,=yes/कहाँ=kahaan=where/जाना है?=jaana hai?=do you want to go
आगरा के=Agra ke=for Agra/दो=do=two/टिकट=ticket=tickets/दीजिए।=deejiye.=please give me/ट्रेन=Train=train/*कब है?=kab hai?=when is | Two tickets for Agra, please. When's the train?
*आठ बजे=Aath baje=at eight/या=ya=or/ग्यारह बजे।=gyaarah baje.=at eleven
*ग्यारह बजे।=Gyaarah baje.=at eleven/*कितना समय=Kitna samay=how much time/लगेगा?=lagega?=will it take | At eleven. How long will it take?
*दो घंटे।=Do ghante.=two hours/एसी=AC=AC/या=ya=or/स्लीपर?=sleeper?=sleeper | Two hours. AC or sleeper class?
एसी।=AC.=AC/*कौन सा=Kaun sa=which/*प्लेटफ़ॉर्म=platform=platform/है?=hai?=is it | AC. Which platform is it?
प्लेटफ़ॉर्म नंबर=Platform number=platform number/पाँच।=paanch.=five/थोड़ा=Thoda=a bit/जल्दी=jaldi=early/आइएगा।=aaiyega.=please come | Platform five. Please come a bit early.
ठीक है।=Theek hai.=OK/और=Aur=and/*वापसी का=vaapsi ka=return/टिकट?=ticket?=ticket | OK. And the return ticket?
>दो=Do=two/टिकट=ticket=tickets/दीजिए।=deejiye.=please give me
>ग्यारह बजे।=Gyaarah baje.=at eleven
>एसी,=AC,=AC/प्लीज़।=please.=please | AC, please.
>और=Aur=and/वापसी का?=vaapsi ka?=the return

@hire
title: Hire a scooter
can: hire a scooter
role: a relaxed owner of a small scooter hire shop
goals: Say what you need/Ask about a helmet/Point out damage
twist: The scooters aren't back yet, so offer a motorbike for the same price.
want: You need a scooter for three days./Here you are. Ask if you'll get a helmet too./Point out a scratch and ask to take a photo./OK. Ask where the petrol station is.
नमस्ते!=Namaste!=hello/क्या=Kya=what/चाहिए=chaahiye=do you need/आपको?=aapko?=you | Hello! What do you need?
एक=Ek=a/*स्कूटी=scooty=scooter/चाहिए,=chaahiye,=I need/*तीन दिन=teen din=three days/के लिए।=ke liye.=for | I need a scooter, for three days.
अपना=Apna=your/लाइसेंस=licence=licence/दिखाइए।=dikhaiye.=please show me | Show me your licence, please.
*यह लीजिए।=Yeh leejiye.=here you are/*हेलमेट=Helmet=helmet/भी=bhi=too/मिलेगा?=milega?=will I get | Here you are. Will I get a helmet too?
हाँ,=Haan,=yes/हेलमेट=helmet=helmet/*मुफ़्त है।=muft hai.=is free | Yes, the helmet is free.
यहाँ=Yahaan=here/*खरोंच=kharonch=scratch/है।=hai.=there is/फ़ोटो=Photo=photo/ले लूँ?=le loon?=shall I take | There's a scratch here. Can I take a photo?
ज़रूर।=Zaroor.=of course/*टंकी=Tanki=tank/भरकर=bharkar=filled up/लौटाइएगा।=lautaiyega.=please return it | Of course. Please bring it back with a full tank.
ठीक है।=Theek hai.=OK/*पेट्रोल पंप=Petrol pump=petrol station/कहाँ है?=kahaan hai?=where is | OK. Where's the petrol station?
>एक=Ek=a/स्कूटी=scooty=scooter/चाहिए।=chaahiye.=I need | I need a scooter.
>यह लीजिए।=Yeh leejiye.=here you are
>यहाँ=Yahaan=here/खरोंच=kharonch=scratch/है।=hai.=there is | There's a scratch here.
>पेट्रोल पंप=Petrol pump=petrol station/कहाँ है?=kahaan hai?=where is | Where's the petrol station?

@petrol
want: Petrol. Ask them to fill it up./No, but ask them to look at the tyres./Say thanks. Ask if there's a toilet here./Ask if you pay right here.
नमस्ते!=Namaste!=hello/पेट्रोल=Petrol=petrol/या=ya=or/डीज़ल?=diesel?=diesel | Hello! Petrol or diesel?
पेट्रोल।=Petrol.=petrol/टंकी=Tanki=tank/*फ़ुल कर दीजिए।=full kar deejiye.=fill it up | Petrol. Fill it up, please.
*इंजन ऑयल=Engine oil=engine oil/चेक करूँ?=check karoon?=shall I check | Shall I check the engine oil?
नहीं,=Nahin,=no/लेकिन=lekin=but/*टायर=tyre=tyres/*देख लीजिए।=dekh leejiye.=please look at | No, but please look at the tyres.
पीछे वाले में=Peechhe vaale mein=in the back one/हवा=hava=air/*कम है।=kam hai.=is low | The back one is low on air.
शुक्रिया।=Shukriya.=thank you/यहाँ=Yahaan=here/*टॉयलेट=toilet=toilet/है?=hai?=is there | Thank you. Is there a toilet here?
हाँ,=Haan,=yes/उधर,=udhar,=over there/*दाईं तरफ़।=daaeen taraf.=on the right | Yes, over there, on the right.
*पैसे=Paise=money/यहीं=yaheen=right here/दूँ?=doon?=shall I give | Do I pay right here?
>फ़ुल कर दीजिए।=Full kar deejiye.=fill it up
>नहीं,=Nahin,=no/शुक्रिया।=shukriya.=thank you
>टॉयलेट=Toilet=toilet/है?=hai?=is there | Is there a toilet?
>पैसे=Paise=money/यहीं=yaheen=right here/दूँ?=doon?=shall I give | Do I pay here?

@checkin
role: a warm receptionist at a small family hotel in the hills
twist: The room isn't ready for another hour, so offer a cup of tea.
want: Yes, a room for two nights./Here you are. Ask if you can see the mountains./Ask if there's a lift here./Ask what time breakfast is.
नमस्ते,=Namaste,=hello/*स्वागत है!=svaagat hai!=welcome/आपकी=Aapki=your/बुकिंग=booking=booking/है?=hai?=is there | Hello, welcome! Do you have a booking?
जी हाँ,=Ji haan,=yes/एक=ek=a/*कमरा,=kamra,=room/*दो रात=do raat=two nights/के लिए।=ke liye.=for
अपना=Apna=your/पासपोर्ट=passport=passport/दीजिए।=deejiye.=please give me
यह लीजिए।=Yeh leejiye.=here you are/कमरे से=Kamre se=from the room/*पहाड़=pahaad=mountains/दिखते हैं?=dikhte hain?=can you see | Here you are. Can you see the mountains from the room?
हाँ।=Haan.=yes/कमरा=Kamra=room/*तीसरी मंज़िल=teesri manzil=third floor/पर है।=par hai.=is on | Yes. The room is on the third floor.
यहाँ=Yahaan=here/*लिफ़्ट=lift=lift/है?=hai?=is there | Is there a lift here?
जी हाँ।=Ji haan.=yes/यह रही=Yeh rahi=here is/आपकी=aapki=your/*चाबी।=chaabi.=key | Yes. Here's your key.
शुक्रिया।=Shukriya.=thank you/*नाश्ता=Naashta=breakfast/कितने बजे=kitne baje=at what time/मिलता है?=milta hai?=do we get
>एक=Ek=a/कमरा,=kamra,=room/प्लीज़।=please.=please
>यह लीजिए।=Yeh leejiye.=here you are
>लिफ़्ट=Lift=lift/है?=hai?=is there
>नाश्ता=Naashta=breakfast/कितने बजे है?=kitne baje hai?=what time is

@ask
role: a helpful receptionist who also runs the hotel restaurant
want: Ask for two more towels./Ask for the wifi password./You found it. The pillow is very hard./Say thank you. Ask when the restaurant closes.
नमस्ते!=Namaste!=hello/कुछ=Kuchh=something/चाहिए?=chaahiye?=do you need | Hello! Do you need something?
जी,=Ji,=yes/दो=do=two/*तौलिये=tauliye=towels/और=aur=more/चाहिए।=chaahiye.=I need | Yes, I need two more towels.
ज़रूर।=Zaroor.=of course/और कुछ?=Aur kuchh?=anything else
वाई-फ़ाई का=Wi-Fi ka=for the wifi/*पासवर्ड=password=password/क्या है?=kya hai?=what is | What's the wifi password?
*दरवाज़े=Darvaaze=door/*के पीछे=ke peechhe=behind/लिखा है।=likha hai.=it's written | It's written behind the door.
मिल गया।=Mil gaya.=found it/*तकिया=Takiya=pillow/बहुत=bahut=very/*सख्त है।=sakht hai.=is hard | Found it. The pillow is very hard.
अभी=Abhi=right away/*नरम वाला=naram vaala=a soft one/भेजते हैं।=bhejte hain.=we'll send | We'll send a soft one right away.
शुक्रिया!=Shukriya!=thank you/रेस्टोरेंट=Restaurant=restaurant/कब=kab=when/*बंद होता है?=band hota hai?=does it close | Thank you! When does the restaurant close?
>दो=Do=two/तौलिये=tauliye=towels/दीजिए।=deejiye.=please give me
>पासवर्ड=Password=password/क्या है?=kya hai?=what is
>तकिया=Takiya=pillow/सख्त है।=sakht hai.=is hard
>कब=Kab=when/बंद होता है?=band hota hai?=does it close

@aircon
want: The air con in your room isn't working./Room 203. It's very hot./Say thanks. The tap's dripping too./Yes, a quiet room if possible.
रिसेप्शन,=Reception,=reception/नमस्ते।=namaste.=hello
कमरे का=Kamre ka=the room's/*एसी=AC=air con/*नहीं चल रहा।=nahin chal raha.=isn't working | The air con in the room isn't working.
आपका=Aapka=your/कमरा नंबर=kamra number=room number/क्या है?=kya hai?=what is | What's your room number?
*दो सौ तीन।=Do sau teen.=203/बहुत=Bahut=very/*गर्मी है।=garmi hai.=it's hot | 203. It's very hot.
माफ़ कीजिए।=Maaf keejiye.=sorry/अभी=Abhi=right away/किसी को=kisi ko=someone/भेजते हैं।=bhejte hain.=we'll send | Sorry. We'll send someone right away.
शुक्रिया।=Shukriya.=thank you/*नल=Nal=tap/भी=bhi=too/*टपक रहा है।=tapak raha hai.=is dripping
आपको=Aapko=you/कमरा=kamra=room/*बदलना है?=badalna hai?=want to change | Do you want to change rooms?
हाँ,=Haan,=yes/हो सके तो=ho sake to=if possible/*शांत=shaant=quiet/कमरा=kamra=room/दीजिए।=deejiye.=please give me | Yes, a quiet room, if possible.
>एक=Ek=a/प्रॉब्लम=problem=problem/है।=hai.=there is | There's a problem.
>दो सौ तीन।=Do sau teen.=203 | 203.
>बहुत=Bahut=very much/शुक्रिया।=shukriya.=thank you
>हाँ,=Haan,=yes/हो सके तो।=ho sake to.=if possible

@kiosk
title: Stop at a corner shop
can: get bits and pieces at a corner shop
role: a deadpan corner shop owner who sells everything
want: A bottle of water and some biscuits./Yes, cold. Ask for a phone charger./It's a bit expensive. Ask for a cheap one./All right, you'll take it. You have no small change.
बोलिए,=Boliye,=tell me/क्या=kya=what/चाहिए?=chaahiye?=do you need | Yes, what do you need?
एक=Ek=a/पानी की=paani ki=of water/*बोतल=botal=bottle/और=aur=and/*बिस्कुट=biskut=biscuits/दीजिए।=deejiye.=please give me | A bottle of water and some biscuits, please.
पानी=Paani=water/ठंडा=thanda=cold/चाहिए?=chaahiye?=do you want
हाँ,=Haan,=yes/*ठंडा।=thanda.=cold/फ़ोन का=Phone ka=phone/*चार्जर=charger=charger/है?=hai?=is there | Yes, cold. Do you have a phone charger?
यह वाला=Yeh vaala=this one/है,=hai,=there is/*पाँच सौ=paanch sau=five hundred/का।=ka.=for | There's this one, for 500.
थोड़ा=Thoda=a bit/*महँगा=mehnga=expensive/है।=hai.=it is/कोई=Koi=any/*सस्ता=sasta=cheap/वाला=vaala=one/है?=hai?=is there | It's a bit expensive. Is there a cheap one?
नहीं,=Nahin,=no/लेकिन=lekin=but/यह=yeh=this one/अच्छा है।=achchha hai.=is good
ठीक है,=Theek hai,=all right/दे दीजिए।=de deejiye.=give it to me/मेरे पास=Mere paas=I have/*छुट्टे=chhutte=small change/नहीं हैं।=nahin hain.=not | All right, I'll take it. I don't have any change.
>एक=Ek=a/पानी=paani=water/दीजिए।=deejiye.=please give me
>हाँ,=Haan,=yes/ठंडा।=thanda.=cold
>महँगा=Mehnga=expensive/है।=hai.=it is
>ठीक है,=Theek hai,=all right/दे दीजिए।=de deejiye.=give it to me | All right, I'll take it.

@supermarket
goals: Ask where something is/Ask about something they don't have/Ask for some paneer
twist: The paneer is on offer if they buy half a kilo.
want: Ask where the rice is./Ask for juice without sugar./Never mind. You'd like some paneer too./Two hundred grams.
मैं=Main=I/कुछ=kuchh=some/मदद करूँ?=madad karoon?=shall I help | Can I help you?
जी,=Ji,=yes/*चावल=chaaval=rice/कहाँ है?=kahaan hai?=where is | Yes, where's the rice?
पीछे,=Peechhe,=at the back/दाल=daal=lentils/के पास।=ke paas.=near | At the back, near the lentils.
*बिना=Bina=without/*चीनी=cheeni=sugar/का=ka=of/*जूस=juice=juice/है?=hai?=is there | Do you have juice without sugar?
*खत्म हो गया।=Khatm ho gaya.=it's run out/कल=Kal=tomorrow/*सुबह=subah=morning/आएगा।=aaega.=it will come | It's run out. We'll have some tomorrow morning.
कोई बात नहीं।=Koi baat nahin.=never mind/मुझे=Mujhe=I/*पनीर=paneer=paneer/भी=bhi=too/चाहिए।=chaahiye.=need | Never mind. I'd like some paneer too.
कितना=Kitna=how much/चाहिए?=chaahiye?=do you want
*दो सौ ग्राम=Do sau gram=200 grams/दीजिए।=deejiye.=please give me
>चावल=Chaaval=rice/कहाँ है?=kahaan hai?=where is | Where's the rice?
>जूस=Juice=juice/है?=hai?=is there | Do you have juice?
>कोई बात नहीं।=Koi baat nahin.=never mind | Never mind.
>दो सौ ग्राम।=Do sau gram.=200 grams

@clothes
want: A kurta. Ask if they have this in blue./Medium. Ask to try it on./It's a bit tight. Ask for a bigger one./Say thanks. You'll take this one.
नमस्ते!=Namaste!=hello/क्या=Kya=what/दिखाऊँ=dikhaoon=shall I show/आपको?=aapko?=you | Hello! What can I show you?
एक=Ek=a/*कुर्ता।=kurta.=kurta/यह=Yeh=this/*नीले रंग में=neele rang mein=in blue/है?=hai?=is there | A kurta. Do you have this in blue?
आपका=Aapka=your/*साइज़=size=size/क्या है?=kya hai?=what is | What's your size?
मीडियम।=Medium.=medium/*पहनकर देखूँ?=Pehankar dekhoon?=can I try it on
ज़रूर,=Zaroor,=of course/*ट्रायल रूम=trial room=fitting room/*बाईं तरफ़=baaeen taraf=on the left/है।=hai.=is | Of course, the fitting room is on the left.
थोड़ा=Thoda=a bit/*टाइट है।=tight hai.=it's tight/*बड़ा=Bada=bigger/वाला=vaala=one/है?=hai?=is there | It's a bit tight. Do you have a bigger one?
यह लीजिए।=Yeh leejiye.=here you are/आप पर=Aap par=on you/बहुत=bahut=very/अच्छा=achchha=good/लग रहा है!=lag raha hai!=it looks | Here you are. It looks very good on you!
शुक्रिया!=Shukriya!=thank you/यही=Yahi=this one/दे दीजिए।=de deejiye.=please give me | Thank you! I'll take this one.
>एक=Ek=a/कुर्ता।=kurta.=kurta | A kurta.
>मीडियम।=Medium.=medium
>टाइट है।=Tight hai.=it's tight
>यही=Yahi=this one/दीजिए।=deejiye.=please give me | This one, please.

@family
role: a curious neighbour who has invited you to sit down, using the polite aap
want: A brother and a sister./Two, a son and a daughter./Five and eight. Then ask if they have children./Ask if they live nearby.
आपके=Aapke=your/*परिवार में=parivaar mein=in the family/कौन-कौन हैं?=kaun-kaun hain?=who is there | Who's in your family?
एक=Ek=a/*भाई=bhai=brother/और=aur=and/एक=ek=a/*बहन।=behan.=sister | A brother and a sister.
आपके=Aapke=your/बच्चे=bachche=children/हैं?=hain?=are there
दो,=Do,=two/एक=ek=a/*बेटा=beta=son/और=aur=and/एक=ek=a/*बेटी।=beti.=daughter | Two, a son and a daughter.
बहुत=Bahut=very/बढ़िया!=badhiya!=nice/*कितने साल के हैं?=Kitne saal ke hain?=how old are they
पाँच=Paanch=five/और=aur=and/आठ।=aath.=eight/आपके=Aapke=your/*बच्चे=bachche=children/हैं?=hain?=are there
नहीं,=Nahin,=no/लेकिन=lekin=but/भतीजे-भतीजियाँ=bhateeje-bhateejiyaan=nephews and nieces/बहुत हैं।=bahut hain.=there are lots | No, but I have lots of nephews and nieces.
वो=Vo=they/*पास में=paas mein=nearby/रहते हैं?=rehte hain?=do they live
>एक=Ek=a/भाई।=bhai.=brother
>हाँ,=Haan,=yes/दो।=do.=two
>पाँच=Paanch=five/और=aur=and/आठ।=aath.=eight
>पास में=Paas mein=nearby/रहते हैं?=rehte hain?=do they live

@work
role: a friendly guest at a party, using the polite aap
want: You're a teacher in a school./You like it but it's tiring. Ask about them./That's hard work! Ask when their day off is./Yours is at the weekend.
आप=Aap=you/क्या=kya=what/*काम=kaam=work/करते हैं?=karte hain?=do you do
मैं=Main=I/एक=ek=a/स्कूल में=school mein=in school/*टीचर=teacher=teacher/हूँ।=hoon.=am | I'm a teacher in a school.
काम=Kaam=work/पसंद है?=pasand hai?=do you like | Do you like the work?
हाँ,=Haan,=yes/लेकिन=lekin=but/*थका देता है।=thaka deta hai.=it's tiring/और आप?=Aur aap?=and you | Yes, but it's tiring. And you?
मैं=Main=I/*रोज़=roz=every day/शाम को=shaam ko=in the evening/रेस्टोरेंट में=restaurant mein=in a restaurant/खाना बनाता हूँ।=khaana banaata hoon.=cook | I cook in a restaurant every evening.
*मुश्किल=Mushkil=hard/काम है!=kaam hai!=work it is/*छुट्टी=Chhutti=day off/कब=kab=when/होती है?=hoti hai?=is | That's hard work! When's your day off?
सिर्फ़=Sirf=only/*सोमवार को।=somvaar ko.=on Mondays
मेरी=Meri=mine/*वीकेंड पर=weekend par=at the weekend/होती है।=hoti hai.=is | Mine's at the weekend.
>मैं=Main=I/टीचर=teacher=teacher/हूँ।=hoon.=am | I'm a teacher.
>हाँ,=Haan,=yes/बहुत।=bahut.=very much
>मुश्किल=Mushkil=hard/काम है!=kaam hai!=work it is | That's hard work!
>वीकेंड पर।=Weekend par.=at the weekend | At the weekend.

@weather
role: a sunburnt local on a bench, using the polite aap
goals: Agree about the heat/Say what it's like at home/Say what you'll do in the evening
want: Yes, very! It's raining in London./You like the sun, but it's very strong./They're right. Ask if it's windy in the evening./Great. You'll go for a walk then.
आज=Aaj=today/बहुत=bahut=very/गर्मी है!=garmi hai!=it's hot | It's very hot today!
हाँ,=Haan,=yes/बहुत!=bahut!=very/लंदन में=London mein=in London/*बारिश=baarish=rain/हो रही है।=ho rahi hai.=is falling | Yes, very! It's raining in London.
आजकल=Aajkal=these days/यहाँ=yahaan=here/रोज़=roz=every day/धूप=dhoop=sunshine/निकलती है।=nikalti hai.=comes out | It's sunny here every day at the moment.
मुझे=Mujhe=I/*धूप=dhoop=sunshine/पसंद है,=pasand hai,=like/लेकिन=lekin=but/बहुत=bahut=very/*तेज़ है।=tez hai.=it's strong | I like the sun, but it's very strong.
*टोपी=Topi=hat/पहनिए=pehniye=wear/और=aur=and/पानी=paani=water/पीजिए।=peejiye.=drink | Wear a hat and drink water.
आपने=Aapne=you/*सही कहा।=sahi kaha.=said the right thing/शाम को=Shaam ko=in the evening/*हवा=hava=wind/चलती है?=chalti hai?=does it blow | You're right. Is it windy in the evening?
हाँ,=Haan,=yes/थोड़ी।=thodi.=a bit/*ठंडक=Thandak=cool air/हो जाती है।=ho jaati hai.=it becomes | Yes, a bit. It cools down.
बढ़िया।=Badhiya.=great/तब=Tab=then/*टहलने=tehalne=for a walk/चलेंगे।=chalenge.=we'll go | Great. We'll go for a walk then.
>हाँ,=Haan,=yes/बहुत=bahut=very/गर्मी है!=garmi hai!=it's hot | Yes, it's very hot!
>मुझे=Mujhe=I/धूप=dhoop=sunshine/पसंद है।=pasand hai.=like
>सही कहा।=Sahi kaha.=that's right | That's right.
>टहलने=Tehalne=for a walk/चलेंगे।=chalenge.=we'll go | We'll go for a walk.

@plans
role: a new friend with a busy week, using the friendly tum
want: Nothing. Suggest playing cricket./Great. Ask where you'll meet./Ask if a bit later is OK./Definitely. See you tomorrow.
कल=Kal=tomorrow/क्या=kya=what/कर रहे हो?=kar rahe ho?=are you doing
*कुछ नहीं।=Kuchh nahin.=nothing/क्रिकेट=Cricket=cricket/*खेलें?=khelein?=shall we play | Nothing. Shall we play cricket?
सुबह=Subah=in the morning/काम है।=kaam hai.=I have work/शाम को?=Shaam ko?=in the evening | I have work in the morning. How about the evening?
बढ़िया।=Badhiya.=great/कहाँ=Kahaan=where/*मिलें?=milein?=shall we meet | Great. Where shall we meet?
*पार्क में,=Park mein,=in the park/पाँच बजे।=paanch baje.=at five | In the park, at five.
थोड़ा=Thoda=a bit/बाद में=baad mein=later/*चलेगा?=chalega?=is that OK | Is a bit later OK?
ठीक है,=Theek hai,=OK/*छह बजे।=chhe baje.=at six | OK, at six.
*पक्का!=Pakka!=definitely/कल=Kal=tomorrow/*मिलते हैं।=milte hain.=see you | Definitely! See you tomorrow.
>कुछ नहीं।=Kuchh nahin.=nothing
>कहाँ=Kahaan=where/मिलें?=milein?=shall we meet
>थोड़ा=Thoda=a bit/बाद में?=baad mein?=later
>पक्का!=Pakka!=definitely | Definitely!

@beach
role: a barefoot beach shack worker in Goa who knows everyone
want: Two, and an umbrella. Ask how much it will be./OK. At the front, near the sea./No problem. Ask if the water's warm./Say thanks. Ask where the shower is.
नमस्ते!=Namaste!=hello/सनबेड=Sunbed=sunbeds/चाहिए?=chaahiye?=do you want | Hello! Do you want sunbeds?
हाँ,=Haan,=yes/दो,=do,=two/और=aur=and/एक=ek=an/*छतरी।=chhatri.=umbrella/कितना लगेगा?=Kitna lagega?=how much will it be | Yes, two, and an umbrella. How much will it be?
*पूरे दिन=Poore din=all day/के=ke=for/पाँच सौ=paanch sau=five hundred/रुपये।=rupaye.=rupees | 500 rupees for the whole day.
ठीक है।=Theek hai.=OK/*आगे,=Aage,=at the front/*समुद्र=samudra=sea/के पास।=ke paas.=near | OK. At the front, near the sea.
आगे=Aage=at the front/*जगह=jagah=space/नहीं है।=nahin hai.=there isn't | There's no space at the front.
कोई बात नहीं।=Koi baat nahin.=no problem/पानी=Paani=water/*गरम है?=garam hai?=is it warm | No problem. Is the water warm?
हाँ,=Haan,=yes/लेकिन=lekin=but/*लहरें=lehrein=waves/तेज़ हैं।=tez hain.=are strong | Yes, but the waves are strong.
शुक्रिया।=Shukriya.=thank you/*शावर=Shower=shower/कहाँ है?=kahaan hai?=where is | Thank you. Where's the shower?
>दो,=Do,=two/प्लीज़।=please.=please
>आगे,=Aage,=at the front/प्लीज़।=please.=please
>कोई बात नहीं।=Koi baat nahin.=no problem | No problem.
>शावर=Shower=shower/कहाँ है?=kahaan hai?=where is | Where's the shower?

@invite
role: a generous neighbour who loves feeding people, using the polite aap
twist: Your mother-in-law is coming and she only speaks fast Hindi.
want: You'd love to. Ask what to bring./The sweets are on you. Ask what time to come./Veg. No meat, but everything else is fine./No. Ask them to send you the address.
*शनिवार को=Shanivaar ko=on Saturday/खाने पर=khaane par=for dinner/आएँगे?=aaenge?=will you come
हाँ,=Haan,=yes/*खुशी से!=khushi se!=with pleasure/क्या=Kya=what/*लाऊँ?=laaoon?=shall I bring | Yes, I'd love to! What shall I bring?
कुछ नहीं,=Kuchh nahin,=nothing/बस=bus=just/*भूखे पेट=bhookhe pet=on an empty stomach/आइए!=aaiye!=come | Nothing, just come hungry!
*मिठाई=Mithaai=sweets/मेरी तरफ़ से।=meri taraf se.=from me/कितने बजे=Kitne baje=at what time/आऊँ?=aaoon?=shall I come | The sweets are on me. What time shall I come?
आठ बजे।=Aath baje.=at eight/आप=Aap=you/वेज=veg=vegetarian food/खाते हैं=khaate hain=do you eat/या=ya=or/नॉन-वेज?=non-veg?=meat | At eight. Do you eat veg or non-veg?
वेज।=Veg.=vegetarian food/*मीट=Meat=meat/नहीं,=nahin,=not/बाकी=baaki=the rest/सब=sab=all/चलेगा।=chalega.=is fine | Veg. No meat, but everything else is fine.
कोई बात नहीं।=Koi baat nahin.=no problem/हमारे=Hamaare=our/घर का=ghar ka=to the house/रास्ता=raasta=way/मालूम है?=maaloom hai?=do you know | No problem. Do you know the way to our house?
नहीं।=Nahin.=no/*पता=Pata=address/*भेज देंगे?=bhej denge?=will you send
>खुशी से!=Khushi se!=with pleasure
>कितने बजे?=Kitne baje?=at what time
>मीट=Meat=meat/नहीं।=nahin.=not | No meat.
>पता=Pata=address/क्या है?=kya hai?=what is

@guest
role: a host who won't let anyone leave hungry, using the polite aap
want: Thank them for inviting you. You've brought something for them./What a beautiful house. Offer to help./A bit. It smells very good./That's enough, no more. It was all very good.
आइए, आइए!=Aaiye, aaiye!=come, come/अंदर=Andar=inside/आइए।=aaiye.=come | Welcome, welcome! Come in.
*बुलाने के लिए=Bulaane ke liye=for inviting me/शुक्रिया!=shukriya!=thank you/यह=Yeh=this/*आपके लिए=aapke liye=for you/है।=hai.=is | Thank you for inviting me! This is for you.
अरे,=Aray,=oh/क्या=kya=what/ज़रूरत थी!=zaroorat thi!=need was there/*बैठिए।=Baithiye.=sit down | Oh, you shouldn't have! Sit down.
कितना=Kitna=how/*सुंदर=sundar=beautiful/*घर=ghar=house/है!=hai!=it is/कुछ=Kuchh=some/मदद करूँ?=madad karoon?=shall I help | What a beautiful house! Can I help?
नहीं, नहीं।=Nahin, nahin.=no, no/*भूख लगी है?=Bhookh lagi hai?=are you hungry
थोड़ी।=Thodi.=a bit/*खुशबू=Khushboo=smell/बहुत=bahut=very/अच्छी है!=achchhi hai!=is good | A bit. It smells very good!
थोड़ा=Thoda=a bit/और=aur=more/लीजिए!=leejiye!=have | Have a bit more!
बस,=Bas,=enough/*और नहीं।=aur nahin.=no more/सब=Sab=everything/बहुत=bahut=very/अच्छा था!=achchha tha!=was good | That's enough, no more. It was all very good!
>बुलाने के लिए=Bulaane ke liye=for inviting me/शुक्रिया!=shukriya!=thank you | Thank you for inviting me!
>कितना=Kitna=how/सुंदर=sundar=beautiful/घर=ghar=house/है!=hai!=it is | What a beautiful house!
>थोड़ी।=Thodi.=a bit
>बस,=Bas,=enough/और नहीं।=aur nahin.=no more | That's enough, no more.

@nameday
title: Go to a Diwali party
can: wish someone a happy Diwali
role: a delighted host at a Diwali party, using the friendly tum
goals: Wish them a happy Diwali/Give them a present/Say what you celebrate at home
want: Wish them a happy Diwali. You brought a present./Yes, just one. Ask how many people are coming./In England you celebrate Christmas./You all eat together and sing songs.
आओ, आओ!=Aao, aao!=come, come/आज=Aaj=today/दिवाली=Divaali=Diwali/है!=hai!=it is | Come in, come in! It's Diwali today!
*दिवाली मुबारक!=Divaali mubaarak!=happy Diwali/यह=Yeh=this/*तोहफ़ा=tohfa=present/तुम्हारे लिए=tumhaare liye=for you/है।=hai.=is | Happy Diwali! This present is for you.
शुक्रिया!=Shukriya!=thank you/*लड्डू=Laddoo=laddu/खाओगे?=khaoge?=will you eat | Thank you! Will you have a laddu?
हाँ,=Haan,=yes/*बस एक।=bas ek.=just one/कितने=Kitne=how many/लोग=log=people/आ रहे हैं?=aa rahe hain?=are coming | Yes, just one. How many people are coming?
पूरा=Poora=whole/*मोहल्ला!=mohalla!=neighbourhood
इंग्लैंड में=England mein=in England/हम=hum=we/क्रिसमस=Christmas=Christmas/*मनाते हैं।=manaate hain.=celebrate | In England we celebrate Christmas.
अच्छा!=Achchha!=really/उस दिन=Us din=on that day/क्या=kya=what/करते हो?=karte ho?=do you do | Really! What do you do that day?
सब=Sab=everyone/*साथ में=saath mein=together/खाते हैं=khaate hain=eat/और=aur=and/*गाने=gaane=songs/गाते हैं।=gaate hain.=sing | We all eat together and sing songs.
>दिवाली मुबारक!=Divaali mubaarak!=happy Diwali | Happy Diwali!
>बस एक।=Bas ek.=just one | Just one.
>बहुत=Bahut=very/बढ़िया!=badhiya!=nice
>साथ में=Saath mein=together/खाते हैं।=khaate hain.=we eat | We eat together.

@late
role: a friend waiting at a restaurant, on the phone, using the friendly tum
want: Sorry, you'll be late. You missed the bus./About half an hour. You're in an auto-rickshaw./Yes, a tea. Tell them not to wait./Say thanks and see you soon.
हेलो,=Hello,=hi/तुम=tum=you/कहाँ हो?=kahaan ho?=where are
सॉरी,=Sorry,=sorry/मुझे=mujhe=I/*देर हो जाएगी।=der ho jaegi.=will be late/बस=Bus=bus/*छूट गई।=chhoot gayi.=I missed
कितनी देर=Kitni der=how long/लगेगी?=lagegi?=will it take | How long will it take?
करीब=Kareeb=about/*आधा घंटा।=aadha ghanta.=half an hour/*ऑटो=Auto=auto-rickshaw/में=mein=in/हूँ।=hoon.=I am | About half an hour. I'm in an auto.
तुम्हारे लिए=Tumhaare liye=for you/कुछ=kuchh=something/*मँगवाऊँ?=mangvaoon?=shall I order
हाँ,=Haan,=yes/एक=ek=a/*चाय।=chaay.=tea/मेरा=Mera=for me/इंतज़ार=intazaar=waiting/मत करो।=mat karo.=don't do | Yes, a tea. Don't wait for me.
ठीक है,=Theek hai,=OK/*आराम से=aaraam se=without rushing/आओ।=aao.=come | OK, take your time.
शुक्रिया,=Shukriya,=thank you/*जल्दी=jaldi=soon/मिलते हैं!=milte hain!=see you | Thanks, see you soon!
>देर हो जाएगी।=Der ho jaegi.=I'll be late
>आधा घंटा।=Aadha ghanta.=half an hour
>एक=Ek=a/चाय।=chaay.=tea | A tea.
>जल्दी=Jaldi=soon/मिलते हैं!=milte hain!=see you | See you soon!

@lost
want: You lost your bag./In an auto-rickshaw, an hour ago./Your wallet and your phone./Black and small. Ask them to ring if they find it.
नमस्ते।=Namaste.=hello/बताइए,=Bataiye,=tell me/क्या=kya=what/हुआ?=hua?=happened | Hello. Tell me, what happened?
मेरा=Mera=my/*बैग=bag=bag/*खो गया।=kho gaya.=is lost
*आखिरी बार=Aakhiri baar=last time/कहाँ था?=kahaan tha?=where was it | Where was it last?
ऑटो में,=Auto mein,=in an auto/*एक घंटे पहले।=ek ghante pehle.=one hour ago | In an auto, an hour ago.
उसमें=Usmein=in it/क्या था?=kya tha?=what was
मेरा=Mera=my/*पर्स=purse=wallet/और=aur=and/मेरा=mera=my/फ़ोन।=phone.=phone
*किस रंग का=Kis rang ka=what colour/है?=hai?=is it
*काला=Kaala=black/और=aur=and/छोटा।=chhota.=small/*मिल जाए तो=Mil jaae to=if it's found/फ़ोन कीजिएगा।=phone keejiyega.=please ring | Black and small. Please ring me if you find it.
>मेरा=Mera=my/बैग=bag=bag/खो गया।=kho gaya.=is lost
>ऑटो में।=Auto mein.=in an auto | In an auto.
>मेरा=Mera=my/पर्स।=purse.=wallet
>काला।=Kaala.=black

@doctor
role: a calm doctor in a small neighbourhood clinic
आइए।=Aaiye.=come in/क्या=Kya=what/*तकलीफ़=takleef=trouble/है?=hai?=is it
कल से=Kal se=since yesterday/*पेट=pet=stomach/में=mein=in/दर्द है।=dard hai.=there's pain | My stomach has been hurting since yesterday.
*उल्टी=Ulti=vomiting/हुई?=hui?=did it happen
*एक बार।=Ek baar.=once/और=Aur=and/*चक्कर=chakkar=dizziness/आ रहे हैं।=aa rahe hain.=I'm getting
कोई=Koi=any/*दवा=dava=medicine/लेते हैं?=lete hain?=do you take | Do you take any medicine?
नहीं,=Nahin,=no/लेकिन=lekin=but/मुझे=mujhe=I/पेनिसिलिन से=penicillin se=to penicillin/एलर्जी है।=allergy hai.=have an allergy
*आराम कीजिए=Aaraam keejiye=rest/और=aur=and/पानी=paani=water/पीजिए।=peejiye.=drink
मुझे=Mujhe=I/*दोबारा=dobaara=again/आना होगा?=aana hoga?=will have to come | Will I have to come again?
>पेट=Pet=stomach/में=mein=in/दर्द है।=dard hai.=there's pain
>एक बार।=Ek baar.=once
>नहीं,=Nahin,=no/कुछ नहीं।=kuchh nahin.=nothing
>ठीक है,=Theek hai,=OK/शुक्रिया।=shukriya.=thank you | OK, thank you.

@breakdown
twist: Your van is on the other side of the city, so ask if they're somewhere safe.
want: Your car won't start./On the road to Jaipur./You don't know. There's a noise./Say thanks. You're right here.
नमस्ते,=Namaste,=hello/ब्रेकडाउन=breakdown=breakdown/सर्विस।=service.=service | Hello, breakdown service.
मेरी=Meri=my/*गाड़ी=gaadi=car/*स्टार्ट नहीं हो रही।=start nahin ho rahi.=won't start
आप=Aap=you/कहाँ हैं?=kahaan hain?=where are
जयपुर=Jaipur=Jaipur/जाने वाली=jaane vaali=going to/*सड़क पर।=sadak par.=on the road | On the road to Jaipur.
*बैटरी=Battery=battery/*खराब है?=kharaab hai?=is it faulty | Is the battery faulty?
*पता नहीं।=Pata nahin.=I don't know/कुछ=Kuchh=some/*आवाज़=aavaaz=noise/आ रही है।=aa rahi hai.=is coming | I don't know. There's a noise.
हम=Hum=we/*आधे घंटे में=aadhe ghante mein=in half an hour/पहुँचेंगे।=pahunchenge.=will get there
शुक्रिया।=Shukriya.=thank you/मैं=Main=I/यहीं=yaheen=right here/हूँ।=hoon.=am | Thank you. I'm right here.
>मदद=Madad=help/चाहिए।=chaahiye.=I need
>जयपुर=Jaipur=Jaipur/के पास।=ke paas.=near | Near Jaipur.
>पता नहीं।=Pata nahin.=I don't know
>मैं=Main=I/यहीं=yaheen=right here/हूँ।=hoon.=am | I'm right here.
`;
