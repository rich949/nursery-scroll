// What makes a second go at a place different, without needing Claude.
// TURNS: one of the other person's lines changes. [place, which of their four lines, what it means now, something it doesn't mean]
// ENDS: where a place stops on your question, they answer it. [place, what they say, a question about it, the right answer, two wrong ones]
const TURNS = `cafe/3/Sorry, it's cash only today./You can pay at the door.
meet/1/Do you live round here?/Do you know anyone here?
way/1/Go straight on, then take the first right./Go back, then turn left at the lights.
market/1/Sorry, the tomatoes have run out./They're cheaper today.
table/2/I'm sorry, there's no fish left./The fish is on its way.
chemist/3/Take this twice a day, before meals./Take this once, before bed.
bakery/1/We only have white bread left./The bread isn't ready yet.
taverna/1/We only have a table inside./There's a table outside by the sea.
order/2/There's no fish today, only meat./The fish is very expensive today.
menu/2/Yes, it has nuts in it./I'll ask the kitchen.
bar/1/We only have small ones./We only have wine.
souvlaki/3/It'll be ten minutes. Is that all right?/We're closing in ten minutes.
bill/2/Sorry, the card machine isn't working./Sorry, the kitchen's closed.
book/2/Sorry, we're full tomorrow evening./We're open until nine.
bus/1/The next one's in an hour./The last one's just gone.
taxi/2/The road's closed. We'll go another way./There's no traffic today.
ferry/1/There's only one today, at eight./There aren't any today.
hire/2/No, insurance is extra./You don't need insurance.
petrol/1/It's self-service here./We've run out of unleaded.
checkin/1/Your room isn't ready yet./I can't find your booking.
ask/1/I'll bring them this afternoon./They're in the bathroom.
aircon/2/Nobody can come until tomorrow./Open the window, please.
kiosk/1/We only have small bottles./The water's free.
supermarket/1/We've run out of eggs./They're by the till.
clothes/1/We only have it in black./It's in the sale.
family/1/Are you married?/Where do they live?
work/1/How long have you worked there?/Is it far from here?
weather/1/It's going to rain tomorrow./It rained here yesterday.
plans/2/I can't tomorrow. Shall we go on Sunday?/Come to my house at five.
beach/1/There's only one left./They're free after five.
invite/2/Can you come on Sunday instead?/Can you come a bit earlier?
guest/2/Yes, please. Bring the glasses./No, sit down.
nameday/1/Thank you! Are you hungry?/Thank you! Shall we dance?
late/1/We've already started eating./I'm late too.
lost/1/Someone handed in a bag this morning./Nobody's handed in a bag.
doctor/1/What did you eat yesterday?/Where does it hurt?
breakdown/3/We can't come until this evening./Bring the car here.`.split('\n').map(x => x.split('/')).map(([id, j, en, not]) => ({ id, j: +j, en, not }));
const ENDS = `cafe/Of course. Tap it here, please./What do they want you to do?/Tap your card/Pay in cash/Come back later
chemist/Three times a day, after meals./When do you take it?/After meals/Before meals/Before bed
bakery/The apple cake. I made it this morning./What do they suggest?/Apple cake/Chocolate biscuits/A cheese pie
taverna/Of course. The fish is very good today./What's good today?/The fish/The meat/The soup
souvlaki/{0}, please./How much is it?/{0}/{1}/{2}
bus/The fourth stop, by the market./Where do you get off?/At the fourth stop/At the second stop/At the last stop
ferry/At six in the evening. Don't be late./When does it come back?/Six in the evening/Six in the morning/Nine in the evening
hire/Diesel. Be careful with that./What goes in it?/Diesel/Unleaded petrol/Nothing, it's electric
checkin/From seven to ten, downstairs./When's breakfast?/Seven to ten/Six to nine/Seven to eleven
ask/At nine in the evening./When does it close?/Nine in the evening/Five in the afternoon/It doesn't close
family/No, they live far away. I see them in the summer./When do they see them?/In the summer/At the weekend/Every day
beach/Behind the café, on the left./Where should you go?/Behind the café/Next to the car park/Down by the water
invite/I'll send it now. Ring me when you get here./What should you do when you get there?/Ring them/Wait outside/Go straight in
lost/Of course. Write your number here./What do they want you to write?/Your phone number/Your name/Your address
doctor/Yes, on Friday, if it still hurts./When do you go back?/On Friday, if it still hurts/Tomorrow morning/You don't have to`.split('\n').map(x => x.split('/')).map(([id, en, q, ...a]) => ({ id, en, q, a }));
// What the quick bite costs, and two prices that sound a bit like it.
const COSTS = { cy: ['£8', '£18', '£80'], sv: ['80 kronor', '18 kronor', '90 kronor'], pl: ['30 zloty', '13 zloty', '40 zloty'], tr: ['200 lira', '100 lira', '20 lira'], ja: ['600 yen', '800 yen', '300 yen'], zh: ['12 yuan', '20 yuan', '22 yuan'], ko: ['4,000 won', '14,000 won', '3,000 won'], ar: ['40 pounds', '14 pounds', '50 pounds'], hi: ['120 rupees', '150 rupees', '20 rupees'] };
// One line for each of TURNS, then one for each of ENDS, in the same order. text | how it sounds | the English, if it isn't the usual. A dash where it doesn't fit.
const REPLIES = {
el: `Συγγνώμη, σήμερα μόνο μετρητά.
Μένεις εδώ κοντά;
Πηγαίνετε ευθεία και μετά στο πρώτο στενό δεξιά.
Συγγνώμη, τελείωσαν οι ντομάτες.
Συγγνώμη, δεν έχει μείνει ψάρι.
Να το παίρνετε δύο φορές τη μέρα, πριν από το φαγητό.
Έχει μείνει μόνο άσπρο ψωμί.
Έχουμε τραπέζι μόνο μέσα.
Δεν έχουμε ψάρι σήμερα, μόνο κρέας.
Ναι, έχει ξηρούς καρπούς.
Έχουμε μόνο μικρές.
Θα πάρει δέκα λεπτά. Πειράζει;
Συγγνώμη, δεν δουλεύει το μηχάνημα για τις κάρτες.
Συγγνώμη, αύριο το βράδυ είμαστε γεμάτοι.
Το επόμενο είναι σε μία ώρα.
Ο δρόμος είναι κλειστός. Θα πάμε από αλλού.
Έχει μόνο ένα σήμερα, στις οκτώ.
Όχι, η ασφάλεια είναι έξτρα.
Εδώ βάζετε μόνοι σας.
Το δωμάτιό σας δεν είναι έτοιμο ακόμα.
Θα σας τις φέρω το απόγευμα.
Δεν μπορεί να έρθει κανείς πριν από αύριο.
Έχουμε μόνο μικρά μπουκάλια.
Τελείωσαν τα αυγά.
Το έχουμε μόνο σε μαύρο.
Είσαι παντρεμένος;
Πόσο καιρό δουλεύεις εκεί;
Αύριο θα βρέξει.
Αύριο δεν μπορώ. Πάμε την Κυριακή;
Έχει μείνει μόνο μία.
Μπορείς να έρθεις την Κυριακή καλύτερα;
Ναι, σε παρακαλώ. Φέρε τα ποτήρια.
Ευχαριστώ! Πεινάς;
Έχουμε αρχίσει ήδη να τρώμε.
Κάποιος έφερε μια τσάντα το πρωί.
Τι φάγατε χθες;
Δεν μπορούμε να έρθουμε πριν από το βράδυ.
Βεβαίως. Ακουμπήστε την εδώ, παρακαλώ.
Τρεις φορές τη μέρα, μετά το φαγητό.
Το κέικ με μήλο. Το έφτιαξα σήμερα το πρωί.
Βεβαίως. Το ψάρι είναι πολύ καλό σήμερα.
Οκτώ ευρώ, παρακαλώ.
Στην τέταρτη στάση, δίπλα στην αγορά.
Στις έξι το απόγευμα. Μην αργήσετε.
Ντίζελ. Προσέξτε το αυτό.
Από τις επτά μέχρι τις δέκα, κάτω.
Στις εννιά το βράδυ.
Όχι, μένουν μακριά. Τα βλέπω το καλοκαίρι.
Πίσω από το καφέ, αριστερά.
Θα σου τη στείλω τώρα. Πάρε με όταν φτάσεις.
Βεβαίως. Γράψτε εδώ το τηλέφωνό σας.
Ναι, την Παρασκευή, αν πονάει ακόμα.`,
es: `Lo siento, hoy solo en efectivo.
¿Vives por aquí?
Sigue todo recto y toma la primera a la derecha.
Lo siento, se han acabado los tomates.
Lo siento, no queda pescado.
Tómese esto dos veces al día, antes de las comidas.
Solo nos queda pan blanco.
Solo tenemos mesa dentro.
Hoy no hay pescado, solo carne.
Sí, lleva frutos secos.
Solo tenemos pequeñas.
Tarda diez minutos. ¿Te va bien?
Lo siento, no funciona el datáfono.
Lo siento, mañana por la noche estamos completos.
El próximo sale en una hora.
La calle está cortada. Vamos por otro sitio.
Hoy solo hay uno, a las ocho.
No, el seguro se paga aparte.
-
Su habitación todavía no está lista.
Se las traigo esta tarde.
No puede ir nadie hasta mañana.
Solo tenemos botellas pequeñas.
Se han acabado los huevos.
Solo la tenemos en negro.
¿Estás casado?
¿Cuánto tiempo llevas trabajando allí?
Mañana va a llover.
Mañana no puedo. ¿Vamos el domingo?
Solo queda una.
¿Puedes venir el domingo mejor?
Sí, por favor. Trae los vasos.
¡Gracias! ¿Tienes hambre?
Ya hemos empezado a comer.
Alguien ha traído un bolso esta mañana.
¿Qué comió ayer?
No podemos ir hasta esta noche.
Claro. Acércala aquí, por favor.
Tres veces al día, después de las comidas.
El bizcocho de manzana. Lo he hecho esta mañana.
Claro. El pescado está muy bueno hoy.
Son ocho euros, por favor.
En la cuarta parada, al lado del mercado.
A las seis de la tarde. No lleguéis tarde.
Diésel. Cuidado con eso.
De siete a diez, abajo.
A las nueve de la noche.
No, viven lejos. Los veo en verano.
Detrás del bar, a la izquierda.
Ahora te la mando. Llámame cuando llegues.
Claro. Escriba aquí su número.
Sí, el viernes, si le sigue doliendo.`,
fr: `Désolé, aujourd'hui on ne prend que les espèces.
Tu habites par ici ?
Allez tout droit, puis prenez la première à droite.
Désolé, il n'y a plus de tomates.
Désolé, il n'y a plus de poisson.
Prenez ça deux fois par jour, avant les repas.
Il ne nous reste que du pain blanc.
Il ne nous reste qu'une table à l'intérieur.
Il n'y a pas de poisson aujourd'hui, seulement de la viande.
Oui, il y a des noix dedans.
On n'a que des petites.
Il y en a pour dix minutes. Ça vous va ?
Désolé, le lecteur de carte ne marche pas.
Désolé, demain soir nous sommes complets.
Le prochain est dans une heure.
La rue est fermée. On va passer ailleurs.
Il n'y en a qu'un aujourd'hui, à huit heures.
Non, l'assurance est en supplément.
Ici, c'est en libre-service.
Votre chambre n'est pas encore prête.
Je vous les apporte cet après-midi.
Personne ne peut venir avant demain.
On n'a que des petites bouteilles.
Il n'y a plus d'œufs.
On ne l'a qu'en noir.
Tu es marié ?
Tu y travailles depuis combien de temps ?
Il va pleuvoir demain.
Demain, je ne peux pas. On y va dimanche ?
Il n'en reste qu'un.
Tu peux venir dimanche plutôt ?
Oui, je veux bien. Apporte les verres.
Merci ! Tu as faim ?
On a déjà commencé à manger.
Quelqu'un a rapporté un sac ce matin.
Qu'est-ce que vous avez mangé hier ?
On ne peut pas venir avant ce soir.
Bien sûr. Posez-la ici, s'il vous plaît.
Trois fois par jour, après les repas.
Le gâteau aux pommes. Je l'ai fait ce matin.
Bien sûr. Le poisson est très bon aujourd'hui.
Huit euros, s'il vous plaît.
Au quatrième arrêt, à côté du marché.
À six heures du soir. Ne soyez pas en retard.
Du diesel. Faites bien attention.
De sept heures à dix heures, en bas.
À neuf heures du soir.
Non, ils habitent loin. Je les vois en été.
Derrière le café, à gauche.
Je te l'envoie maintenant. Appelle-moi en arrivant.
Bien sûr. Écrivez votre numéro ici.
Oui, vendredi, si ça fait encore mal.`,
it: `Mi dispiace, oggi solo contanti.
Abiti da queste parti?
Vada dritto, poi prenda la prima a destra.
Mi dispiace, i pomodori sono finiti.
Mi dispiace, il pesce è finito.
Prenda questo due volte al giorno, prima dei pasti.
È rimasto solo il pane bianco.
Abbiamo solo un tavolo dentro.
Oggi non c'è pesce, solo carne.
Sì, ci sono le noci.
Abbiamo solo quelle piccole.
Ci vogliono dieci minuti. Va bene?
Mi dispiace, il POS non funziona.
Mi dispiace, domani sera siamo al completo.
Il prossimo è tra un'ora.
La strada è chiusa. Passiamo da un'altra parte.
Oggi ce n'è solo uno, alle otto.
No, l'assicurazione si paga a parte.
Qui è self-service.
La sua camera non è ancora pronta.
Glieli porto questo pomeriggio.
Non può venire nessuno fino a domani.
Abbiamo solo bottiglie piccole.
Le uova sono finite.
Ce l'abbiamo solo in nero.
Sei sposato?
Da quanto tempo lavori lì?
Domani piove.
Domani non posso. Andiamo domenica?
Ne è rimasto solo uno.
Puoi venire domenica, invece?
Sì, grazie. Porta i bicchieri.
Grazie! Hai fame?
Abbiamo già iniziato a mangiare.
Qualcuno ha portato una borsa stamattina.
Che cosa ha mangiato ieri?
Non possiamo venire prima di stasera.
Certo. La appoggi qui, per favore.
Tre volte al giorno, dopo i pasti.
La torta di mele. L'ho fatta stamattina.
Certo. Il pesce è molto buono oggi.
Otto euro, per favore.
Alla quarta fermata, vicino al mercato.
Alle sei di sera. Non fate tardi.
Diesel. Mi raccomando, attenzione.
Dalle sette alle dieci, al piano di sotto.
Alle nove di sera.
No, abitano lontano. Li vedo d'estate.
Dietro il bar, a sinistra.
Te lo mando adesso. Chiamami quando arrivi.
Certo. Scriva qui il suo numero.
Sì, venerdì, se fa ancora male.`,
de: `Tut mir leid, heute nur Barzahlung.
Wohnst du hier in der Nähe?
Gehen Sie geradeaus und dann die erste rechts.
Tut mir leid, die Tomaten sind aus.
Tut mir leid, der Fisch ist aus.
Nehmen Sie das zweimal am Tag, vor dem Essen.
Wir haben nur noch helles Brot.
Wir haben nur drinnen einen Tisch.
Heute gibt es keinen Fisch, nur Fleisch.
Ja, da sind Nüsse drin.
Wir haben nur kleine.
Das dauert zehn Minuten. Ist das in Ordnung?
Tut mir leid, das Kartengerät geht nicht.
Tut mir leid, morgen Abend sind wir voll.
Der nächste kommt in einer Stunde.
Die Straße ist gesperrt. Wir fahren anders.
Heute fährt nur eine, um acht.
Nein, die Versicherung kostet extra.
Hier tanken Sie selbst.
Ihr Zimmer ist noch nicht fertig.
Ich bringe sie Ihnen heute Nachmittag.
Vor morgen kann niemand kommen.
Wir haben nur kleine Flaschen.
Die Eier sind aus.
Das haben wir nur in Schwarz.
Bist du verheiratet?
Wie lange arbeitest du schon dort?
Morgen regnet es.
Morgen kann ich nicht. Gehen wir am Sonntag?
Es ist nur noch einer da.
Kannst du lieber am Sonntag kommen?
Ja, bitte. Bring die Gläser mit.
Danke! Hast du Hunger?
Wir haben schon angefangen zu essen.
Heute Morgen hat jemand eine Tasche abgegeben.
Was haben Sie gestern gegessen?
Wir können erst heute Abend kommen.
Natürlich. Halten Sie sie bitte hier dran.
Dreimal am Tag, nach dem Essen.
Den Apfelkuchen. Den habe ich heute Morgen gebacken.
Natürlich. Der Fisch ist heute sehr gut.
Acht Euro, bitte.
An der vierten Haltestelle, beim Markt.
Um sechs Uhr abends. Kommen Sie nicht zu spät.
Diesel. Passen Sie da gut auf.
Von sieben bis zehn, unten.
Um neun Uhr abends.
Nein, sie wohnen weit weg. Ich sehe sie im Sommer.
Hinter dem Café, auf der linken Seite.
Ich schicke sie dir gleich. Ruf mich an, wenn du da bist.
Natürlich. Schreiben Sie hier Ihre Nummer auf.
Ja, am Freitag, wenn es noch wehtut.`,
cy: `Sori, dim ond arian parod heddiw.
Wyt ti'n byw ffordd hyn?
Ewch yn syth ymlaen, wedyn y cyntaf ar y dde.
Sori, mae'r tomatos wedi gorffen.
Sori, does dim pysgod ar ôl.
Cymerwch hwn ddwywaith y dydd, cyn bwyd.
Dim ond bara gwyn sy ar ôl.
Dim ond bwrdd tu mewn sy gyda ni.
Does dim pysgod heddiw, dim ond cig.
Oes, mae cnau ynddo fe.
Dim ond rhai bach sy gyda ni.
Bydd e'n ddeg munud. Ydy hynny'n iawn?
Sori, dyw'r peiriant cardiau ddim yn gweithio.
Sori, dyn ni'n llawn nos yfory.
Mae'r un nesa mewn awr.
Mae'r ffordd ar gau. Awn ni ffordd arall.
Dim ond un sy heddiw, am wyth.
Na, mae'r yswiriant yn ychwanegol.
Hunanwasanaeth yw hi fan hyn.
Dyw'ch stafell chi ddim yn barod eto.
Bydda i'n dod â nhw y prynhawn 'ma.
All neb ddod tan yfory.
Dim ond poteli bach sy gyda ni.
Mae'r wyau wedi gorffen.
Dim ond mewn du mae e gyda ni.
Wyt ti'n briod?
Ers faint wyt ti'n gweithio yno?
Mae hi'n mynd i fwrw glaw yfory.
Alla i ddim yfory. Awn ni ddydd Sul?
Dim ond un sy ar ôl.
Allet ti ddod ddydd Sul yn lle hynny?
Ie, plîs. Dere â'r gwydrau.
Diolch! Oes eisiau bwyd arnat ti?
Dyn ni wedi dechrau bwyta'n barod.
Daeth rhywun â bag i mewn bore 'ma.
Beth fwytoch chi ddoe?
Allwn ni ddim dod tan heno.
Wrth gwrs. Rhowch e fan hyn, os gwelwch yn dda.
Tair gwaith y dydd, ar ôl bwyd.
Y deisen afal. Wnes i hi bore 'ma.
Wrth gwrs. Mae'r pysgod yn dda iawn heddiw.
Wyth punt, os gwelwch yn dda.
Y pedwerydd stop, wrth y farchnad.
Am chwech o'r gloch y nos. Peidiwch â bod yn hwyr.
Diesel. Byddwch yn ofalus.
O saith tan ddeg, lawr llawr.
Am naw o'r gloch y nos.
Nac ydyn, maen nhw'n byw'n bell. Dw i'n eu gweld nhw yn yr haf.
Tu ôl i'r caffi, ar y chwith.
Anfona i fe nawr. Ffonia fi pan fyddi di yma.
Wrth gwrs. Ysgrifennwch eich rhif fan hyn.
Oes, ddydd Gwener, os yw e'n dal i frifo.`,
pt: `Desculpe, hoje só em dinheiro.
Moras por aqui?
Siga em frente e depois vire na primeira à direita.
Desculpe, os tomates acabaram.
Desculpe, já não há peixe.
Tome isto duas vezes por dia, antes das refeições.
Só temos pão branco.
Só temos mesa lá dentro.
Hoje não há peixe, só carne.
Sim, tem frutos secos.
Só temos das pequenas.
Demora dez minutos. Pode ser?
Desculpe, o multibanco não está a funcionar.
Desculpe, amanhã à noite estamos cheios.
O próximo é daqui a uma hora.
A rua está cortada. Vamos por outro lado.
Hoje só há um, às oito.
Não, o seguro é à parte.
Aqui é self-service.
O seu quarto ainda não está pronto.
Trago-lhas esta tarde.
Ninguém pode ir aí antes de amanhã.
Só temos garrafas pequenas.
Os ovos acabaram.
Só temos em preto.
És casado?
Há quanto tempo trabalhas lá?
Amanhã vai chover.
Amanhã não posso. Vamos no domingo?
Só resta uma.
Podes vir antes no domingo?
Sim, por favor. Traz os copos.
Obrigada! Tens fome?
Já começámos a comer.
Alguém entregou uma mala hoje de manhã.
O que é que comeu ontem?
Só podemos ir aí à noite.
Claro. Encoste aqui, por favor.
Três vezes por dia, depois das refeições.
O bolo de maçã. Fiz hoje de manhã.
Claro. O peixe está muito bom hoje.
Oito euros, por favor.
Na quarta paragem, ao lado do mercado.
Às seis da tarde. Não se atrasem.
Gasóleo. Tenha cuidado com isso.
Das sete às dez, lá em baixo.
Às nove da noite.
Não, moram longe. Vejo-os no verão.
Atrás do café, à esquerda.
Mando-te já. Liga-me quando chegares.
Claro. Escreva aqui o seu número.
Sim, na sexta-feira, se ainda doer.`,
nl: `Sorry, vandaag alleen contant.
Woon je hier in de buurt?
Ga rechtdoor en neem dan de eerste rechts.
Sorry, de tomaten zijn op.
Sorry, de vis is op.
Neem dit twee keer per dag, voor het eten.
We hebben alleen nog wit brood.
We hebben alleen binnen nog een tafel.
Vandaag geen vis, alleen vlees.
Ja, er zitten noten in.
We hebben alleen kleine.
Het duurt tien minuten. Is dat goed?
Sorry, het pinapparaat doet het niet.
Sorry, morgenavond zitten we vol.
De volgende komt over een uur.
De weg is dicht. We gaan anders rijden.
Er gaat er vandaag maar één, om acht uur.
Nee, de verzekering is extra.
Het is hier zelf tanken.
Uw kamer is nog niet klaar.
Ik breng ze vanmiddag.
Er kan pas morgen iemand komen.
We hebben alleen kleine flesjes.
De eieren zijn op.
We hebben het alleen in het zwart.
Ben je getrouwd?
Hoe lang werk je daar al?
Morgen gaat het regenen.
Morgen kan ik niet. Zullen we zondag gaan?
Er is er nog maar één.
Kun je ook op zondag komen?
Ja, graag. Neem de glazen maar mee.
Dank je! Heb je honger?
We zijn al begonnen met eten.
Iemand heeft vanochtend een tas gebracht.
Wat heeft u gisteren gegeten?
We kunnen pas vanavond komen.
Natuurlijk. Houd hem hier maar tegenaan.
Drie keer per dag, na het eten.
De appeltaart. Die heb ik vanochtend gebakken.
Natuurlijk. De vis is heel goed vandaag.
Acht euro, alsjeblieft.
Bij de vierde halte, naast de markt.
Om zes uur 's avonds. Kom niet te laat.
Diesel. Let daar goed op.
Van zeven tot tien, beneden.
Om negen uur 's avonds.
Nee, ze wonen ver weg. Ik zie ze in de zomer.
Achter het café, aan de linkerkant.
Ik stuur het nu. Bel me als je er bent.
Natuurlijk. Schrijf hier uw nummer op.
Ja, op vrijdag, als het dan nog pijn doet.`,
sv: `Tyvärr, bara kontanter i dag.
Bor du här i närheten?
Gå rakt fram och ta sedan första till höger.
Tyvärr, tomaterna är slut.
Tyvärr, fisken är slut.
Ta den här två gånger om dagen, före maten.
Vi har bara ljust bröd kvar.
Vi har bara bord inne.
Vi har ingen fisk i dag, bara kött.
Ja, det är nötter i.
Vi har bara små.
Det tar tio minuter. Går det bra?
Tyvärr, kortmaskinen fungerar inte.
Tyvärr, det är fullt i morgon kväll.
Nästa går om en timme.
Vägen är avstängd. Vi åker en annan väg.
Det går bara en i dag, klockan åtta.
Nej, försäkringen kostar extra.
Här tankar man själv.
Ditt rum är inte klart än.
Jag kommer med dem i eftermiddag.
Ingen kan komma förrän i morgon.
Vi har bara små flaskor.
Äggen är slut.
Vi har den bara i svart.
Är du gift?
Hur länge har du jobbat där?
Det ska regna i morgon.
Jag kan inte i morgon. Ska vi gå på söndag?
Det finns bara en kvar.
Kan du komma på söndag i stället?
Ja, tack. Ta med glasen.
Tack! Är du hungrig?
Vi har redan börjat äta.
Någon lämnade in en väska i morse.
Vad åt du i går?
Vi kan inte komma förrän i kväll.
Javisst. Håll det här, tack.
Tre gånger om dagen, efter maten.
Äppelkakan. Jag bakade den i morse.
Javisst. Fisken är väldigt god i dag.
Åttio kronor, tack.
Vid fjärde hållplatsen, bredvid torget.
Klockan sex på kvällen. Kom inte för sent.
Diesel. Var försiktig med det.
Från sju till tio, på nedervåningen.
Klockan nio på kvällen.
Nej, de bor långt bort. Jag träffar dem på sommaren.
Bakom kaféet, till vänster.
Jag skickar den nu. Ring mig när du är framme.
Självklart. Skriv ditt nummer här.
Ja, på fredag, om det fortfarande gör ont.`,
pl: `Przepraszam, dzisiaj tylko gotówka.
Mieszkasz gdzieś tutaj?
Proszę iść prosto, a potem skręcić w pierwszą w prawo.
Przykro mi, pomidory się skończyły.
Przykro mi, ryba się skończyła.
Proszę to brać dwa razy dziennie, przed jedzeniem.
Został nam tylko biały chleb.
Mamy tylko stolik w środku.
Dzisiaj nie ma ryby, tylko mięso.
Tak, są w tym orzechy.
Mamy tylko małe.
To potrwa dziesięć minut. Może być?
Przepraszam, terminal nie działa.
Przykro mi, jutro wieczorem mamy komplet.
Następny jest za godzinę.
Droga jest zamknięta. Pojedziemy inaczej.
Dzisiaj jest tylko jeden, o ósmej.
Nie, ubezpieczenie jest dodatkowo płatne.
-
Pokój nie jest jeszcze gotowy.
Przyniosę je po południu.
Nikt nie może przyjść przed jutrem.
Mamy tylko małe butelki.
Jajka się skończyły.
Mamy to tylko w czarnym kolorze.
Masz żonę albo męża? | | Are you married?
Jak długo tam pracujesz?
Jutro będzie padać.
Jutro nie mogę. Pójdziemy w niedzielę?
Został tylko jeden.
Możesz przyjść w niedzielę?
Tak, poproszę. Przynieś szklanki.
Dziękuję! Jesteś głodny?
Już zaczęliśmy jeść.
Ktoś dzisiaj rano przyniósł torbę.
Co pan wczoraj jadł?
Możemy przyjechać dopiero wieczorem.
Oczywiście. Proszę ją tu przyłożyć.
Trzy razy dziennie, po jedzeniu.
Szarlotka. Upiekłam ją dzisiaj rano.
Oczywiście. Ryba jest dzisiaj bardzo dobra.
Trzydzieści złotych, proszę.
Na czwartym przystanku, obok targu.
O szóstej wieczorem. Proszę się nie spóźnić.
Diesel. Proszę na to uważać.
Od siódmej do dziesiątej, na dole.
O dziewiątej wieczorem.
Nie, mieszkają daleko. Widuję ich latem.
Za kawiarnią, po lewej stronie.
Zaraz wyślę. Zadzwoń, jak będziesz na miejscu.
Oczywiście. Proszę tu napisać swój numer.
Tak, w piątek, jeśli nadal będzie bolało.`,
tr: `Kusura bakmayın, bugün sadece nakit.
Buralarda mı oturuyorsun?
Düz gidin, sonra ilk sağa dönün.
Kusura bakmayın, domates bitti.
Kusura bakmayın, balık kalmadı.
Bunu günde iki kez, yemekten önce alın.
Sadece beyaz ekmek kaldı.
Sadece içeride masamız var.
Bugün balık yok, sadece et var.
Evet, içinde kuruyemiş var.
Sadece küçük var.
On dakika sürer. Olur mu?
Kusura bakmayın, kart makinesi çalışmıyor.
Kusura bakmayın, yarın akşam doluyuz.
Bir sonraki bir saat sonra.
Yol kapalı. Başka yoldan gideceğiz.
Bugün sadece bir tane var, saat sekizde.
Hayır, sigorta ayrıca ücretli.
Burada kendiniz dolduruyorsunuz.
Odanız henüz hazır değil.
Öğleden sonra getiririm.
Yarına kadar kimse gelemez.
Sadece küçük şişe var.
Yumurta bitti.
Sadece siyahı var.
Evli misin?
Ne zamandır orada çalışıyorsun?
Yarın yağmur yağacak.
Yarın gelemem. Pazar günü gidelim mi?
Sadece bir tane kaldı.
Onun yerine pazar günü gelebilir misin?
Evet, lütfen. Bardakları getir.
Teşekkürler! Aç mısın?
Yemeğe başladık bile.
Bu sabah biri bir çanta getirdi.
Dün ne yediniz?
Akşama kadar gelemeyiz.
Tabii. Buraya dokundurun lütfen.
Günde üç kez, yemekten sonra.
Elmalı kek. Bu sabah yaptım.
Tabii. Balık bugün çok güzel.
İki yüz lira lütfen.
Dördüncü durakta, pazarın yanında.
Akşam altıda. Geç kalmayın.
Dizel. Buna dikkat edin.
Yediden ona kadar, aşağıda.
Akşam dokuzda.
Hayır, uzakta oturuyorlar. Yazın görüyorum.
Kafenin arkasında, solda.
Şimdi gönderiyorum. Gelince beni ara.
Tabii. Numaranızı buraya yazın.
Evet, cuma günü, hâlâ ağrıyorsa.`,
ja: `すみません、今日は現金だけです。 | Sumimasen, kyō wa genkin dake desu.
この近くに住んでいますか？ | Kono chikaku ni sunde imasu ka?
まっすぐ行って、一つ目の角を右に曲がってください。 | Massugu itte, hitotsu-me no kado o migi ni magatte kudasai.
すみません、トマトは売り切れました。 | Sumimasen, tomato wa urikiremashita.
申し訳ありません、魚はもうありません。 | Mōshiwake arimasen, sakana wa mō arimasen.
これを一日二回、食前に飲んでください。 | Kore o ichinichi ni-kai, shokuzen ni nonde kudasai.
白いパンしか残っていません。 | Shiroi pan shika nokotte imasen.
席は中だけです。 | Seki wa naka dake desu.
今日は魚がありません。肉だけです。 | Kyō wa sakana ga arimasen. Niku dake desu. | | 3
はい、ナッツが入っています。 | Hai, nattsu ga haitte imasu.
小さいのしかありません。 | Chiisai no shika arimasen.
十分かかります。いいですか？ | Juppun kakarimasu. Ii desu ka?
すみません、カードの機械が壊れています。 | Sumimasen, kādo no kikai ga kowarete imasu.
すみません、明日の夜はいっぱいです。 | Sumimasen, ashita no yoru wa ippai desu.
次は一時間後です。 | Tsugi wa ichijikan-go desu.
道が通れません。別の道で行きます。 | Michi ga tōremasen. Betsu no michi de ikimasu.
今日は八時の一本だけです。 | Kyō wa hachiji no ippon dake desu.
いいえ、保険は別料金です。 | Iie, hoken wa betsu ryōkin desu.
ここはセルフサービスです。 | Koko wa serufu sābisu desu.
お部屋の準備がまだできていません。 | O-heya no junbi ga mada dekite imasen.
午後にお持ちします。 | Gogo ni o-mochi shimasu.
明日まで誰も行けません。 | Ashita made dare mo ikemasen.
小さいボトルしかありません。 | Chiisai botoru shika arimasen.
卵は売り切れました。 | Tamago wa urikiremashita.
黒しかありません。 | Kuro shika arimasen.
結婚していますか？ | Kekkon shite imasu ka?
そこでどのくらい働いていますか？ | Soko de dono kurai hataraite imasu ka?
明日は雨が降ります。 | Ashita wa ame ga furimasu.
明日はだめなんです。日曜日に行きましょうか？ | Ashita wa dame nan desu. Nichiyōbi ni ikimashō ka?
あと一つしかありません。 | Ato hitotsu shika arimasen.
代わりに日曜日に来られますか？ | Kawari ni nichiyōbi ni koraremasu ka?
はい、お願いします。グラスを持ってきてください。 | Hai, onegai shimasu. Gurasu o motte kite kudasai.
ありがとう！おなかすいていますか？ | Arigatō! Onaka suite imasu ka?
もう食べ始めています。 | Mō tabe-hajimete imasu.
今朝、誰かがかばんを届けてくれました。 | Kesa, dareka ga kaban o todokete kuremashita.
昨日、何を食べましたか？ | Kinō, nani o tabemashita ka?
夜まで行けません。 | Yoru made ikemasen.
はい。ここにタッチしてください。 | Hai. Koko ni tatchi shite kudasai.
一日三回、食後です。 | Ichinichi san-kai, shokugo desu.
りんごのケーキです。今朝作りました。 | Ringo no kēki desu. Kesa tsukurimashita.
かしこまりました。今日は魚がとてもおいしいですよ。 | Kashikomarimashita. Kyō wa sakana ga totemo oishii desu yo.
六百円です。 | Roppyaku en desu.
四つ目のバス停です。市場のそばです。 | Yottsu-me no basutei desu. Ichiba no soba desu.
夕方六時です。遅れないでください。 | Yūgata rokuji desu. Okurenaide kudasai.
軽油です。気をつけてください。 | Keiyu desu. Ki o tsukete kudasai.
七時から十時まで、下の階です。 | Shichiji kara jūji made, shita no kai desu.
夜九時です。 | Yoru kuji desu.
いいえ、遠くに住んでいます。夏に会います。 | Iie, tōku ni sunde imasu. Natsu ni aimasu.
カフェの裏の、左側です。 | Kafe no ura no, hidari-gawa desu.
今送ります。着いたら電話してください。 | Ima okurimasu. Tsuitara denwa shite kudasai.
もちろんです。ここに電話番号を書いてください。 | Mochiron desu. Koko ni denwa bangō o kaite kudasai.
はい、まだ痛かったら、金曜日に来てください。 | Hai, mada itakattara, kin'yōbi ni kite kudasai.`,
zh: `不好意思，今天只收现金。 | Bù hǎoyìsi, jīntiān zhǐ shōu xiànjīn.
你住在这附近吗？ | Nǐ zhù zài zhè fùjìn ma?
一直走，然后在第一个路口右转。 | Yìzhí zǒu, ránhòu zài dì-yī ge lùkǒu yòuzhuǎn.
不好意思，西红柿卖完了。 | Bù hǎoyìsi, xīhóngshì mài wán le.
不好意思，鱼没有了。 | Bù hǎoyìsi, yú méiyǒu le.
这个药一天吃两次，饭前吃。 | Zhège yào yì tiān chī liǎng cì, fàn qián chī.
只剩白面包了。 | Zhǐ shèng bái miànbāo le.
只有里面有位子。 | Zhǐyǒu lǐmiàn yǒu wèizi.
今天没有鱼，只有肉。 | Jīntiān méiyǒu yú, zhǐyǒu ròu.
有，里面有坚果。 | Yǒu, lǐmiàn yǒu jiānguǒ.
我们只有小的。 | Wǒmen zhǐyǒu xiǎo de.
要等十分钟，可以吗？ | Yào děng shí fēnzhōng, kěyǐ ma?
不好意思，刷卡机坏了。 | Bù hǎoyìsi, shuākǎ jī huài le.
不好意思，明天晚上满了。 | Bù hǎoyìsi, míngtiān wǎnshang mǎn le.
下一班要等一个小时。 | Xià yì bān yào děng yí ge xiǎoshí.
这条路封了，我们走别的路。 | Zhè tiáo lù fēng le, wǒmen zǒu bié de lù.
今天只有一班，八点的。 | Jīntiān zhǐyǒu yì bān, bā diǎn de.
不包括，保险要另外付钱。 | Bù bāokuò, bǎoxiǎn yào lìngwài fù qián.
这里是自助加油。 | Zhèlǐ shì zìzhù jiāyóu.
您的房间还没准备好。 | Nín de fángjiān hái méi zhǔnbèi hǎo.
我下午给您拿来。 | Wǒ xiàwǔ gěi nín ná lái.
明天才有人能来。 | Míngtiān cái yǒu rén néng lái.
我们只有小瓶的。 | Wǒmen zhǐyǒu xiǎo píng de.
鸡蛋卖完了。 | Jīdàn mài wán le.
只有黑色的。 | Zhǐyǒu hēisè de.
你结婚了吗？ | Nǐ jiéhūn le ma?
你在那儿工作多久了？ | Nǐ zài nàr gōngzuò duō jiǔ le?
明天要下雨。 | Míngtiān yào xià yǔ.
明天我不行，星期天去好吗？ | Míngtiān wǒ bù xíng, xīngqītiān qù hǎo ma?
只剩一把了。 | Zhǐ shèng yì bǎ le.
你改星期天来，行吗？ | Nǐ gǎi xīngqītiān lái, xíng ma?
好啊，帮我拿一下杯子。 | Hǎo a, bāng wǒ ná yíxià bēizi.
谢谢！你饿吗？ | Xièxie! Nǐ è ma?
我们已经开始吃了。 | Wǒmen yǐjīng kāishǐ chī le.
今天早上有人送来一个包。 | Jīntiān zǎoshang yǒu rén sòng lái yí ge bāo.
你昨天吃了什么？ | Nǐ zuótiān chī le shénme?
我们晚上才能到。 | Wǒmen wǎnshang cái néng dào.
可以，请在这儿刷一下。 | Kěyǐ, qǐng zài zhèr shuā yíxià.
一天三次，饭后吃。 | Yì tiān sān cì, fàn hòu chī.
苹果蛋糕，今天早上刚做的。 | Píngguǒ dàngāo, jīntiān zǎoshang gāng zuò de.
好的，今天的鱼很不错。 | Hǎo de, jīntiān de yú hěn búcuò.
一共十二块。 | Yígòng shí'èr kuài.
第四站下，在市场旁边。 | Dì-sì zhàn xià, zài shìchǎng pángbiān.
晚上六点。别迟到。 | Wǎnshang liù diǎn. Bié chídào.
柴油，要注意。 | Cháiyóu, yào zhùyì.
七点到十点，在楼下。 | Qī diǎn dào shí diǎn, zài lóuxià.
晚上九点。 | Wǎnshang jiǔ diǎn.
不近，他们住得很远。我夏天去看他们。 | Bú jìn, tāmen zhù de hěn yuǎn. Wǒ xiàtiān qù kàn tāmen.
在咖啡馆后面，左边。 | Zài kāfēiguǎn hòumiàn, zuǒbiān.
我现在就发给你。到了给我打电话。 | Wǒ xiànzài jiù fā gěi nǐ. Dào le gěi wǒ dǎ diànhuà.
当然。请把您的电话号码写在这儿。 | Dāngrán. Qǐng bǎ nín de diànhuà hàomǎ xiě zài zhèr.
如果还疼，星期五再来。 | Rúguǒ hái téng, xīngqīwǔ zài lái. | If it still hurts, come back on Friday.`,
ko: `죄송해요, 오늘은 현금만 돼요. | Joesonghaeyo, oneureun hyeongeumman dwaeyo.
이 근처에 살아요? | I geuncheoe sarayo?
쭉 가다가 첫 번째 길에서 오른쪽으로 가세요. | Jjuk gadaga cheot beonjjae gireseo oreunjjogeuro gaseyo.
죄송해요, 토마토가 다 나갔어요. | Joesonghaeyo, tomatoga da nagasseoyo.
죄송합니다, 생선이 다 떨어졌어요. | Joesonghamnida, saengseoni da tteoreojyeosseoyo.
하루에 두 번, 식사 전에 드세요. | Harue du beon, siksa jeone deuseyo.
흰 빵만 남았어요. | Huin ppangman namasseoyo.
안에만 자리가 있어요. | Aneman jariga isseoyo.
오늘은 생선이 없고 고기만 있어요. | Oneureun saengseoni eopgo gogiman isseoyo.
네, 견과류가 들어 있어요. | Ne, gyeongwaryuga deureo isseoyo.
작은 것만 있어요. | Jageun geonman isseoyo.
십 분 걸려요. 괜찮으세요? | Sip bun geollyeoyo. Gwaenchaneuseyo?
죄송해요, 카드 기계가 고장 났어요. | Joesonghaeyo, kadeu gigyega gojang nasseoyo.
죄송합니다, 내일 저녁은 자리가 다 찼어요. | Joesonghamnida, naeil jeonyeogeun jariga da chasseoyo.
다음 버스는 한 시간 뒤에 와요. | Da-eum beoseuneun han sigan dwie wayo.
길이 막혀 있어서 다른 길로 갈게요. | Giri makyeo isseoseo dareun gillo galgeyo.
오늘은 여덟 시에 하나밖에 없어요. | Oneureun yeodeol sie hanabakke eopseoyo.
아니요, 보험은 따로 내셔야 해요. | Aniyo, boheomeun ttaro naesyeoya haeyo.
여기는 셀프 주유소예요. | Yeogineun selpeu juyusoyeyo.
방이 아직 준비가 안 됐어요. | Bangi ajik junbiga an dwaesseoyo.
오후에 갖다 드릴게요. | Ohue gatda deurilgeyo.
내일까지는 아무도 못 가요. | Naeilkkajineun amudo mot gayo.
작은 병만 있어요. | Jageun byeongman isseoyo.
계란이 다 떨어졌어요. | Gyerani da tteoreojyeosseoyo.
검은색만 있어요. | Geomeunsaengman isseoyo.
결혼했어요? | Gyeolhonhaesseoyo?
거기서 일한 지 얼마나 됐어요? | Geogiseo ilhan ji eolmana dwaesseoyo?
내일은 비가 올 거예요. | Naeireun biga ol geoyeyo.
내일은 안 돼요. 일요일에 갈까요? | Naeireun an dwaeyo. Iryoire galkkayo?
하나밖에 안 남았어요. | Hanabakke an namasseoyo.
대신 일요일에 올 수 있어요? | Daesin iryoire ol su isseoyo?
네, 부탁해요. 컵 좀 가져다주세요. | Ne, butakaeyo. Keop jom gajyeodajuseyo.
고마워요! 배고파요? | Gomawoyo! Baegopayo?
우리는 벌써 먹기 시작했어요. | Urineun beolsseo meokgi sijakaesseoyo.
오늘 아침에 누가 가방을 가져왔어요. | Oneul achime nuga gabangeul gajyeowasseoyo.
어제 뭐 드셨어요? | Eoje mwo deusyeosseoyo?
저녁까지는 못 가요. | Jeonyeokkkajineun mot gayo.
그럼요. 여기에 대 주세요. | Geureomyo. Yeogie dae juseyo.
하루에 세 번, 식사 후에 드세요. | Harue se beon, siksa hue deuseyo.
사과 케이크요. 오늘 아침에 만들었어요. | Sagwa keikeuyo. Oneul achime mandeureosseoyo.
그럼요. 오늘 생선이 아주 좋아요. | Geureomyo. Oneul saengseoni aju joayo.
사천 원입니다. | Sacheon wonimnida.
네 번째 정류장에서 내리세요. 시장 옆이에요. | Ne beonjjae jeongnyujangeseo naeriseyo. Sijang yeopieyo.
저녁 여섯 시예요. 늦지 마세요. | Jeonyeok yeoseot siyeyo. Neutji maseyo.
경유예요. 조심하세요. | Gyeongyuyeyo. Josimhaseyo.
일곱 시부터 열 시까지, 아래층에서요. | Ilgop sibuteo yeol sikkaji, araecheungeseoyo.
저녁 아홉 시예요. | Jeonyeok ahop siyeyo.
아니요, 멀리 살아요. 여름에 만나요. | Aniyo, meolli sarayo. Yeoreume mannayo.
카페 뒤, 왼쪽에 있어요. | Kape dwi, oenjjoge isseoyo.
지금 보낼게요. 도착하면 전화하세요. | Jigeum bonaelgeyo. Dochakamyeon jeonhwahaseyo.
그럼요. 여기에 전화번호를 적어 주세요. | Geureomyo. Yeogie jeonhwabeonhoreul jeogeo juseyo.
네, 계속 아프면 금요일에 오세요. | Ne, gyesok apeumyeon geumyoire oseyo.`,
ar: `آسف، النهارده كاش بس. | Asif, en-naharda kash bass.
إنت ساكن قريب من هنا؟ | Inta sakin 'urayyib min hina?
امشي على طول وبعدين خد أول يمين. | Imshi ʿala tul wi-baʿdein khud awwil yimin.
آسف، الطماطم خلصت. | Asif, et-tamatim khilsit.
آسف، السمك خلص. | Asif, es-samak khilis.
خد ده مرتين في اليوم قبل الأكل. | Khud da marritein fel-yom 'abl el-akl.
فاضل عيش أبيض بس. | Fadil ʿeish abyad bass.
عندنا ترابيزة جوه بس. | ʿAndina tarabeiza guwwa bass.
مفيش سمك النهارده، لحمة بس. | Mafish samak en-naharda, lahma bass.
أيوه، فيه مكسرات. | Aywa, fih mikassarat.
عندنا صغير بس. | ʿAndina sughayyar bass.
هياخد عشر دقايق. ماشي؟ | Hayakhud ʿashar da'ayi'. Mashi?
آسف، مكنة الكارت مش شغالة. | Asif, makanit el-kart mish shaghghala.
آسف، بكره بالليل كله محجوز. | Asif, bukra bel-leil kullu mahguz.
اللي بعده كمان ساعة. | Illi baʿdu kaman saʿa.
الطريق مقفول. هنروح من طريق تاني. | Et-tari' ma'ful. Hanruh min tari' tani.
فيه واحدة بس النهارده، الساعة تمانية. | Fih wahda bass en-naharda, es-saʿa tamanya.
لأ، التأمين لوحده. | La', et-ta'min li-wahdu.
هنا بتموّن بنفسك. | Hina bitmawwin bi-nafsak.
أوضتك لسه مش جاهزة. | Udtak lissa mish gahza.
هجيبهم بعد الضهر. | Hagibhum baʿd ed-duhr.
محدش هيقدر ييجي قبل بكره. | Mahaddish hayi'dar yigi 'abl bukra.
عندنا أزايز صغيرة بس. | ʿAndina azayiz sughayyara bass.
البيض خلص. | El-beid khilis.
عندنا الأسود بس. | ʿAndina el-iswid bass.
إنت متجوز؟ | Inta mitgawwiz?
بقالك قد إيه بتشتغل هناك؟ | Ba'alak 'add eh bitishtaghal hinak?
بكره هتمطر. | Bukra hatmattar.
بكره مش هقدر. نروح يوم الحد؟ | Bukra mish ha'dar. Niruh yom el-hadd?
فاضل واحد بس. | Fadil wahid bass.
تقدر تيجي يوم الحد بدل كده؟ | Ti'dar tigi yom el-hadd badal kida?
أيوه، لو سمحت. هات الكوبايات. | Aywa, law samaht. Hat el-kubbayat.
شكراً! إنت جعان؟ | Shukran! Inta gaʿan?
إحنا بدأنا ناكل خلاص. | Ihna bada'na nakul khalas.
حد جاب شنطة النهارده الصبح. | Hadd gab shanta en-naharda es-subh.
أكلت إيه امبارح؟ | Akalt eh imbarih?
مش هنقدر نيجي قبل بالليل. | Mish hani'dar nigi 'abl bel-leil.
طبعاً. حطه هنا لو سمحت. | Tabʿan. Huttu hina law samaht.
تلات مرات في اليوم بعد الأكل. | Talat marrat fel-yom baʿd el-akl.
كيكة التفاح. عملتها النهارده الصبح. | Keikit et-tuffah. ʿAmaltaha en-naharda es-subh.
طبعاً. السمك حلو قوي النهارده. | Tabʿan. Es-samak hilw 'awi en-naharda.
أربعين جنيه لو سمحت. | Arbiʿin gineh law samaht.
المحطة الرابعة، جنب السوق. | El-mahatta er-rabʿa, gamb es-su'.
الساعة ستة بالليل. متتأخرش. | Es-saʿa sitta bel-leil. Matit'akhkharsh.
سولار. خد بالك. | Sular. Khud balak.
من سبعة لعشرة، تحت. | Min sabʿa li-ʿashara, taht.
الساعة تسعة بالليل. | Es-saʿa tisʿa bel-leil.
لأ، ساكنين بعيد. بشوفهم في الصيف. | La', saknin biʿid. Bashufhum fes-seif.
ورا القهوة، على الشمال. | Wara el-'ahwa, ʿash-shimal.
هبعته دلوقتي. كلمني لما توصل. | Habʿatu dilwa'ti. Kallimni lamma tiwsal.
طبعاً. اكتب رقمك هنا. | Tabʿan. Iktib ra'mak hina.
أيوه، يوم الجمعة، لو لسه بيوجعك. | Aywa, yom el-gumʿa, law lissa biyiwgaʿak.`,
hi: `माफ़ कीजिए, आज सिर्फ़ कैश चलेगा। | Maaf keejiye, aaj sirf cash chalega.
आप यहीं आसपास रहते हैं? | Aap yaheen aaspaas rehte hain?
सीधे जाइए, फिर पहला दायाँ मोड़ लीजिए। | Seedhe jaiye, phir pehla daayaan mod leejiye.
माफ़ कीजिए, टमाटर ख़त्म हो गए। | Maaf keejiye, tamaatar khatm ho gae.
माफ़ कीजिए, मछली ख़त्म हो गई। | Maaf keejiye, machhli khatm ho gai.
इसे दिन में दो बार, खाने से पहले लीजिए। | Ise din mein do baar, khaane se pehle leejiye.
सिर्फ़ सफ़ेद ब्रेड बची है। | Sirf safed bread bachi hai.
सिर्फ़ अंदर टेबल ख़ाली है। | Sirf andar table khaali hai.
आज पनीर नहीं है, सिर्फ़ दाल है। | Aaj paneer nahin hai, sirf daal hai. | There's no paneer today, only dal.
हाँ, इसमें मेवे हैं। | Haan, ismein meve hain.
हमारे पास सिर्फ़ छोटी है। | Hamaare paas sirf chhoti hai.
दस मिनट लगेंगे। ठीक है? | Das minute lagenge. Theek hai?
माफ़ कीजिए, कार्ड मशीन ख़राब है। | Maaf keejiye, card machine kharaab hai.
माफ़ कीजिए, कल शाम सब बुक है। | Maaf keejiye, kal shaam sab book hai.
अगली एक घंटे बाद आएगी। | Agli ek ghante baad aaegi.
सड़क बंद है। दूसरे रास्ते से चलेंगे। | Sadak band hai. Doosre raaste se chalenge.
आज सिर्फ़ एक है, आठ बजे। | Aaj sirf ek hai, aath baje.
नहीं, हेलमेट के पैसे अलग हैं। | Nahin, helmet ke paise alag hain. | No, the helmet is extra.
यहाँ ख़ुद भरना होता है। | Yahaan khud bharna hota hai.
आपका कमरा अभी तैयार नहीं है। | Aapka kamra abhi taiyaar nahin hai.
मैं दोपहर में ले आऊँगा। | Main dopahar mein le aaoonga.
कल से पहले कोई नहीं आ सकता। | Kal se pehle koi nahin aa sakta.
हमारे पास सिर्फ़ छोटी बोतल है। | Hamaare paas sirf chhoti botal hai.
अंडे ख़त्म हो गए। | Ande khatm ho gae.
यह सिर्फ़ काले रंग में है। | Yeh sirf kaale rang mein hai.
आपकी शादी हो गई है? | Aapki shaadi ho gai hai?
आप वहाँ कब से काम कर रहे हैं? | Aap vahaan kab se kaam kar rahe hain?
कल बारिश होगी। | Kal baarish hogi.
कल मैं नहीं आ सकता। रविवार को चलें? | Kal main nahin aa sakta. Ravivaar ko chalein?
सिर्फ़ एक बची है। | Sirf ek bachi hai.
क्या आप रविवार को आ सकते हैं? | Kya aap ravivaar ko aa sakte hain?
हाँ, प्लीज़। गिलास ले आइए। | Haan, please. Gilaas le aaiye.
शुक्रिया! भूख लगी है? | Shukriya! Bhookh lagi hai?
हमने खाना शुरू कर दिया है। | Hamne khaana shuroo kar diya hai.
आज सुबह कोई एक बैग दे गया। | Aaj subah koi ek bag de gaya.
आपने कल क्या खाया था? | Aapne kal kya khaaya tha?
हम शाम से पहले नहीं आ सकते। | Hum shaam se pehle nahin aa sakte.
ज़रूर। कार्ड यहाँ लगाइए। | Zaroor. Card yahaan lagaiye.
दिन में तीन बार, खाने के बाद। | Din mein teen baar, khaane ke baad.
सेब का केक। आज सुबह बनाया है। | Seb ka cake. Aaj subah banaaya hai.
ज़रूर। आज मछली बहुत अच्छी है। | Zaroor. Aaj machhli bahut achchhi hai.
एक सौ बीस रुपये। | Ek sau bees rupaye.
चौथे स्टॉप पर, बाज़ार के पास। | Chauthe stop par, baazaar ke paas.
शाम छह बजे। देर मत कीजिए। | Shaam chhah baje. Der mat keejiye.
-
सात से दस बजे तक, नीचे। | Saat se das baje tak, neeche.
रात नौ बजे। | Raat nau baje.
नहीं, वे दूर रहते हैं। गर्मियों में मिलता हूँ। | Nahin, ve door rehte hain. Garmiyon mein milta hoon.
कैफ़े के पीछे, बाईं तरफ़। | Cafe ke peechhe, baaeen taraf.
अभी भेजता हूँ। पहुँचकर फ़ोन कीजिए। | Abhi bhejta hoon. Pahunchkar phone keejiye.
ज़रूर। यहाँ अपना नंबर लिखिए। | Zaroor. Yahaan apna number likhiye.
हाँ, शुक्रवार को, अगर तब भी दर्द हो। | Haan, shukravaar ko, agar tab bhi dard ho.`,
};
const repliesMade = {};
function repliesOf(lang) {
  return repliesMade[lang] ??= (() => {
    const rows = (REPLIES[lang] || '').split('\n').map(x => x.split('|').map(y => y.trim())), cost = COSTS[lang] || ['€8', '€18', '€80'], fill = s => s.replace(/\{(\d)\}/g, (_, n) => cost[n]), out = {};
    const line = ([t, r, en], or) => ({ t, r: lang === 'el' ? sounds(t) : r || '', en: en || fill(or) });
    TURNS.forEach((x, i) => { const row = rows[i]; if (row?.[0] && row[0] !== '-') (out[x.id] ??= {}).turn = { ...line(row, x.en), j: +(row[3] || x.j), not: x.not }; });
    ENDS.forEach((x, i) => { const row = rows[TURNS.length + i]; if (row?.[0] && row[0] !== '-') (out[x.id] ??= {}).end = { ...line(row, x.en), q: x.q, a: x.a.map(fill) }; }); return out;
  })();
}
