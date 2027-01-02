PLACES.pl = `
@bakery
twist: The doughnuts have sold out, so suggest a slice of poppy seed cake.
want: Ask for two rolls and a loaf of bread./You want brown. Check it's fresh./Ask for it sliced./You'd like something sweet. Ask what's best today.
Dzień dobry!=good morning/Co=what/podać?=can I get you
Dwie=two/*bułki=rolls/i=and/*chleb,=bread/poproszę.=please | Two rolls and a loaf of bread, please.
Chleb=bread/*jasny=white/czy=or/ciemny?=brown
*Ciemny.=brown/Czy jest=is it/*świeży?=fresh
Prosto=straight/z pieca!=from the oven | Straight from the oven!
Świetnie.=great/Poproszę=please/*krojony.=sliced | Great. Sliced, please.
Coś=anything/jeszcze?=else
*Coś słodkiego.=something sweet/Co jest=what is/dziś=today/*najlepsze?=the best | Something sweet. What's best today?
>Chleb,=bread/poproszę.=please
>Ciemny,=brown/poproszę.=please
>Krojony,=sliced/poproszę.=please
>Coś słodkiego.=something sweet

@taverna
can: get a table at a restaurant
role: a busy waiter at a restaurant on the old market square
want: You haven't booked. Ask for a table for two./Outside, with a view of the square./No problem, you'll wait./Great. Ask for the menu.
Dobry wieczór!=good evening/Czy jest=is there/*rezerwacja?=a booking
Nie.=no/Czy jest=is there/*stolik=a table/*dla dwóch osób?=for two people
W środku=inside/czy=or/na zewnątrz?=outside
*Na zewnątrz,=outside/z widokiem na=with a view of/*rynek.=the market square | Outside, with a view of the market square.
Za=in/dziesięć minut.=ten minutes/Może być?=is that all right | In ten minutes. Is that all right?
Nie ma problemu,=no problem/*poczekamy.=we'll wait
Stolik=the table/*gotowy.=ready/Zapraszam!=come through
Świetnie!=great/Czy możemy=can we/prosić o=ask for/*menu?=the menu | Great! Can we have the menu?
>Stolik=a table/dla dwóch osób.=for two people
>Na zewnątrz,=outside/poproszę.=please
>Nie ma problemu.=no problem
>Poproszę=please/menu.=the menu

@order
twist: The trout has just run out, so offer the salmon.
want: Order żurek, a sour rye soup, to start./Ask what the fish is today./Say you'll have the trout./Order a glass of white wine.
Czy mogę=can I/przyjąć=take/zamówienie?=the order | Can I take your order?
Tak.=yes/*Na początek=to start/poproszę=please/*żurek.=sour rye soup | Yes. The sour rye soup to start, please.
A=and/potem?=after that
A=and/jaka jest=what is/*dziś=today/ryba?=the fish | And what's the fish today?
Świeży=fresh/*pstrąg=trout/z grilla.=from the grill | Fresh grilled trout.
Świetnie,=great/*wezmę=I'll have/pstrąga.=the trout | Great, I'll have the trout.
A=and/do picia?=to drink
*Białe=white/*wino,=wine/poproszę.=please/Jeden=one/*kieliszek.=glass | White wine, please. One glass.
>Poproszę=please/żurek.=sour rye soup | The sour rye soup, please.
>Czy jest=is there/ryba?=fish | Is there any fish?
>Wezmę=I'll have/pstrąga.=the trout | I'll have the trout.
>Białe=white/wino.=wine

@menu
want: Ask what this dish is./Ask if it has nuts in it./You don't eat meat. Ask what's worth choosing./Say it sounds great and you'll try them.
Czy są=are there/jakieś=any/pytania?=questions | Do you have any questions?
Tak.=yes/Co to za=what is this/*danie?=dish
To=it's/placki=pancakes/ziemniaczane=potato/*z grzybami=with mushrooms/i=and/śmietaną.=sour cream | It's potato pancakes with mushrooms and sour cream.
Czy są=are there/w tym=in it/*orzechy?=nuts | Are there nuts in it?
Nie,=no/tylko=just/*czosnek=garlic/i=and/*zioła.=herbs | No, just garlic and herbs.
Nie jem=I don't eat/*mięsa.=meat/Co=what/warto=is it worth/wybrać?=choosing | I don't eat meat. What's worth choosing?
*Pierogi=dumplings/ruskie.=with potato and cheese/To nasza=it's our/specjalność.=speciality | The dumplings with potato and cheese. They're our speciality.
Brzmi=it sounds/świetnie.=great/*Spróbuję.=I'll try them | Sounds great. I'll try them.
>Co to za=what is this/danie?=dish | What is this dish?
>Czy są=are there/orzechy?=nuts | Are there any nuts?
>Nie jem=I don't eat/mięsa.=meat
>Spróbuję.=I'll try them

@bar
want: Order two beers./One small, one large./Yes, a water with ice./Now. Then say cheers.
Cześć!=hi/Co=what/pijemy?=are we drinking
Dwa=two/*piwa,=beers/poproszę.=please
Małe=small/czy=or/duże?=large
Jedno=one/*małe=small/i jedno=and one/*duże.=large
Coś=anything/jeszcze?=else | Anything else?
Tak,=yes/*wodę=a water/*z lodem.=with ice | Yes, a water with ice.
Płacimy=are we paying/teraz=now/czy=or/*później?=later
*Teraz.=now/*Na zdrowie!=cheers
>Dwa=two/piwa.=beers
>Małe,=small/poproszę.=please | Small ones, please.
>Tak,=yes/wodę.=a water | Yes, a water.
>Teraz.=now

@souvlaki
title: Get a kebab
can: order a kebab your way
role: a fast-talking kebab seller with a queue, who uses the friendly you
twist: The chicken needs five more minutes, so offer beef straight away.
want: Two kebabs with chicken./No onion, but with garlic sauce./Yes, and a bit of salt./To take away. Ask what you owe.
Cześć!=hi/Co=what/dla ciebie?=for you | Hi! What can I get you?
Dwa=two/*kebaby=kebabs/*z kurczakiem.=with chicken | Two kebabs with chicken.
Ze=with/wszystkim?=everything
*Bez=without/*cebuli,=onion/ale z=but with/*sosem=sauce/czosnkowym.=garlic | No onion, but with garlic sauce.
*Frytki=chips/do tego?=with that | Chips with that?
Tak,=yes/i trochę=and a bit of/*soli.=salt | Yes, and a bit of salt.
Na miejscu=for here/czy=or/na wynos?=to take away
Na wynos.=to take away/*Ile płacę?=how much do I pay | To take away. How much do I pay?
>Dwa=two/kebaby.=kebabs | Two kebabs.
>Bez=without/cebuli.=onion
>Tak,=yes/poproszę.=please
>Na wynos.=to take away

@bill
want: Say it was all delicious./No dessert, you can't eat any more. Ask for the bill./Together. But there's a mistake./No harm done. Tell them to keep the change.
Czy=did/wszystko=everything/smakowało?=taste good | Did you enjoy everything?
Tak,=yes/wszystko=everything/było=was/pyszne.=delicious | Yes, it was all delicious.
Cieszę się!=I'm glad/Może=maybe/*coś na deser?=something for dessert | I'm glad! Something for dessert, maybe?
Nie,=no/*już nie mogę.=I can't any more/Poproszę=please/*rachunek.=the bill | No, I can't eat any more. The bill, please.
Razem=together/czy=or/*osobno?=separately
*Razem.=together/Ale=but/tu jest=here is/*błąd.=a mistake
Faktycznie,=you're right/przepraszam.=sorry/Już=right away/poprawiam.=I'm fixing it | You're right, sorry. I'll fix it right away.
*Nic się nie stało.=no harm done/*Reszty nie trzeba.=keep the change | No harm done. Keep the change.
>Bardzo=very/smaczne!=tasty
>Poproszę=please/rachunek.=the bill
>Razem.=together
>Nic się nie stało.=no harm done | No harm done.

@book
role: the owner of a noisy restaurant called Pod Lipą (Under the Lime Tree), on the phone
twist: Seven o'clock is full, so offer half past seven.
want: Ask if you can book a table./Four people, tomorrow evening./At seven. Ask if that's possible./Give your name and say thank you.
Restauracja=restaurant/Pod Lipą,=Under the Lime Tree/słucham.=hello | Pod Lipą restaurant, hello.
Dobry wieczór.=good evening/Czy mogę=can I/*zarezerwować=book/stolik?=a table | Good evening. Can I book a table?
Oczywiście.=of course/Na=for/ile osób?=how many people | Of course. For how many people?
*Na cztery.=for four/*Jutro=tomorrow/*wieczorem.=in the evening | For four. Tomorrow evening.
*O której godzinie?=at what time | At what time?
*O siódmej.=at seven/Czy to=is that/*możliwe?=possible | At seven. Is that possible?
Tak.=yes/Na jakie=in what/*imię?=name | Yes. What name is it?
{n}.={n}/Bardzo=very much/dziękuję!=thank you | {n}. Thanks very much!
>Poproszę=please/stolik.=a table
>Na cztery.=for four | For four.
>O siódmej.=at seven | At seven.
>Mam na imię=my name is/{n}.={n} | My name is {n}.

@bus
Dzień dobry,=hello/może=maybe/pomóc?=help | Hello, do you need some help?
Tak,=yes/gdzie jest=where is/*przystanek=the stop/*do centrum?=for the centre
*Naprzeciwko,=opposite/obok=next to/kiosku.=the kiosk
*Jak często=how often/jeździ=does it run/autobus?=the bus | How often does the bus come?
Co=every/dwadzieścia=twenty/minut.=minutes
A=and/gdzie=where/*kupię=can I buy/*bilet?=a ticket | And where can I buy a ticket?
*W automacie,=from the machine/tam.=there
Dziękuję.=thank you/Na którym=at which/przystanku=stop/*wysiąść?=to get off
>Gdzie jest=where is/przystanek?=the stop
>Jak często?=how often
>Gdzie=where/kupię=can I buy/bilet?=a ticket | Where can I buy a ticket?
>Który=which/przystanek?=stop

@taxi
want: To the airport. Ask how much it will be./That's fine. You're in a bit of a hurry./Your plane leaves at ten./Here is fine. Tell them to keep the change.
Dzień dobry!=good morning/Dokąd=where to/jedziemy?=are we going
*Na lotnisko,=to the airport/poproszę.=please/*Ile to będzie?=how much will it be | To the airport, please. How much will it be?
Jakieś=about/sześćdziesiąt=sixty/złotych.=zloty | About sixty zloty.
Dobrze.=OK/Trochę=a bit/*mi się spieszy.=I'm in a hurry
Dziś są=today there are/duże=big/*korki.=traffic jams | There are big traffic jams today.
*Samolot=the plane/odlatuje=leaves/*o dziesiątej.=at ten | The plane leaves at ten.
*Zdążymy.=we'll make it/Gdzie=where/się zatrzymać?=to stop
Może być=it can be/*tutaj.=here/Reszty=the change/nie trzeba.=isn't needed
>Na lotnisko,=to the airport/poproszę.=please | To the airport, please.
>Dobrze.=OK
>Spieszy mi się.=I'm in a hurry
>Może być=it can be/tutaj.=here | Here is fine.

@ferry
want: Two tickets to Hel, a seaside town. Ask when it leaves./At eleven. Ask how long it takes./No bikes. Ask where the boat leaves from./Good. Now ask about a return ticket.
Dzień dobry,=hello/dokąd?=where to | Hello, where to?
Dwa bilety=two tickets/na Hel.=to Hel/*O której=what time/*odpływa?=does it sail | Two tickets to Hel. What time does it leave?
O ósmej=at eight/albo=or/o jedenastej.=at eleven
O jedenastej.=at eleven/*Ile to trwa?=how long does it take
Dwie godziny.=two hours/Czy są=are there/*rowery?=bikes | Two hours. Any bikes?
Nie,=no/bez rowerów.=without bikes/*Skąd=where from/odpływa=does it sail/*statek?=the boat | No, no bikes. Where does the boat leave from?
Z nabrzeża=from quay/numer osiem.=number eight/Proszę być=please be/*wcześniej.=early | From quay number eight. Please be there early.
Dobrze.=good/A=and/bilet=a ticket/*powrotny?=return | Good. And a return ticket?
>Dwa bilety,=two tickets/poproszę.=please
>O jedenastej.=at eleven
>Nie,=no/bez rowerów.=without bikes | No, no bikes.
>A=and/powrotny?=return | And a return?

@hire
want: A small car, for three days./Here you are. Ask if insurance is included./Point out a scratch and say you'll take a photo./OK. Ask what fuel to put in.
Dzień dobry!=good morning/Czy jest=is there/rezerwacja?=a booking
Tak,=yes/mały=a small/*samochód=car/*na trzy dni.=for three days
Poproszę=please/*prawo jazdy.=driving licence
Proszę bardzo.=here you are/Czy=is/*ubezpieczenie=insurance/*jest w cenie?=included
Tak,=yes/wszystko=everything/jest=is/w cenie.=included
Tu jest=here is/*rysa.=a scratch/Zrobię=I'll take/*zdjęcie.=a photo | There's a scratch here. I'll take a photo.
Nie ma problemu.=no problem/Proszę=please/oddać=return it/z pełnym=with a full/bakiem.=tank | No problem. Please bring it back with a full tank.
Dobrze.=OK/Jakie=what/*paliwo=fuel/tankować?=to fill up with | OK. What fuel do I put in?
>Mały=a small/samochód.=car
>Proszę bardzo.=here you are
>Tu jest=here is/rysa.=a scratch | There's a scratch here.
>Jakie=what/paliwo?=fuel | What fuel?

@petrol
role: a cheerful cashier at a self-service petrol station
goals: Say which pump you're at/Get a coffee and some water/Pay and get a receipt
twist: The coffee machine is broken, so offer something cold.
want: Pump three. You had unleaded./Yes, a coffee and some water./You'll pay by card. Ask if there's a toilet./Say thanks. Ask for the receipt.
Dzień dobry!=hello/Który=which/*dystrybutor?=pump | Hello! Which pump?
*Trójka.=number three/*Bezołowiowa.=unleaded | Number three. Unleaded.
Coś=something/jeszcze?=else | Anything else?
Tak,=yes/kawę=a coffee/*i wodę,=and a water/poproszę.=please | Yes, a coffee and a water, please.
Kartą=by card/czy=or/*gotówką?=in cash | Card or cash?
Kartą.=by card/Czy jest=is there/tu=here/*toaleta?=a toilet | By card. Is there a toilet here?
Tak,=yes/*po prawej.=on the right | Yes, on the right.
Dziękuję.=thank you/I=and/*paragon,=the receipt/poproszę.=please | Thank you. And the receipt, please.
>Trójka.=number three | Number three.
>Kawę,=a coffee/poproszę.=please | A coffee, please.
>Czy jest=is there/toaleta?=a toilet | Is there a toilet?
>Paragon,=the receipt/poproszę.=please | The receipt, please.

@checkin
want: Yes, a room for two nights./Here you are. Ask if there's a nice view./Ask if there's a lift./Ask what time breakfast is.
Witamy!=welcome/Czy jest=is there/rezerwacja?=a booking
Tak,=yes/*pokój=a room/na dwie=for two/*noce.=nights
Poproszę=please/*paszport.=the passport
Proszę bardzo.=here you are/Czy jest=is there/ładny=a nice/*widok?=view | Here you are. Is there a nice view?
Tak,=yes/na góry.=of the mountains/Trzecie=third/*piętro.=floor | Yes, of the mountains. It's on the third floor.
Czy jest=is there/*winda?=a lift
Oczywiście.=of course/Tu jest=here is/*klucz.=the key
Dziękuję.=thank you/O której=what time/jest=is/*śniadanie?=breakfast
>Poproszę=please/pokój.=a room
>Proszę bardzo.=here you are
>Czy jest=is there/winda?=a lift
>O której=what time/jest=is/śniadanie?=breakfast

@ask
want: Ask for two more towels./Ask for the internet password./You can see it. The pillow is too hard./Say thank you warmly. Ask how late the pool is open.
Dzień dobry!=good morning/W czym=with what/mogę=can I/pomóc?=help | Good morning! How can I help?
Poproszę=please/jeszcze=more/dwa=two/*ręczniki.=towels | Two more towels, please.
Oczywiście.=of course/Coś=anything/jeszcze?=else
Jakie jest=what is/*hasło=the password/*do internetu?=for the internet
Jest=it's/*na drzwiach.=on the door | It's on the door.
Już=now/widzę.=I see it/*Poduszka=the pillow/jest za=is too/*twarda.=hard | I can see it now. The pillow's too hard.
Przyniosę=I'll bring/bardziej=a more/miękką.=soft one
Dziękuję bardzo!=thank you very much/Do której=until what time/jest=is/*otwarty=open/*basen?=the pool | Thank you very much! How late is the pool open?
>Dwa=two/ręczniki,=towels/poproszę.=please
>Jakie jest=what is/hasło?=the password
>Poduszka=the pillow/jest=is/twarda.=hard
>Do której=until what time/jest=is/basen?=the pool | How late is the pool open?

@aircon
want: The air con isn't working./Room 203. It's very hot./Say thanks. The tap's dripping too./Yes, a quieter one if possible.
Recepcja,=reception/słucham.=hello
*Klimatyzacja=the air con/*nie działa.=isn't working
Który=which/to=is it/pokój?=room | Which room is it?
*Dwieście trzy.=203/Jest=it's/bardzo=very/*gorąco.=hot | 203. It's very hot.
Przepraszam!=sorry/Już=right away/kogoś=someone/wysyłam.=I'm sending
Dziękuję.=thank you/*Kran=the tap/też=too/cieknie.=is dripping
Może=maybe/*inny=a different/pokój?=room | How about a different room?
Tak,=yes/*cichszy,=a quieter one/*jeśli można.=if possible | Yes, a quieter one, if possible.
>Mam=I have/problem.=a problem
>Dwieście trzy.=203 | 203.
>Bardzo=very much/dziękuję.=thank you
>Tak,=yes/jeśli można.=if possible

@kiosk
Dzień dobry!=good morning/Co=what/podać?=can I get you
*Butelkę=a bottle/wody=of water/i=and/*gumę do żucia.=chewing gum
Podać=shall I give you/zimną?=a cold one | Would you like it cold?
Bardzo=very/*zimną.=cold/Czy jest=is there/*ładowarka=a charger/*do telefonu?=for a phone | Very cold. Do you have a phone charger?
Tylko=only/ta,=this one/za=for/czterdzieści=forty/złotych.=zloty | Only this one, forty zloty.
Trochę=a bit/*drogo.=expensive/Jest=is there/*coś tańszego?=something cheaper | It's a bit expensive. Is there something cheaper?
Nie,=no/ale=but/ta=this one/jest=is/dobra.=good
Dobrze,=all right/wezmę ją.=I'll take it/Nie mam=I don't have/*drobnych.=small change
>Wodę,=a water/poproszę.=please
>Tak,=yes/zimną.=cold
>Trochę=a bit/drogo.=expensive | It's a bit expensive.
>Wezmę ją.=I'll take it

@supermarket
twist: The cheese is on offer if they buy half a kilo.
want: Ask where the eggs are./Ask for lactose-free milk./That's a shame. You'd like some yellow cheese too./Two hundred grams.
W czym=with what/mogę=can I/pomóc?=help | How can I help?
Gdzie są=where are/*jajka?=the eggs
Na końcu,=at the end/obok=next to/serów.=the cheeses | At the far end, next to the cheeses.
Czy jest=is there/*mleko=milk/*bez laktozy?=without lactose | Is there any lactose-free milk?
*Skończyło się.=it's run out/Będzie=there'll be some/jutro=tomorrow/*rano.=in the morning | It's run out. There'll be some tomorrow morning.
*Szkoda.=that's a shame/Poproszę=please/też=also/żółty=yellow/*ser.=cheese | That's a shame. I'd like some yellow cheese too.
Ile=how much/podać?=shall I give you | How much would you like?
Dwieście=two hundred/*gramów,=grams/poproszę.=please
>Gdzie są=where are/jajka?=the eggs | Where are the eggs?
>Czy jest=is there/mleko?=milk | Is there any milk?
>Szkoda.=that's a shame
>Dwieście=two hundred/gramów.=grams

@clothes
want: A shirt. Ask if they have any blue ones./Medium. Ask to try it on./It's too tight. Ask for a bigger one./Say you'll take it.
Dzień dobry!=hello/Mogę=can I/w czymś=with something/pomóc?=help | Hello! Can I help you with something?
*Szukam=I'm looking for/*koszuli.=a shirt/Czy są=are there/*niebieskie?=blue ones | I'm looking for a shirt. Are there any blue ones?
Jaki=what/*rozmiar?=size | What size?
*Średni.=medium/Czy mogę=can I/*przymierzyć?=try it on
Oczywiście,=of course/tam,=over there/po lewej.=on the left
Jest za=it's too/*ciasna.=tight/Czy jest=is there/*większa?=a bigger one | It's too tight. Is there a bigger one?
Proszę bardzo.=here you are/Świetnie=great/leży!=it fits | Here you are. It fits really well!
Dziękuję!=thank you/Wezmę ją.=I'll take it
>Szukam=I'm looking for/koszuli.=a shirt | I'm looking for a shirt.
>Średni.=medium
>Jest za=it's too/ciasna.=tight | It's too tight.
>Wezmę ją.=I'll take it

@family
want: You have a brother and a sister./Yes, a son and a daughter./Five and eight. Then ask if they have children./Ask if they live nearby.
Masz=do you have/dużą=a big/*rodzinę?=family
Mam=I have/*brata=a brother/i=and/*siostrę.=a sister
A=and/masz=do you have/*dzieci?=children | And do you have children?
Tak,=yes/*syna=a son/i=and/*córkę.=a daughter | Yes, a son and a daughter.
Jak miło!=how lovely/Ile=how many/mają lat?=years do they have
Pięć=five/i osiem.=and eight/A ty=and you/masz=do you have/dzieci?=children | Five and eight. And do you have children?
Nie,=no/ale mam=but I have/dużo=lots of/kuzynów.=cousins | No, but I have lots of cousins.
*Mieszkają=do they live/*blisko?=nearby
>Mam=I have/brata.=a brother | I have a brother.
>Tak,=yes/syna=a son/i córkę.=and a daughter | Yes, a son and a daughter.
>Pięć=five/i osiem.=and eight
>Mieszkają=do they live/blisko?=nearby

@work
want: You work in a school./You like it but it's tiring. Ask where they work./That's hard work! Ask when they have time off./You're off at weekends.
Czym=with what/się zajmujesz?=do you busy yourself | What do you do?
*Pracuję=I work/*w szkole.=in a school
Lubisz=do you like/to?=it
Tak,=yes/ale to=but it's/*męczące.=tiring/A ty,=and you/gdzie=where/pracujesz?=do you work | Yes, but it's tiring. And where do you work?
*Gotuję=I cook/w restauracji,=in a restaurant/co=every/wieczór.=evening | I cook in a restaurant, every evening.
*Ciężka praca!=hard work/Kiedy=when/masz=do you have/*wolne?=time off | That's hard work! When do you have time off?
Tylko=only/*w poniedziałki.=on Mondays
Ja=I/mam=have/wolne=time off/*w weekendy.=at weekends | I'm off at weekends.
>W szkole.=in a school
>Tak,=yes/bardzo.=very much
>Ciężka praca!=hard work | That's hard work!
>Ja=me/w weekendy.=at weekends | Me, at weekends.

@weather
want: Very! It's raining in London./You like the sun, but it burns./They're right. Ask if it's windy in the evening./That's good. You'll go for a walk later.
Ale=so/dziś=today/gorąco!=hot
Bardzo!=very/A=and/w Londynie=in London/*pada deszcz.=it's raining | Very! And it's raining in London.
U nas=here with us/cały tydzień=all week/świeci=shines/słońce.=the sun | It's been sunny here all week.
*Lubię=I like/*słońce,=the sun/ale=but/mocno=strongly/*przypieka.=it burns | I like the sun, but it really burns.
Weź=take/*czapkę=a hat/i=and/dużo wody.=lots of water | Take a hat and lots of water.
*Masz rację.=you're right/Czy=is it/wieczorem=in the evening/*wieje?=windy
Trochę.=a bit/Robi się=it gets/chłodniej.=cooler | A bit. It gets cooler.
To dobrze.=that's good/Później=later/pójdę=I'll go/*na spacer.=for a walk | That's good. I'll go for a walk later.
>Bardzo=very/gorąco!=hot
>Lubię=I like/słońce.=the sun
>Masz rację.=you're right
>Idę=I'm going/na spacer.=for a walk

@plans
want: Nothing yet. Suggest a swim./Great. Ask where you'll meet./Ask if a bit later would work./Agree. See you tomorrow.
Co=what/robisz=are you doing/jutro?=tomorrow
Na razie=for now/*nic.=nothing/Może=maybe/*pójdziemy=we'll go/*popływać?=for a swim | Nothing yet. Shall we go for a swim?
Rano=in the morning/pracuję.=I'm working/A=and/*po południu?=in the afternoon | I'm working in the morning. How about the afternoon?
Super.=great/*Gdzie się spotkamy?=where shall we meet | Great. Where shall we meet?
Na rynku,=in the square/*o piątej.=at five
A może=how about/trochę=a bit/później?=later | How about a bit later?
To=then/*o szóstej.=at six
Świetnie!=great/*Do jutra!=see you tomorrow
>Nic.=nothing
>Gdzie się spotkamy?=where shall we meet
>Trochę=a bit/później?=later
>Świetnie,=great/do jutra!=see you tomorrow | Great, see you tomorrow!

@beach
title: Get deckchairs at the beach
goals: Get deckchairs/Say where you'd like them/Ask about the sea
want: Two, and a windbreak. Ask how much it is./Good. Near the water, please./Never mind. Ask if the water's warm./Say thanks. Ask where the showers are.
Dzień dobry!=good morning/Może=maybe/*leżaki?=deckchairs | Good morning! Would you like some deckchairs?
Tak,=yes/dwa=two/i=and/*parawan.=a windbreak/Ile to=how much does it/kosztuje?=cost | Yes, two and a windbreak. How much is it?
Czterdzieści=forty/złotych=zloty/za=for/*cały dzień.=the whole day | Forty zloty for the whole day.
Dobrze.=good/Blisko=near/wody,=the water/poproszę.=please | Good. Near the water, please.
*Z przodu=at the front/nie ma już=there's no longer/miejsca.=any room | There's no room left at the front.
*Nie szkodzi.=never mind/Czy woda jest=is the water/*ciepła?=warm | Never mind. Is the water warm?
Zimna,=cold/ale=but/przyjemna!=nice/Uwaga na=watch out for/*fale.=the waves | Cold but nice! Watch out for the waves.
Dziękuję.=thank you/Gdzie są=where are/*prysznice?=the showers
>Dwa,=two/poproszę.=please
>Blisko=near/wody.=the water | Near the water.
>Nie szkodzi.=never mind | Never mind.
>Gdzie są=where are/prysznice?=the showers

@invite
twist: Your mother-in-law is coming and she only speaks fast Polish.
want: You'd love to. Ask what to bring./You'll bring a cake. Ask what time./You don't eat meat, everything else is fine./No. Ask them to send you the address.
Wpadniesz=will you come over/*w sobotę=on Saturday/*na kolację?=for dinner | Will you come over for dinner on Saturday?
*Bardzo chętnie!=I'd love to/Co=what/*przynieść?=to bring
Nic,=nothing/tylko=just/apetyt!=your appetite
Przyniosę=I'll bring/*ciasto.=a cake/O której?=what time | I'll bring a cake. What time?
O siódmej.=at seven/Jesz=do you eat/wszystko?=everything | At seven. Do you eat everything?
*Nie jem=I don't eat/mięsa,=meat/ale resztę=but the rest/tak.=yes | I don't eat meat, but I eat everything else.
Nie ma problemu.=no problem/Wiesz,=do you know/gdzie=where/mieszkamy?=we live
Nie.=no/*Wyślesz mi=will you send me/*adres?=the address
>Bardzo chętnie!=I'd love to
>O której?=what time
>Nie jem=I don't eat/mięsa.=meat
>Jaki jest=what is/adres?=the address

@guest
want: Say thanks for the invitation. You've brought a present./What a lovely house. Offer to help./Yes, a bit. It smells wonderful./You can't manage any more, but it was delicious.
Witaj!=welcome/*Wchodź.=come in
Dziękuję=thank you/*za zaproszenie!=for the invitation/To=this is/*dla ciebie.=for you | Thank you for the invitation! This is for you.
Nie trzeba było!=you shouldn't have/*Siadaj.=sit down
Jaki=what a/*ładny=lovely/*dom!=house/Mogę=can I/w czymś=with something/pomóc?=help | What a lovely house! Can I help with anything?
Nie, nie.=no, no/Masz ochotę=do you fancy/coś zjeść?=eating something | No, no. Do you fancy something to eat?
Tak,=yes/trochę.=a bit/Pięknie=wonderful/*pachnie!=it smells | Yes, a bit. It smells wonderful!
Zjedz=eat/jeszcze=more/trochę!=a little | Eat a little more!
Już=any more/*nie dam rady,=I can't manage/ale było=but it was/pyszne.=delicious | I can't manage any more, but it was delicious.
>Dziękuję=thank you/za zaproszenie!=for the invitation | Thank you for the invitation!
>Jaki=what a/ładny=lovely/dom!=house
>Tak,=yes/trochę.=a bit | Yes, a bit.
>Już=any more/nie dam rady.=I can't manage | I can't manage any more.

@nameday
twist: Everyone starts singing Sto lat, the good wishes song. Insist they join in.
want: Wish them well. You have a present for them./Yes, a little wine. Ask how many are coming./In England you only celebrate birthdays./In May. You'll have a party.
Wchodź!=come in/Dziś są=today is/moje=my/*imieniny.=name day
*Wszystkiego najlepszego!=all the best/Mam=I have/dla ciebie=for you/*prezent.=a present | All the best! I have a present for you.
Dziękuję!=thank you/Napijesz się=will you drink/czegoś?=something
Tak,=yes/trochę=a little/wina.=wine/Ile osób=how many people/*przyjdzie?=will come | Yes, a little wine. How many people are coming?
Cała=the whole/rodzina!=family | The whole family!
W Anglii=in England/*świętujemy=we celebrate/tylko=only/*urodziny.=birthdays
A=and/kiedy=when/są=are/twoje?=yours | And when's yours?
*W maju.=in May/Zrobię=I'll have/*imprezę!=a party
>Wszystkiego najlepszego!=all the best | All the best!
>Trochę=a little/wina.=wine
>Jak miło!=how lovely
>W maju.=in May

@late
want: Sorry, you'll be late. You missed the bus./In half an hour. You're taking a taxi./Yes, a beer. Tell them not to wait./You'll be there soon.
Hej,=hi/gdzie=where/jesteś?=are you
Przepraszam,=sorry/*spóźnię się.=I'll be late/Autobus=the bus/*mi uciekł.=got away from me
Kiedy=when/będziesz?=will you be here | When will you be here?
Za=in/*pół godziny.=half an hour/Biorę=I'm taking/*taksówkę.=a taxi | In half an hour. I'm taking a taxi.
*Zamówić ci=shall I order you/coś?=something
Tak,=yes/piwo.=a beer/*Nie czekaj=don't wait/na mnie.=for me
Dobrze,=OK/*nie martw się.=don't worry
*Zaraz=soon/będę!=I'll be there
>Spóźnię się.=I'll be late
>Za=in/pół godziny.=half an hour | In half an hour.
>Tak,=yes/piwo.=a beer | Yes, a beer.
>Zaraz=soon/będę!=I'll be there | I'll be there soon!

@lost
want: Your bag has gone missing./On the train, an hour ago./Your wallet and your phone./Black and small. Ask them to ring if it turns up.
Dzień dobry.=good morning/Co=what/się stało?=happened
*Zginęła mi=I've lost/*torba.=my bag | I've lost my bag.
Gdzie=where/to się stało?=did it happen | Where did it happen?
*W pociągu,=on the train/*godzinę temu.=an hour ago
Co było=what was/w środku?=inside | What was inside?
Mój=my/*portfel=wallet/i=and/*telefon.=phone
Jakiego jest=what is it/koloru?=colour
*Czarna=black/i mała.=and small/Proszę=please/*zadzwonić,=ring/jak=if/się znajdzie.=it turns up | Black and small. Please ring if it turns up.
>Zginęła mi=I've lost/torba.=my bag | I've lost my bag.
>W pociągu.=on the train
>Mój=my/portfel.=wallet
>Czarna.=black

@doctor
role: a calm doctor in a small town clinic
Proszę wejść.=please come in/Co=what/dolega?=is wrong | Please come in. What's the matter?
Od wczoraj=since yesterday/boli mnie=hurts me/*brzuch.=stomach
Czy były=was there/wymioty?=any vomiting | Any vomiting?
*Raz.=once/I=and/*kręci mi się w głowie.=I feel dizzy
Jakieś=any/*leki=medicines/na stałe?=regularly | Do you take any medicines regularly?
Nie,=no/ale mam=but I have/alergię=an allergy/*na penicylinę.=to penicillin | No, but I'm allergic to penicillin.
Proszę=please/*odpoczywać=rest/i dużo=and a lot/pić.=drink | Please rest and drink plenty.
Czy=do/*muszę=I have to/*przyjść=come/jeszcze raz?=again | Do I have to come again?
>Boli mnie=hurts me/brzuch.=stomach
>Raz.=once
>Nie,=no/żadnych.=none | No, none.
>Dobrze,=OK/dziękuję.=thank you | OK, thank you.

@breakdown
twist: Your van is on the other side of the lake, so ask if they're somewhere safe.
want: Your car won't start./On the road to the lake./You don't know. You can hear a strange noise./Say thanks. You'll wait here.
Pomoc drogowa,=breakdown service/słucham.=hello
Mój=my/samochód=car/*nie odpala.=won't start
Gdzie jest=where is/samochód?=the car | Where is the car?
*Na drodze=on the road/*nad jezioro.=to the lake | On the road to the lake.
Czy to=is it/*akumulator?=the battery
*Nie wiem.=I don't know/*Słyszę=I can hear/dziwny=a strange/*dźwięk.=noise | I don't know. I can hear a strange noise.
Będziemy=we'll be there/za pół godziny.=in half an hour
Dziękuję.=thank you/*Poczekam=I'll wait/tutaj.=here | Thank you. I'll wait here.
>Potrzebuję=I need/pomocy.=help
>Blisko=near/jeziora.=the lake | Near the lake.
>Nie wiem.=I don't know
>Poczekam=I'll wait/tutaj.=here
`;
