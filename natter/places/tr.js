PLACES.tr = `
@bakery
twist: The cheese pastries have sold out, so suggest an olive one.
want: Ask for a cheese pastry and some bread./You want wholemeal. Check it's fresh./Ask them to slice it./You'd like something sweet. Ask what's good.
Günaydın!=good morning/Ne=what/vereyim?=shall I give you
Bir=a/*peynirli poğaça=cheese pastry/ve=and/bir=a/*ekmek,=loaf of bread/lütfen.=please | A cheese pastry and a loaf of bread, please.
*Beyaz=white/mı,=is it/tam buğday mı?=or wholemeal | White bread or wholemeal?
*Tam buğday.=wholemeal/*Taze=fresh/mi?=is it | Wholemeal. Is it fresh?
*Fırından=out of the oven/yeni=just/çıktı.=it came
Güzel.=lovely/*Dilimler misiniz,=could you slice it/lütfen?=please | Lovely. Could you slice it, please?
Başka=else/bir şey?=anything
*Tatlı bir şey.=something sweet/Ne=what/önerirsiniz?=would you recommend
>Bir ekmek,=a loaf of bread/lütfen.=please
>Tam buğday,=wholemeal/lütfen.=please | Wholemeal, please.
>Dilimleyin,=slice it/lütfen.=please | Slice it, please.
>Tatlı bir şey.=something sweet

@taverna
can: get a table at a restaurant
role: a busy waiter at a restaurant by the sea
want: You haven't booked. Ask for a table for two./Outside, near the sea if possible./No problem, you'll wait./Perfect. Ask for a menu.
İyi akşamlar!=good evening/*Rezervasyonunuz=your booking/var mı?=do you have
Hayır.=no/*İki kişilik=for two people/*masa=a table/var mı?=do you have
İçeride mi,=inside/dışarıda mı?=or outside
*Dışarıda,=outside/mümkünse=if possible/denize=to the sea/*yakın.=near
On dakika=ten minutes/sonra.=later/Sorun olur mu?=is that a problem
Sorun değil,=no problem/*bekleriz.=we'll wait
Masanız=your table/*hazır.=ready/Buyurun!=this way, please | Your table's ready. This way, please!
Mükemmel!=perfect/Bir=a/*menü=menu/alabilir miyiz?=can we have | Perfect! Can we have a menu?
>İki kişilik=for two people/bir masa.=a table
>Dışarıda,=outside/lütfen.=please
>Sorun değil.=no problem
>Menü,=the menu/lütfen.=please

@order
twist: The sea bass has just run out, so offer the sea bream.
goals: Order a salad/Ask about the fish/Order some wine
want: Order a shepherd's salad first./Ask what fish they have today./Say you'll have that./Order a glass of white wine.
Hazır mısınız?=are you ready/Ne=what/alırsınız?=will you have
*Önce=first/bir=a/*çoban salatası,=shepherd's salad/lütfen.=please | First a shepherd's salad, please.
Peki=and/*ana yemek=main course/olarak?=as | And for your main course?
*Bugün=today/hangi=which/balıklar=fish/var?=do you have
*Izgara=grilled/levrek=sea bass/var,=we have/çok taze.=very fresh | We have grilled sea bass. It's very fresh.
Güzel,=lovely/onu=that/*alayım.=I'll have
İçecek=drink/ne=what/alırsınız?=will you have | What will you have to drink?
*Bir kadeh=a glass of/beyaz=white/*şarap,=wine/lütfen.=please | A glass of white wine, please.
>Bir salata,=a salad/lütfen.=please
>Balık=fish/var mı?=do you have
>Onu=that/alayım.=I'll have
>Beyaz=white/şarap.=wine

@menu
want: Ask what this dish is./Ask if it has nuts in it./You don't eat meat. Ask what they recommend./Say that's great and you'll try it.
Menü hakkında=about the menu/sorunuz=your question/var mı?=do you have
Evet.=yes/Bu=this/*yemek=dish/nedir?=what is
Domatesli,=with tomato/peynirli=with cheese/*patlıcan.=aubergine | It's aubergine with tomato and cheese.
İçinde=in it/*kuruyemiş=nuts/var mı?=is there
Yok,=no/sadece=just/*sarımsak=garlic/ve=and/baharat.=spices | No, just garlic and spices.
*Et=meat/*yemiyorum.=I don't eat/Ne=what/*önerirsiniz?=would you recommend
Zeytinyağlı=in olive oil/biber dolması.=stuffed peppers/Buranın=this place's/spesiyali.=speciality | The stuffed peppers in olive oil. They're our speciality.
Harika,=great/onu=that/*deneyeyim.=I'll try | Great, I'll try that.
>Bu=this/ne?=what
>Kuruyemiş=nuts/var mı?=is there
>Et=meat/yemiyorum.=I don't eat
>Onu=that/deneyeyim.=I'll try | I'll try that.

@bar
Merhaba!=hi/Ne=what/içersiniz?=will you drink
İki=two/*bira,=beers/lütfen.=please
Küçük mü,=small/büyük mü?=or large
Biri=one/*küçük,=small/biri=one/*büyük.=large
*Bardak=glasses/ister misiniz?=would you like
Evet,=yes/bir de=and also/*buzlu=with ice/su.=a water
Şimdi mi=now/ödeyeceksiniz,=will you pay/yoksa=or/*sonra=later/mı?=is it
*Şimdi.=now/*Şerefe!=cheers
>İki=two/bira.=beers
>Küçük=small/olsun.=make it | Make it small.
>Evet,=yes/lütfen.=please
>Şimdi.=now

@souvlaki
title: Get a doner wrap
can: order a doner wrap your way
role: a fast-talking doner seller with a queue, who uses the friendly you
twist: The chicken needs five more minutes, so offer beef straight away.
want: Two chicken wraps./No onion, but lots of pickles./Yes, and a bit of salt./To take away. Ask what you owe.
Hoş geldin!=welcome/Ne=what/vereyim?=shall I give you | Welcome! What can I get you?
İki=two/*tavuk=chicken/*dürüm,=wraps/lütfen.=please | Two chicken wraps, please.
İçinde=in it/her şey=everything/olsun mu?=shall there be
*Soğansız=without onion/olsun=make it/ama=but/bol=lots/*turşulu.=with pickles | No onion, but with lots of pickles.
İçine=in it/*patates=chips/koyayım mı?=shall I put
Evet,=yes/biraz da=and a bit of/*tuz.=salt | Yes, and a bit of salt.
Burada mı=here/yiyeceksin,=will you eat/paket mi?=or to take away | Are you eating here or taking it away?
*Paket.=to take away/*Borcum=what I owe/ne kadar?=how much
>İki=two/dürüm.=wraps | Two wraps.
>Soğansız=without onion/olsun.=make it
>Evet,=yes/lütfen.=please
>Paket,=to take away/lütfen.=please | To take away, please.

@bill
want: Say it was all very tasty./No dessert, you've eaten a lot. Ask for the bill./Together. But there's a mistake./No problem. Tell them to keep the change.
Her şey=everything/nasıldı?=how was | How was everything?
Hepsi=all of it/çok=very/*lezzetliydi.=it was tasty
*Afiyet olsun!=glad you enjoyed it/Tatlı=dessert/ister misiniz?=would you like | Glad you enjoyed it! Would you like dessert?
Hayır,=no/çok=a lot/*yedim.=I've eaten/*Hesap,=the bill/lütfen.=please
Birlikte mi,=together/ayrı mı?=or separately
*Birlikte.=together/Ama=but/burada=here/bir=a/*yanlışlık=mistake/var.=there is
Haklısınız,=you're right/özür dilerim.=I'm sorry/Hemen=right away/düzeltiyorum.=I'm fixing it | You're right, sorry. I'll fix it right away.
*Sorun değil.=no problem/*Üstü kalsın.=keep the change
>Çok=very/lezzetliydi!=it was tasty | It was very tasty!
>Hesap,=the bill/lütfen.=please
>Birlikte.=together
>Sorun değil.=no problem

@book
role: the owner of a noisy restaurant called The Seagull, on the phone
Martı Restoran,=The Seagull restaurant/buyurun.=how can I help | The Seagull restaurant, how can I help?
İyi akşamlar.=good evening/Bir masa=a table/*ayırtmak=to book/istiyorum.=I'd like
*Kaç kişi=how many people/olacaksınız?=will you be | How many of you will there be?
*Dört=four/kişi.=people/*Yarın=tomorrow/*akşam.=evening | Four people. Tomorrow evening.
Saat kaçta?=at what time
*Saat dokuzda.=at nine/*Mümkün mü?=is that possible
*Tabii.=certainly/Kimin=whose/adına?=in the name of | Certainly. What name is it under?
Adım=my name is/{n}.={n}/Çok teşekkürler!=thanks very much | My name's {n}. Thanks very much!
>Bir masa,=a table/lütfen.=please
>Dört=four/kişi.=people | Four people.
>Saat dokuzda.=at nine
>Adım=my name is/{n}.={n} | My name's {n}.

@bus
want: You're going to the centre. Ask where the stop is./Ask how often it comes./Ask where to buy a ticket./Ask which stop to get off at.
Merhaba,=hello/bir yer mi=somewhere/arıyorsunuz?=are you looking for | Hello, are you looking for somewhere?
Evet,=yes/*merkeze=to the centre/gideceğim.=I'm going/*Durak=the stop/nerede?=where is | Yes, I'm going to the centre. Where's the stop?
*Karşıda,=opposite/büfenin=the kiosk/yanında.=next to
Otobüs=the bus/*ne sıklıkta=how often/geliyor?=does it come | How often does the bus come?
Yirmi=twenty/dakikada=in minutes/bir.=once
Peki=and/*bilet=a ticket/nereden=where from/*alabilirim?=can I buy | And where can I buy a ticket?
Şuradaki=over there/*makineden.=from the machine
Teşekkürler.=thank you/Hangi=which/durakta=at the stop/*ineyim?=should I get off
>Durak=the stop/nerede?=where is
>Ne sıklıkta?=how often
>Bilet=a ticket/nereden=where from/alabilirim?=can I buy | Where can I buy a ticket?
>Hangi=which/durakta?=at the stop

@taxi
Günaydın!=good morning/Nereye=where to/gidiyoruz?=are we going
*Limana,=to the port/lütfen.=please/Ne kadar=how much/tutar?=will it cost
*Yaklaşık=about/dört yüz=four hundred/lira.=lira | About four hundred lira.
*Tamam.=OK/Biraz=a bit/*acelem var.=I'm in a hurry
Bugün=today/*trafik=traffic/çok=very/yoğun.=heavy | The traffic's very heavy today.
*Vapur=the boat/saat onda=at ten/*kalkıyor.=leaves
Yetişiriz.=we'll make it/Nerede=where/durayım?=shall I stop
*Burası=here/iyi.=is fine/Üstü kalsın.=keep the change
>Limana,=to the port/lütfen.=please
>Tamam.=OK
>Acelem var.=I'm in a hurry
>Burada,=here/lütfen.=please

@ferry
want: Two tickets for Bandırma. Ask when it leaves./The eleven o'clock. Ask how long it takes./No car, you're on foot. Ask which pier./OK. Now ask about the return.
Buyurun,=yes/nereye?=where to
Bandırma'ya=to Bandırma/iki=two/bilet.=tickets/*Ne zaman=when/kalkıyor?=does it leave | Two tickets for Bandırma. When does it leave?
Sekizde=at eight/ve=and/on birde.=at eleven | At eight and at eleven.
*On bir,=eleven/lütfen.=please/Ne kadar=how long/*sürüyor?=does it take | Eleven, please. How long does it take?
İki saat.=two hours/*Arabanız=your car/var mı?=do you have | Two hours. Do you have a car?
Hayır,=no/*yayayız.=we're on foot/Hangi=which/*iskele?=pier | No, we're on foot. Which pier?
Üç=three/numara.=number/*Erken=early/gelin.=come | Number three. Come early.
Tamam.=OK/Peki ya=and what about/*dönüş?=the return | OK. And what about the return?
>İki=two/bilet,=tickets/lütfen.=please
>On bir,=eleven/lütfen.=please | Eleven, please.
>Hayır,=no/yayayız.=we're on foot | No, we're on foot.
>Peki ya=and what about/dönüş?=the return | And what about the return?

@hire
want: A small car, for three days./Here you are. Ask if insurance is included./Point out a scratch and say you're taking a photo./OK. Ask if it's petrol or diesel.
Günaydın!=good morning/Rezervasyonunuz=your booking/var mı?=do you have
Evet,=yes/*üç günlüğüne=for three days/küçük=small/bir=a/*araba.=car
*Ehliyetiniz,=your driving licence/lütfen.=please | Your driving licence, please.
*Buyurun.=here you are/*Sigorta=insurance/dahil mi?=is it included
Evet,=yes/her şey=everything/dahil.=is included
Burada=here/bir=a/*çizik=scratch/var.=there is/*Fotoğraf=a photo/çekiyorum.=I'm taking | There's a scratch here. I'm taking a photo.
Sorun değil.=no problem/Dolu=full/depoyla=with a tank/geri getirin.=bring it back | No problem. Bring it back with a full tank.
Tamam.=OK/*Benzinli=petrol/mi,=is it/dizel mi?=or diesel | OK. Is it petrol or diesel?
>Evet,=yes/küçük=small/bir=a/araba.=car | Yes, a small car.
>Buyurun.=here you are
>Burada=here/bir=a/çizik=scratch/var.=there is | There's a scratch here.
>Benzinli=petrol/mi?=is it | Is it petrol?

@petrol
İyi akşamlar!=good evening/Ne=what/koyalım?=shall we put in
*Kurşunsuz=unleaded/benzin.=petrol/*Depoyu doldurun,=fill it up/lütfen.=please | Unleaded petrol. Fill it up, please.
*Yağı=the oil/kontrol edeyim mi?=shall I check
Hayır,=no/ama=but/*lastikleri=the tyres/kontrol eder misiniz?=could you check | No, but could you check the tyres?
*Arka=back/lastik=tyre/biraz=a bit of/hava=air/istiyor.=needs | The back tyre needs a bit of air.
Teşekkürler.=thank you/*Tuvalet=a toilet/var mı?=is there | Thank you. Is there a toilet?
Var,=there is/*sağda,=on the right/kasanın=the till/yanında.=next to
İçeride mi=inside/*ödeyeceğim?=will I pay
>Depoyu doldurun,=fill it up/lütfen.=please
>Hayır,=no/teşekkürler.=thank you
>Tuvalet=a toilet/var mı?=is there | Is there a toilet?
>İçeride mi=inside/ödeyeceğim?=will I pay

@checkin
*Hoş geldiniz!=welcome/Rezervasyonunuz=your booking/var mı?=do you have
Evet,=yes/*iki gecelik=for two nights/bir=a/*oda.=room
Pasaportunuz,=your passport/lütfen.=please
Buyurun.=here you are/*Manzarası=its view/var mı?=does it have
Evet,=yes/deniz=sea/manzaralı.=with a view/Üçüncü=third/katta.=on the floor
*Asansör=a lift/var mı?=is there
Tabii.=of course/Buyurun,=here you are/*anahtarınız.=your key | Of course. Here's your key.
Teşekkürler.=thank you/*Kahvaltı=breakfast/*saat kaçta?=at what time
>Evet,=yes/iki gecelik.=for two nights | Yes, for two nights.
>Buyurun.=here you are
>Asansör=a lift/var mı?=is there
>Kahvaltı=breakfast/saat kaçta?=at what time

@ask
Günaydın!=good morning/Bir şey=something/lazım mı?=do you need
İki=two/*havlu=towels/daha=more/alabilir miyim?=can I have | Can I have two more towels?
Tabii.=certainly/Başka=else/bir şey?=anything
İnternet=internet/*şifresi=password/ne?=what is
Kapının=the door/arkasında=behind/yazıyor.=it's written | It's written behind the door.
*Buldum.=I found it/*Yastık=the pillow/çok=very/*sert.=hard | I found it. The pillow is very hard.
Daha=more/*yumuşak=soft/bir tane=one/getireyim.=I'll bring | I'll bring a softer one.
Çok teşekkürler!=thank you very much/*Havuz=the pool/kaçta=at what time/*kapanıyor?=does it close | Thank you very much! What time does the pool close?
>İki=two/havlu,=towels/lütfen.=please
>Şifre=the password/ne?=what is
>Yastık=the pillow/çok=very/sert.=hard | The pillow is very hard.
>Kaçta=at what time/kapanıyor?=does it close | What time does it close?

@aircon
Resepsiyon,=reception/buyurun.=how can I help | Reception, how can I help?
*Klima=the air con/*çalışmıyor.=isn't working
Hangi=which/odadasınız?=room are you in
*İki yüz üç.=203/Oda=the room/çok=very/*sıcak.=hot | 203. The room is very hot.
Özür dilerim!=I'm sorry/Hemen=right away/birini=someone/gönderiyorum.=I'm sending
Teşekkürler.=thank you/*Musluk=the tap/da=too/*damlatıyor.=is dripping
Odanızı=your room/değiştirelim mi?=shall we change | Shall we change your room?
Evet,=yes/*mümkünse=if possible/*daha sessiz=quieter/bir oda.=a room | Yes, a quieter room, if possible.
>Bir=a/sorun=problem/var.=there is | There's a problem.
>İki yüz üç.=203 | 203.
>Çok teşekkürler.=thank you very much
>Evet,=yes/mümkünse.=if possible

@kiosk
want: A bottle of water and some chewing gum./Very cold. Ask for a phone charger./It's a bit expensive. Ask for a cheaper one./All right, you'll take it. You have no small change.
Günaydın!=good morning/Ne=what/vereyim?=shall I give you
Bir=a/*şişe=bottle of/su,=water/bir de=and also/*sakız.=chewing gum
Su=the water/soğuk=cold/olsun mu?=should it be
Çok=very/*soğuk=cold/olsun.=make it/Telefon=phone/*şarj aleti=charger/var mı?=do you have
Bu=this/var,=there is/üç yüz=three hundred/lira.=lira | There's this one, three hundred lira.
Biraz=a bit/*pahalı.=expensive/*Daha ucuzu=a cheaper one/var mı?=do you have | It's a bit expensive. Do you have a cheaper one?
Yok,=no/ama=but/bu=this one/*sağlam.=well made | No, but this one's well made.
Peki,=all right/alıyorum.=I'll take it/*Bozuk param=my small change/yok.=I don't have
>Bir=a/su,=water/lütfen.=please
>Evet,=yes/soğuk=cold/olsun.=make it
>Biraz=a bit/pahalı.=expensive | It's a bit expensive.
>Alıyorum.=I'll take it

@supermarket
twist: The white cheese is on offer if they buy half a kilo.
want: Ask where the eggs are./Ask for lactose-free milk./What a shame. You'd like some white cheese too./Two hundred grams.
Yardımcı=helpful/olabilir miyim?=can I be
*Yumurtalar=the eggs/nerede?=where are
*Arkada,=at the back/peynirlerin=the cheeses/yanında.=next to
*Laktozsuz=lactose-free/*süt=milk/var mı?=do you have
*Kalmadı.=there's none left/Yarın=tomorrow/sabah=morning/gelir.=it'll come in | There's none left. It'll come in tomorrow morning.
*Tüh!=what a shame/Bir de=and also/*beyaz peynir=white cheese/istiyorum.=I'd like | What a shame! I'd like some white cheese too.
Ne kadar=how much/istersiniz?=would you like
*İki yüz gram,=200 grams/lütfen.=please
>Yumurtalar=the eggs/nerede?=where are | Where are the eggs?
>Süt=milk/var mı?=do you have
>Tüh!=what a shame | What a shame!
>İki yüz gram.=200 grams

@clothes
Merhaba!=hello/Bir şey mi=something/arıyorsunuz?=are you looking for
Bir=a/*gömlek.=shirt/Bunun=of this/*mavisi=the blue one/var mı?=do you have
Kaç beden=what size/giyiyorsunuz?=do you wear | What size do you wear?
*Orta beden.=medium/*Deneyebilir miyim?=can I try it on
Tabii,=certainly/şurada,=over there/solda.=on the left
Biraz=a bit/*dar=tight/geldi.=it feels/*Daha büyüğü=a bigger one/var mı?=do you have | It's a bit tight. Do you have a bigger one?
Buyurun.=here you are/Size=you/çok=really/*yakıştı!=it suits
Teşekkürler!=thank you/*Alıyorum.=I'll take it
>Bir=a/gömlek.=shirt
>Orta beden.=medium
>Biraz=a bit/dar=tight/geldi.=it feels | It's a bit tight.
>Alıyorum.=I'll take it

@family
*Ailen=your family/kalabalık mı?=is it big | Is your family big?
Bir=a/*erkek kardeşim=brother/ve=and/bir=a/*kız kardeşim=sister/var.=I have
Çocuğun=your child/var mı?=do you have
İki tane,=two/bir=a/*oğlan,=boy/bir=a/*kız.=girl
Ne güzel!=how lovely/Kaç yaşındalar?=how old are they
Beş=five/ve=and/sekiz.=eight/Senin=your/*çocuğun=child/var mı?=do you have
Yok,=no/ama=but/çok=lots of/*yeğenim=nieces and nephews/var.=I have
Yakınlarda mı=nearby/*oturuyorlar?=do they live
>Bir=a/erkek kardeşim=brother/var.=I have | I have a brother.
>Evet,=yes/iki tane.=two
>Beş=five/ve=and/sekiz.=eight
>Yakınlarda mı=nearby/oturuyorlar?=do they live

@work
want: You work in a school./You like it but it's tiring. Ask what they do./That's very hard! Ask when their day off is./You're free at the weekend.
Ne iş=what work/yapıyorsun?=do you do
Bir=a/*okulda=in school/*çalışıyorum.=I work
*İşini=your job/seviyor musun?=do you like
Evet,=yes/ama=but/*yorucu.=tiring/Sen=you/ne iş=what work/yapıyorsun?=do you do
Bir restoranda=in a restaurant/aşçıyım,=I'm a cook/her akşam=every evening/çalışıyorum.=I work | I'm a cook in a restaurant. I work every evening.
Çok=very/*zor!=hard/*İzin günün=your day off/ne zaman?=when is | That's very hard! When's your day off?
Sadece=only/*pazartesi.=Monday | Only Monday.
Ben=I/*hafta sonu=at the weekend/boşum.=I'm free | I'm free at the weekend.
>Bir=a/okulda.=in school
>Evet,=yes/çok.=very much
>Çok=very/zor!=hard | That's very hard!
>Benim=mine/hafta sonu.=the weekend

@weather
want: Yes, very! It's raining in London./You like the sun, but it burns./They're right. Ask if it's windy in the evening./Good. You'll go for a walk later.
Bugün=today/*hava=the weather/çok=very/sıcak!=hot
Evet,=yes/çok!=very/Londra'da=in London/*yağmur yağıyor.=it's raining | Yes, very! It's raining in London.
Burada=here/her gün=every day/güneşli.=it's sunny
*Güneşi=the sun/*seviyorum=I like/ama=but/yakıyor.=it burns
Sana=for you/*şapka=a hat/ve=and/su=water/lazım.=needed
*Haklısın.=you're right/Akşam=in the evening/*rüzgâr=wind/oluyor mu?=is there
Biraz.=a bit/Hava=the weather/serinliyor.=cools down
Güzel.=good/Sonra=later/*yürüyüşe=for a walk/çıkarım.=I'll go out
>Çok=very/sıcak!=hot
>Güneşi=the sun/seviyorum.=I like
>Haklısın.=you're right
>Yürüyüşe=for a walk/çıkıyorum.=I'm going out

@plans
want: You have no plans yet. Suggest a swim./Great. Ask where you'll meet./Ask if it could be a bit later./Agree. See you tomorrow.
Yarın=tomorrow/ne=what/yapıyorsun?=are you doing
Henüz=yet/planım=my plan/yok.=there isn't/*Yüzmeye=for a swim/gidelim mi?=shall we go | I have no plans yet. Shall we go for a swim?
Sabah=in the morning/çalışıyorum.=I'm working/*Öğleden sonra=in the afternoon/olur mu?=would that be OK | I'm working in the morning. Would the afternoon be OK?
*Süper.=great/Nerede=where/*buluşalım?=shall we meet | Great. Where shall we meet?
*Meydanda,=in the square/saat beşte.=at five
Biraz=a bit/*daha geç=later/olur mu?=would that be OK | Would a bit later be OK?
Altıda=at six/o zaman.=then
*Anlaştık!=it's a deal/Yarın=tomorrow/*görüşürüz.=see you | It's a deal! See you tomorrow.
>Hiçbir şey.=nothing
>Nerede=where/buluşalım?=shall we meet
>Biraz=a bit/daha geç?=later
>Süper,=great/anlaştık!=it's a deal | Great, it's a deal!

@beach
want: Two, and an umbrella. Ask how much they are./Good. Right at the front, near the water./OK. Ask if the sea's warm./Say thanks. Ask where the showers are.
Günaydın!=good morning/*Şezlong=sunbeds/ister misiniz?=would you like
Evet,=yes/iki tane,=two/bir de=and also/*şemsiye.=an umbrella/Ne kadar?=how much
*Bütün gün=all day/beş yüz=five hundred/lira.=lira | Five hundred lira all day.
Güzel.=good/*En önde,=right at the front/suya=to the water/yakın.=near | Good. Right at the front, near the water.
Ön=front/sıra=row/*dolu.=full
Tamam.=OK/*Deniz=the sea/sıcak mı?=is it warm | OK. Is the sea warm?
Çok güzel!=it's lovely/Ama=but/deniz kestanelerine=sea urchins/*dikkat edin.=watch out for | It's lovely! But watch out for sea urchins.
Teşekkürler.=thank you/*Duşlar=the showers/nerede?=where are
>İki tane,=two/lütfen.=please
>En önde,=right at the front/lütfen.=please | Right at the front, please.
>Tamam.=OK
>Duşlar=the showers/nerede?=where are

@invite
twist: Your mother-in-law is coming and she only speaks fast Turkish.
want: You'd love to. Ask what to bring./You'll bring a dessert. Ask what time./You don't eat meat, but you eat everything else./No. Ask them to send you the address.
*Cumartesi=on Saturday/akşam yemeğine=for dinner/gelir misin?=will you come
*Çok isterim!=I'd love to/Ne=what/*getireyim?=shall I bring
Hiçbir şey,=nothing/sadece=just/*aç=hungry/gel!=come | Nothing, just come hungry!
*Tatlı=a dessert/getiririm.=I'll bring/Saat kaçta?=at what time
Sekizde.=at eight/Her şeyi=everything/yer misin?=do you eat | At eight. Do you eat everything?
Et=meat/yemiyorum=I don't eat/ama=but/*onun dışında=apart from that/her şeyi=everything/yerim.=I eat | I don't eat meat, but I eat everything else.
Sorun değil.=no problem/Evimizi=our house/biliyor musun?=do you know | No problem. Do you know our house?
Hayır.=no/*Adresi=the address/*gönderir misin?=will you send
>Çok isterim!=I'd love to
>Saat kaçta?=at what time
>Et=meat/yemiyorum.=I don't eat
>Adres=the address/ne?=what is

@guest
want: Say you're glad to be here. You've brought a present./Say their house is lovely. Offer to help./A bit. It smells wonderful./You're full. Thank the cook.
Hoş geldin!=welcome/İçeri=inside/geç.=come through
*Hoş bulduk!=glad to be here/Bu=this/*senin için.=for you
Ne gerek vardı!=you shouldn't have/Otur=sit down/lütfen.=please | You shouldn't have! Sit down, please.
*Evin=your house/çok güzel!=is lovely/*Yardım edeyim mi?=shall I help | Your house is lovely! Shall I help?
Yok, yok.=no, no/*Acıktın mı?=are you hungry
Biraz.=a bit/*Harika=wonderful/kokuyor!=it smells
Biraz daha=some more/al!=have | Have some more!
Çok=very/*doydum.=I'm full/*Eline sağlık!=thank you for cooking | I'm very full. Thank you for cooking!
>Hoş bulduk!=glad to be here
>Evin=your house/çok güzel!=is lovely | Your house is lovely!
>Biraz.=a little
>Çok=very/doydum.=I'm full | I'm very full.

@nameday
title: Go to a birthday party
can: wish someone a happy birthday
role: a delighted host whose birthday it is, using the friendly you
want: Wish them a happy birthday. You brought a present./Yes, a little fruit juice. Ask how many are coming./How lovely. You always celebrate with your family./In May. You'll have a party too.
Hoş geldin!=welcome/Bugün=today/benim=my/doğum günüm.=birthday | Welcome! It's my birthday today.
*Doğum günün kutlu olsun!=happy birthday/Sana=for you/bir=a/*hediye=present/getirdim.=I brought | Happy birthday! I brought you a present.
Teşekkürler!=thank you/Bir şey=something/içer misin?=will you drink
Evet,=yes/biraz=a little/*meyve suyu.=fruit juice/Kaç kişi=how many people/*geliyor?=are coming | Yes, a little fruit juice. How many people are coming?
Bütün=whole/*mahalle!=neighbourhood
Ne güzel!=how lovely/Ben=I/hep=always/*ailemle=with my family/*kutluyorum.=I celebrate | How lovely! I always celebrate with my family.
Seninki=yours/ne zaman?=when is
*Mayısta.=in May/Ben de=me too/parti=a party/vereceğim!=I'll have | In May. I'll have a party too!
>Doğum günün kutlu olsun!=happy birthday | Happy birthday!
>Biraz=a little/meyve suyu.=fruit juice | A little fruit juice.
>Ne güzel!=how lovely
>Mayısta.=in May

@late
want: Sorry, you'll be late. You missed the bus./About half an hour. You're taking a taxi./Yes, an ayran (a yoghurt drink). Tell them not to wait./You'll be there soon.
Alo,=hello/neredesin?=where are you | Hello, where are you?
*Kusura bakma,=sorry/*geç kalacağım.=I'll be late/Otobüsü=the bus/*kaçırdım.=I missed
Ne kadar=how long/sürer?=will it take | How long will it take?
*Yarım saat=half an hour/kadar.=about/Taksiye=a taxi/biniyorum.=I'm getting
Sana=for you/bir şey=something/sipariş edeyim mi?=shall I order
Evet,=yes/bir=an/ayran.=yoghurt drink/*Beni bekleme.=don't wait for me | Yes, an ayran. Don't wait for me.
Tamam,=OK/*merak etme.=don't worry
*Birazdan=soon/*oradayım!=I'll be there
>Geç kalacağım.=I'll be late
>Yarım saat.=half an hour
>Bir=an/ayran.=yoghurt drink | An ayran.
>Birazdan=soon/oradayım!=I'll be there | I'll be there soon!

@lost
Günaydın.=good morning/Ne oldu?=what happened
*Çantamı=my bag/*kaybettim.=I lost
En son=last/nerede=where/gördünüz?=did you see it | Where did you last see it?
*Trende,=on the train/bir saat=an hour/önce.=ago
İçinde=in it/ne=what/vardı?=was there
*Cüzdanım=my wallet/ve=and/*telefonum.=my phone
Çanta=the bag/*ne renk?=what colour | What colour is the bag?
*Siyah=black/ve=and/küçük.=small/Bulursanız=if you find it/beni=me/*arar mısınız?=will you ring
>Çantamı=my bag/kaybettim.=I lost
>Trende.=on the train
>Cüzdanım.=my wallet
>Siyah.=black

@doctor
role: a calm doctor in a small town clinic
Buyurun.=come in/Şikâyetiniz=your complaint/nedir?=what is
Dünden beri=since yesterday/*midem=my stomach/ağrıyor.=hurts
Kustunuz mu?=have you been sick
*Bir kere.=once/Ayrıca=also/*başım dönüyor.=I feel dizzy | Once. I also feel dizzy.
*İlaç=medicines/kullanıyor musunuz?=do you take
Hayır,=no/ama=but/*penisiline=to penicillin/*alerjim var.=I'm allergic
*Dinlenin=rest/ve=and/bol=plenty of/su=water/için.=drink | Rest and drink plenty of water.
*Tekrar=again/gelmem=for me to come/gerekiyor mu?=is it necessary
>Midem=my stomach/ağrıyor.=hurts
>Bir kere.=once
>Hayır,=no/kullanmıyorum.=I don't take any | No, I don't take any.
>Teşekkürler,=thank you/hocam.=doctor

@breakdown
twist: Your van is on the other side of town, so ask if they're somewhere safe.
want: Your car has broken down./You're on the beach road./You don't know. There's a noise from the engine./Say thanks. You'll wait for them here.
Yol yardım,=breakdown service/buyurun.=how can I help | Breakdown service, how can I help?
*Arabam=my car/*bozuldu.=has broken down | My car has broken down.
Neredesiniz?=where are you
*Plaj=beach/yolundayım.=I'm on the road | I'm on the beach road.
*Akü=the battery/mü=is it/bitti?=has run out | Is the battery flat?
*Bilmiyorum.=I don't know/*Motordan=from the engine/bir=a/*ses=noise/geliyor.=is coming | I don't know. There's a noise coming from the engine.
Yarım saate=within half an hour/oradayız.=we'll be there | We'll be there within half an hour.
Teşekkürler.=thank you/Sizi=you/burada=here/*bekliyorum.=I'm waiting for
>Yardıma=help/ihtiyacım var.=I need
>Plaj=beach/yolunda.=on the road | On the beach road.
>Bilmiyorum.=I don't know
>Burada=here/bekliyorum.=I'm waiting | I'm waiting here.
`;
