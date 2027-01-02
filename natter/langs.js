// Six situations, the same shape in every language. Lines alternate: them, you, them, you...
// {n} is the learner's name. {p0} and {p1} are the prices for that language (English side only).
const SCENES = [
  { id: 'cafe', title: 'Get a coffee', can: 'get a coffee', who: 'Moka', role: 'a cheerful barista in a small neighbourhood café',
    en: ['Hi! What can I get you?', 'A coffee with milk, please.', 'To have here or take away?', 'To have here, please.',
      'Anything to eat?', 'No thanks, that\'s all.', 'That\'s {p0}.', 'Can I pay by card?'],
    want: ['Ask for a coffee with milk.', 'You\'re staying to drink it.', 'You don\'t want food.', 'You\'ve only got your card.'],
    goals: ['Order a drink', 'Say if you\'re staying', 'Sort out paying'], twist: 'You have just run out of the first thing they ask for, so offer something else.' },
  { id: 'meet', title: 'Meet someone new', can: 'get to know someone', who: 'Fern', role: 'a friendly, curious guest at a friend\'s party',
    en: ['Hi, I don\'t think we\'ve met. What\'s your name?', 'I\'m {n}. Nice to meet you.', 'Where are you from?', 'I\'m from London. And you?',
      'I\'m from here. Do you like the city?', 'Yes, I love it. The food is really good.', 'You speak well! Have you been learning long?', 'No, only a few weeks. I make lots of mistakes.'],
    want: ['Give your name and be friendly.', 'Say you\'re from London, then ask them.', 'You love it, especially the food.', 'Only a few weeks, and you make mistakes.'],
    goals: ['Introduce yourself', 'Ask them something', 'Talk about what you like'], twist: 'Mention an unusual hobby and see if they ask about it.' },
  { id: 'way', title: 'Find your way', can: 'ask for directions', who: 'Lumo', role: 'a helpful local on a street corner who knows every bus route',
    en: ['Hello, can I help you?', 'Yes please. How do I get to the station?', 'Go straight on, then take the second left.', 'Second left. Is it far?',
      'Ten minutes on foot. Or you can take the bus.', 'Which bus do I take?', 'Number twelve. It stops right there.', 'Great, thanks for your help.'],
    want: ['You need the station.', 'Repeat it back, then ask if it\'s far.', 'You\'d like the bus. Which one?', 'Thank them.'],
    goals: ['Say where you\'re going', 'Repeat the directions back', 'Find out how long it takes'], twist: 'One road is closed today, so you need to change the route halfway through.' },
  { id: 'market', title: 'Shop at the market', can: 'buy things at a market', who: 'Obie', role: 'a chatty market trader selling fruit and vegetables',
    en: ['Good morning! What can I get you?', 'How much are the tomatoes?', '{p1} a kilo.', 'Half a kilo, please.',
      'Try one! They\'re really sweet.', 'Mmm, delicious. Make it a kilo.', 'Do you need a bag?', 'No, I\'ve got one, thanks.'],
    want: ['Find out what the tomatoes cost.', 'You want half a kilo.', 'They\'re lovely. Change your mind: a kilo.', 'You\'ve brought your own bag.'],
    goals: ['Ask a price', 'Buy an amount', 'React to a suggestion'], twist: 'Try to sell them something seasonal they did not ask for.' },
  { id: 'table', title: 'Fix a wrong order', can: 'sort out a wrong order', who: 'Milo', role: 'a slightly flustered but kind waiter in a busy restaurant',
    en: ['Is everything all right?', 'Sorry, this isn\'t what I ordered.', 'Oh, I\'m sorry. What did you order?', 'The fish. And I\'m allergic to nuts.',
      'Of course. I\'ll change it right away.', 'Thank you. No rush.', 'Shall I bring you a drink while you wait?', 'Yes, some water, please.'],
    want: ['They\'ve brought you the wrong dish.', 'You ordered fish. Mention your nut allergy.', 'Say thanks and that there\'s no hurry.', 'You\'d like some water.'],
    goals: ['Say what\'s wrong', 'Explain what you wanted', 'Agree how to fix it'], twist: 'The dish they wanted has sold out, so suggest an alternative and check it suits them.' },
  { id: 'chemist', title: 'See a pharmacist', can: 'explain what\'s wrong at a pharmacy', who: 'Dot', role: 'a calm, thorough pharmacist',
    en: ['Hello, how can I help?', 'My throat hurts. Do you have anything for it?', 'How long has it hurt?', 'Since yesterday. And I\'ve got a bit of a cough.',
      'Do you have a fever?', 'I don\'t think so.', 'Take this three times a day, after meals.', 'Sorry, can you say that again more slowly?'],
    want: ['Your throat hurts. Ask for something.', 'It started yesterday. You\'re coughing too.', 'You don\'t think you have one.', 'That was too fast. Ask for it again, slower.'],
    goals: ['Say what hurts', 'Answer a question about it', 'Check how to take the medicine'], twist: 'Ask whether they take any other medicine before you hand anything over.' },
];
const RESCUE = ['Sorry, can you repeat that?', 'More slowly, please.', 'How do you say this?', 'What does that mean?', 'I don\'t understand.', 'Let me think for a second.', 'I\'m still learning.'];

// Each block: 48 scene lines in order, then 7 rescue lines. "text | how it sounds" where the script needs it.
const L = (id, code, name, own, hello, p, note, body) => ({ id, code, name, own, hello, p, note,
  lines: body.trim().split('\n').map(s => { const [t, r] = s.split('|').map(x => x.trim()); return { t, r: r || '' }; }) });

const LANGS = [
L('el', 'el-GR', 'Greek', 'Ελληνικά', 'Γεια σου!', ['€3.50', '€2'], 'A Greek question mark looks like our semicolon. These use the polite "you" with strangers and the friendly one at the party.', `
Γεια σας! Τι να σας φέρω; | Ya sas! Ti na sas féro?
Έναν καφέ φίλτρου με γάλα, παρακαλώ. | Énan kafé fíltru me ghála, parakaló.
Για εδώ ή για έξω; | Ya edó i ya éxo?
Για εδώ, παρακαλώ. | Ya edó, parakaló.
Κάτι να φάτε; | Káti na fáte?
Όχι, ευχαριστώ, αυτά. | Óhi, efharistó, aftá.
Τρία και πενήντα. | Tría ke penínda.
Μπορώ να πληρώσω με κάρτα; | Boró na pliróso me kárta?
Γεια! Δεν γνωριζόμαστε, έτσι; Πώς σε λένε; | Ya! Den ghnorizómaste, étsi? Pos se léne?
Με λένε {n}. Χάρηκα! | Me léne {n}. Hárika!
Από πού είσαι; | Apó pu íse?
Είμαι από το Λονδίνο. Εσύ; | Íme apó to Londhíno. Esí?
Εγώ είμαι από εδώ. Σου αρέσει η πόλη; | Eghó íme apó edó. Su arési i póli?
Ναι, τη λατρεύω. Το φαγητό είναι πολύ καλό. | Ne, ti latrévo. To fayitó íne polí kaló.
Μιλάς πολύ καλά ελληνικά! Μαθαίνεις πολύ καιρό; | Milás polí kalá eliniká! Mathénis polí keró?
Όχι, μόνο λίγες εβδομάδες. Κάνω πολλά λάθη. | Óhi, móno líyes evdhomádhes. Káno polá láthi.
Γεια σας, μπορώ να σας βοηθήσω; | Ya sas, boró na sas voithíso?
Ναι, παρακαλώ. Πώς πάω στον σταθμό; | Ne, parakaló. Pos páo ston stathmó?
Πηγαίνετε ευθεία και μετά στο δεύτερο στενό αριστερά. | Piyénete efthía ke metá sto dhéftero stenó aristerá.
Στο δεύτερο αριστερά. Είναι μακριά; | Sto dhéftero aristerá. Íne makriá?
Δέκα λεπτά με τα πόδια. Ή μπορείτε να πάρετε το λεωφορείο. | Dhéka leptá me ta pódhia. I boríte na párete to leoforío.
Ποιο λεωφορείο να πάρω; | Pio leoforío na páro?
Το δώδεκα. Σταματάει ακριβώς εκεί. | To dhódheka. Stamatái akrivós ekí.
Τέλεια, ευχαριστώ για τη βοήθεια. | Télia, efharistó ya ti voíthia.
Καλημέρα! Τι να σας βάλω; | Kaliméra! Ti na sas válo?
Πόσο έχουν οι ντομάτες; | Póso éhun i domátes?
Δύο ευρώ το κιλό. | Dhío evró to kiló.
Μισό κιλό, παρακαλώ. | Misó kiló, parakaló.
Δοκιμάστε μία! Είναι πολύ γλυκές. | Dhokimáste mía! Íne polí glikés.
Μμμ, νόστιμη. Βάλτε μου ένα κιλό. | Mmm, nóstimi. Válte mu éna kiló.
Θέλετε σακούλα; | Thélete sakúla?
Όχι, έχω, ευχαριστώ. | Óhi, ého, efharistó.
Όλα καλά; | Óla kalá?
Συγγνώμη, δεν παρήγγειλα αυτό. | Signómi, den paríngila aftó.
Α, συγγνώμη. Τι είχατε παραγγείλει; | A, signómi. Ti íhate parangíli?
Το ψάρι. Και έχω αλλεργία στους ξηρούς καρπούς. | To psári. Ke ého alleryía stus xirús karpús.
Βεβαίως. Το αλλάζω αμέσως. | Vevéos. To allázo amésos.
Ευχαριστώ. Δεν βιάζομαι. | Efharistó. Den viázome.
Να σας φέρω κάτι να πιείτε όσο περιμένετε; | Na sas féro káti na pyíte óso periménete?
Ναι, λίγο νερό, παρακαλώ. | Ne, lígho neró, parakaló.
Γεια σας, πώς μπορώ να σας βοηθήσω; | Ya sas, pos boró na sas voithíso?
Πονάει ο λαιμός μου. Έχετε κάτι γι' αυτό; | Ponái o lemós mu. Éhete káti yi' aftó?
Από πότε σας πονάει; | Apó póte sas ponái?
Από χθες. Και έχω λίγο βήχα. | Apó hthes. Ke ého lígho víha.
Έχετε πυρετό; | Éhete piretó?
Δεν νομίζω. | Den nomízo.
Να το παίρνετε τρεις φορές την ημέρα, μετά το φαγητό. | Na to pérnete tris forés tin iméra, metá to fayitó.
Συγγνώμη, μπορείτε να το πείτε ξανά πιο αργά; | Signómi, boríte na to píte xaná pio arghá?
Συγγνώμη, μπορείτε να επαναλάβετε; | Signómi, boríte na epanalávete?
Πιο αργά, παρακαλώ. | Pio arghá, parakaló.
Πώς το λένε αυτό; | Pos to léne aftó?
Τι σημαίνει αυτό; | Ti siméni aftó?
Δεν καταλαβαίνω. | Den katalavéno.
Μια στιγμή να σκεφτώ. | Mia stighmí na skeftó.
Ακόμα μαθαίνω. | Akóma mathéno.`),
L('es', 'es-ES', 'Spanish', 'Español', '¡Hola!', ['€2', '€2'], 'This is how people talk in Spain, where the friendly "tú" is normal in most shops and bars. With older people or the police "usted" is safer: "¿puede...?" for "¿puedes...?". In Latin America, say "tomar" where you see "coger".', `
¡Hola! ¿Qué te pongo?
Un café con leche, por favor.
¿Para tomar aquí o para llevar?
Para tomar aquí, por favor.
¿Algo de comer?
No, gracias, eso es todo.
Son dos euros.
¿Puedo pagar con tarjeta?
Hola, creo que no nos conocemos. ¿Cómo te llamas?
Me llamo {n}. Mucho gusto.
¿De dónde eres?
Soy de Londres. ¿Y tú?
Yo soy de aquí. ¿Te gusta la ciudad?
Sí, me encanta. La comida es muy buena.
¡Hablas muy bien! ¿Llevas mucho tiempo aprendiendo?
No, solo unas semanas. Cometo muchos errores.
Hola, ¿te puedo ayudar?
Sí, por favor. ¿Cómo llego a la estación?
Sigue todo recto y coge la segunda a la izquierda.
La segunda a la izquierda. ¿Está lejos?
A diez minutos andando. O puedes coger el autobús.
¿Qué autobús cojo?
El número doce. Para ahí mismo.
Genial, gracias por tu ayuda.
¡Buenos días! ¿Qué te pongo?
¿A cuánto están los tomates?
A dos euros el kilo.
Medio kilo, por favor.
¡Prueba uno! Están muy dulces.
Mmm, qué rico. Mejor ponme un kilo.
¿Necesitas una bolsa?
No, ya tengo una, gracias.
¿Está todo bien?
Perdona, esto no es lo que he pedido.
Ay, lo siento. ¿Qué habías pedido?
El pescado. Y tengo alergia a los frutos secos.
Claro. Te lo cambio ahora mismo.
Gracias. No hay prisa.
¿Te traigo algo de beber mientras esperas?
Sí, un poco de agua, por favor.
Hola, ¿en qué puedo ayudarte?
Me duele la garganta. ¿Tienes algo para eso?
¿Desde cuándo te duele?
Desde ayer. Y tengo un poco de tos.
¿Tienes fiebre?
Creo que no.
Toma esto tres veces al día, después de comer.
Perdona, ¿puedes repetirlo más despacio?
Perdona, ¿puedes repetir?
Más despacio, por favor.
¿Cómo se dice esto?
¿Qué significa eso?
No entiendo.
Déjame pensar un segundo.
Todavía estoy aprendiendo.`),
L('fr', 'fr-FR', 'French', 'Français', 'Salut !', ['€3.50', '€2'], 'These use "vous" with strangers and "tu" at the party, which is what you\'d hear.', `
Bonjour ! Qu'est-ce que je vous sers ?
Bonjour ! Un café au lait, s'il vous plaît.
Sur place ou à emporter ?
Sur place, s'il vous plaît.
Quelque chose à manger ?
Non merci, c'est tout.
Ça fait trois euros cinquante.
Je peux payer par carte ?
Salut, je crois qu'on ne se connaît pas. Tu t'appelles comment ?
Moi, c'est {n}. Enchanté !
Tu viens d'où ?
Je viens de Londres. Et toi ?
Moi, je suis d'ici. Tu aimes la ville ?
Oui, j'adore. On mange vraiment bien ici.
Tu parles bien ! Tu apprends depuis longtemps ?
Non, depuis quelques semaines seulement. Je fais beaucoup d'erreurs.
Bonjour, je peux vous aider ?
Oui, s'il vous plaît. Comment je vais à la gare ?
Allez tout droit, puis prenez la deuxième à gauche.
La deuxième à gauche. C'est loin ?
Dix minutes à pied. Ou vous pouvez prendre le bus.
Je prends quel bus ?
Le numéro douze. Il s'arrête juste là.
Super, merci pour votre aide.
Bonjour ! Qu'est-ce que je vous sers ?
Bonjour ! Elles sont à combien, les tomates ?
Deux euros le kilo.
Un demi-kilo, s'il vous plaît.
Goûtez-en une ! Elles sont très sucrées.
Mmm, délicieux. Mettez-m'en un kilo, finalement.
Vous avez besoin d'un sac ?
Non merci, j'en ai un.
Tout va bien ?
Excusez-moi, ce n'est pas ce que j'ai commandé.
Oh, je suis désolé. Vous aviez commandé quoi ?
Le poisson. Et je suis allergique aux fruits à coque.
Bien sûr. Je vous change ça tout de suite.
Merci. Ça ne presse pas.
Je vous apporte quelque chose à boire en attendant ?
Oui, de l'eau, s'il vous plaît.
Bonjour, je peux vous aider ?
Bonjour, j'ai mal à la gorge. Vous avez quelque chose pour ça ?
Vous avez mal depuis quand ?
Depuis hier. Et je tousse un peu.
Vous avez de la fièvre ?
Je ne crois pas.
Prenez ça trois fois par jour, après les repas.
Pardon, vous pouvez répéter plus lentement ?
Pardon, vous pouvez répéter ?
Plus lentement, s'il vous plaît.
Comment on dit ça ?
Ça veut dire quoi ?
Je ne comprends pas.
Laissez-moi réfléchir une seconde.
J'apprends encore.`),
L('it', 'it-IT', 'Italian', 'Italiano', 'Ciao!', ['€1.80', '€2'], 'These use the polite "Lei" with people serving you and the friendly "tu" at the party.', `
Ciao! Cosa ti do?
Un cappuccino, per favore.
Lo prendi qui o da portare via?
Qui, per favore.
Qualcosa da mangiare?
No grazie, basta così.
È un euro e ottanta.
Posso pagare con la carta?
Ciao, credo che non ci conosciamo. Come ti chiami?
Mi chiamo {n}. Piacere!
Di dove sei?
Sono di Londra. E tu?
Io sono di qui. Ti piace la città?
Sì, la adoro. Si mangia benissimo.
Parli bene! Studi da tanto?
No, solo da qualche settimana. Faccio tanti errori.
Ciao, posso aiutarti?
Sì, grazie. Come arrivo alla stazione?
Vai sempre dritto, poi prendi la seconda a sinistra.
La seconda a sinistra. È lontano?
Dieci minuti a piedi. Oppure puoi prendere l'autobus.
Quale autobus prendo?
Il numero dodici. Si ferma proprio lì.
Perfetto, grazie per l'aiuto.
Buongiorno! Cosa ti do?
Quanto costano i pomodori?
Due euro al chilo.
Mezzo chilo, per favore.
Assaggiane uno! Sono dolcissimi.
Mmm, che buono. Facciamo un chilo.
Ti serve un sacchetto?
No, ce l'ho già, grazie.
Tutto bene?
Scusi, non è quello che ho ordinato.
Oh, mi dispiace. Cosa aveva ordinato?
Il pesce. E ho un'allergia alla frutta a guscio.
Certo. Glielo cambio subito.
Grazie. Non c'è fretta.
Le porto qualcosa da bere mentre aspetta?
Sì, un po' d'acqua, per favore.
Salve, come posso aiutarla?
Mi fa male la gola. Ha qualcosa?
Da quanto tempo le fa male?
Da ieri. E ho un po' di tosse.
Ha la febbre?
Non credo.
Prenda questo tre volte al giorno, dopo i pasti.
Scusi, può ripetere più lentamente?
Scusi, può ripetere?
Più piano, per favore.
Come si dice questo?
Cosa significa?
Non capisco.
Mi faccia pensare un secondo.
Sto ancora imparando.`),
L('de', 'de-DE', 'German', 'Deutsch', 'Hallo!', ['€3.50', '€2'], '', `
Hallo! Was darf's sein?
Einen Kaffee mit Milch, bitte.
Zum Hiertrinken oder zum Mitnehmen?
Zum Hiertrinken, bitte.
Etwas zu essen dazu?
Nein danke, das ist alles.
Das macht drei Euro fünfzig.
Kann ich mit Karte zahlen?
Hi, ich glaube, wir kennen uns noch nicht. Wie heißt du?
Ich bin {n}. Freut mich!
Woher kommst du?
Ich komme aus London. Und du?
Ich bin von hier. Gefällt dir die Stadt?
Ja, total. Das Essen ist richtig gut.
Du sprichst gut! Lernst du schon lange?
Nein, erst seit ein paar Wochen. Ich mache viele Fehler.
Hallo, kann ich Ihnen helfen?
Ja, bitte. Wie komme ich zum Bahnhof?
Gehen Sie geradeaus, dann die zweite links.
Die zweite links. Ist es weit?
Zehn Minuten zu Fuß. Oder Sie nehmen den Bus.
Welchen Bus nehme ich?
Die Zwölf. Die hält gleich da drüben.
Super, danke für Ihre Hilfe.
Guten Morgen! Was darf's sein?
Was kosten die Tomaten?
Zwei Euro das Kilo.
Ein halbes Kilo, bitte.
Probieren Sie mal! Die sind richtig süß.
Mmm, lecker. Dann nehme ich ein Kilo.
Brauchen Sie eine Tüte?
Nein danke, ich habe eine dabei.
Ist alles in Ordnung?
Entschuldigung, das habe ich nicht bestellt.
Oh, das tut mir leid. Was hatten Sie bestellt?
Den Fisch. Und ich habe eine Nussallergie.
Natürlich. Ich bringe Ihnen sofort das Richtige.
Danke. Keine Eile.
Soll ich Ihnen solange etwas zu trinken bringen?
Ja, ein Wasser, bitte.
Guten Tag, wie kann ich helfen?
Ich habe Halsschmerzen. Haben Sie etwas dagegen?
Seit wann haben Sie die?
Seit gestern. Und ich habe ein bisschen Husten.
Haben Sie Fieber?
Ich glaube nicht.
Nehmen Sie das dreimal am Tag, nach dem Essen.
Entschuldigung, können Sie das noch mal langsamer sagen?
Entschuldigung, können Sie das wiederholen?
Etwas langsamer, bitte.
Wie sagt man das?
Was bedeutet das?
Das verstehe ich nicht.
Moment, ich muss kurz überlegen.
Ich lerne noch.`),
L('cy', 'cy-GB', 'Welsh', 'Cymraeg', 'Shwmae!', ['£3.50', '£2'], 'This is how people talk in south Wales. In the north you\'ll hear "gen i" for "gyda fi" and "llefrith" for "llaeth". The first letter of a word can change after another word, so "dinas" (city) turns into "y ddinas" (the city).', `
Helo! Beth gymrwch chi?
Coffi gyda llaeth, os gwelwch yn dda.
Yma neu i fynd?
Yma, os gwelwch yn dda.
Rhywbeth i'w fwyta?
Dim diolch, dyna'r cwbl.
Tair punt pum deg, plîs.
Ga i dalu â cherdyn?
Haia, dw i ddim yn meddwl ein bod ni wedi cwrdd. Beth yw dy enw di?
{n} dw i. Braf cwrdd â ti.
O ble wyt ti'n dod?
Dw i'n dod o Lundain. A ti?
Dw i'n dod o fan hyn. Wyt ti'n hoffi'r ddinas?
Ydw, dw i'n dwlu arni. Mae'r bwyd yn dda iawn.
Rwyt ti'n siarad yn dda! Wyt ti wedi bod yn dysgu ers amser hir?
Nac ydw, dim ond ychydig wythnosau. Dw i'n gwneud llawer o gamgymeriadau.
Helo, alla i helpu?
Gallwch, os gwelwch yn dda. Sut mae mynd i'r orsaf?
Ewch yn syth ymlaen, yna cymerwch yr ail ar y chwith.
Yr ail ar y chwith. Ydy hi'n bell?
Deg munud ar droed. Neu gallwch chi fynd ar y bws.
Pa fws sy'n mynd i'r orsaf?
Rhif deuddeg. Mae'n stopio fan yna.
Gwych, diolch am eich help.
Bore da! Beth gymrwch chi?
Faint yw'r tomatos?
Dwy bunt y cilo.
Hanner cilo, plîs.
Blaswch un! Maen nhw'n felys iawn.
Mmm, blasus. Cymera i gilo yn lle hynny.
Dych chi eisiau bag?
Dim diolch, mae un gyda fi.
Ydy popeth yn iawn?
Sori, nage hwn archebais i.
O, mae'n flin gyda fi. Beth archeboch chi?
Y pysgod. A dw i'n alergaidd i gnau.
Wrth gwrs. Newidia i fe ar unwaith.
Diolch. Does dim brys.
Hoffech chi rywbeth i'w yfed wrth aros?
Hoffwn, dŵr, os gwelwch yn dda.
Helo, sut alla i helpu?
Mae llwnc tost gyda fi. Oes rhywbeth gyda chi ato fe?
Ers pryd mae'n dost?
Ers ddoe. Ac mae tipyn bach o beswch gyda fi.
Oes gwres gyda chi?
Dw i ddim yn credu.
Cymerwch hwn dair gwaith y dydd, ar ôl bwyd.
Sori, allwch chi ddweud hynny eto, yn arafach?
Sori, allwch chi ddweud hynny eto?
Yn arafach, os gwelwch yn dda.
Sut mae dweud hyn?
Beth mae hynny'n feddwl?
Dw i ddim yn deall.
Rhowch eiliad i fi feddwl.
Dw i'n dal i ddysgu.`),
L('pt', 'pt-PT', 'Portuguese', 'Português', 'Olá!', ['€1.80', '€2'], 'This is Portuguese from Portugal. Women say "obrigada" where you see "obrigado".', `
Olá! O que vai ser?
Uma meia de leite, por favor.
É para tomar aqui ou para levar?
É para tomar aqui, por favor.
Alguma coisa para comer?
Não, obrigado, é tudo.
É um euro e oitenta.
Posso pagar com cartão?
Olá, acho que não nos conhecemos. Como te chamas?
Chamo-me {n}. Muito prazer.
De onde és?
Sou de Londres. E tu?
Eu sou de cá. Gostas da cidade?
Sim, adoro. A comida é mesmo boa.
Falas bem! Estás a aprender há muito tempo?
Não, só há umas semanas. Faço muitos erros.
Olá, posso ajudar?
Sim, por favor. Como chego à estação?
Siga sempre em frente e vire na segunda à esquerda.
Na segunda à esquerda. É longe?
Dez minutos a pé. Ou pode apanhar o autocarro.
Que autocarro apanho?
O número doze. Para mesmo ali.
Ótimo, obrigado pela ajuda.
Bom dia! O que vai ser?
A quanto estão os tomates?
A dois euros o quilo.
Meio quilo, por favor.
Prove um! São muito doces.
Mmm, que bom. Afinal, levo um quilo.
Precisa de um saco?
Não, já tenho, obrigado.
Está tudo bem?
Desculpe, não foi isto que eu pedi.
Ai, peço desculpa. O que é que pediu?
O peixe. E tenho alergia a frutos secos.
Claro. Troco já.
Obrigado. Não há pressa.
Trago-lhe alguma coisa para beber enquanto espera?
Sim, um pouco de água, por favor.
Bom dia, como posso ajudar?
Dói-me a garganta. Tem alguma coisa para isso?
Há quanto tempo lhe dói?
Desde ontem. E tenho um pouco de tosse.
Tem febre?
Acho que não.
Tome isto três vezes por dia, depois das refeições.
Desculpe, pode repetir mais devagar?
Desculpe, pode repetir?
Mais devagar, por favor.
Como se diz isto?
O que é que isso quer dizer?
Não percebo.
Deixe-me pensar um segundo.
Ainda estou a aprender.`),
L('nl', 'nl-NL', 'Dutch', 'Nederlands', 'Hoi!', ['€3.50', '€2'], 'These use the friendly "je" in cafés and shops, and the polite "u" with the pharmacist, the doctor and the police. People will often switch to English. Say "Ik ben nog aan het leren" and carry on.', `
Hoi! Wat mag het zijn?
Een koffie met melk, alsjeblieft.
Voor hier of om mee te nemen?
Voor hier, alsjeblieft.
Iets te eten erbij?
Nee, dank je, dat was het.
Dat is dan drie euro vijftig.
Kan ik met kaart betalen?
Hoi, volgens mij kennen we elkaar nog niet. Hoe heet je?
Ik ben {n}. Leuk je te ontmoeten.
Waar kom je vandaan?
Ik kom uit Londen. En jij?
Ik kom hiervandaan. Vind je de stad leuk?
Ja, geweldig. Het eten is echt lekker.
Je spreekt het goed! Leer je het al lang?
Nee, pas een paar weken. Ik maak veel fouten.
Hallo, kan ik je helpen?
Ja, graag. Hoe kom ik bij het station?
Ga rechtdoor en dan de tweede links.
De tweede links. Is het ver?
Tien minuten lopen. Of je kunt de bus nemen.
Welke bus moet ik nemen?
Nummer twaalf. Die stopt daar.
Top, bedankt voor je hulp.
Goedemorgen! Wat mag het zijn?
Wat kosten de tomaten?
Twee euro per kilo.
Een halve kilo, alsjeblieft.
Proef er maar eentje! Ze zijn heel zoet.
Mmm, lekker. Doe toch maar een kilo.
Heb je een tasje nodig?
Nee, ik heb er al een, dank je.
Is alles naar wens?
Sorry, dit heb ik niet besteld.
O, het spijt me. Wat had je besteld?
De vis. En ik heb een notenallergie.
Natuurlijk. Ik breng meteen het juiste.
Dank je. Geen haast.
Zal ik iets te drinken brengen terwijl je wacht?
Ja, een glaasje water, alsjeblieft.
Hallo, waarmee kan ik u helpen?
Ik heb keelpijn. Heeft u daar iets voor?
Hoe lang heeft u dat al?
Sinds gisteren. En ik hoest een beetje.
Heeft u koorts?
Ik denk het niet.
Neem dit drie keer per dag, na het eten.
Sorry, kunt u dat nog een keer zeggen, maar langzamer?
Sorry, kun je dat herhalen?
Iets langzamer, alsjeblieft.
Hoe zeg je dit?
Wat betekent dat?
Ik begrijp het niet.
Laat me even nadenken.
Ik ben nog aan het leren.`),
L('sv', 'sv-SE', 'Swedish', 'Svenska', 'Hej!', ['45 kr', '40 kr'], '', `
Hej! Vad får det lov att vara?
En kaffe med mjölk, tack.
Ska du dricka här eller ta med?
Dricka här, tack.
Något att äta?
Nej tack, det är bra så.
Det blir fyrtiofem kronor.
Kan jag betala med kort?
Hej, jag tror inte att vi har träffats. Vad heter du?
Jag heter {n}. Trevligt att träffas!
Var kommer du ifrån?
Jag kommer från London. Och du?
Jag är härifrån. Gillar du stan?
Ja, jag älskar den. Maten är jättegod.
Du pratar bra! Har du läst svenska länge?
Nej, bara några veckor. Jag gör många fel.
Hej, kan jag hjälpa dig?
Ja, tack. Hur kommer jag till stationen?
Gå rakt fram och ta sedan andra till vänster.
Andra till vänster. Är det långt?
Tio minuter till fots. Eller så kan du ta bussen.
Vilken buss ska jag ta?
Nummer tolv. Den stannar precis där.
Toppen, tack för hjälpen.
God morgon! Vad får det lov att vara?
Vad kostar tomaterna?
Fyrtio kronor kilot.
Ett halvt kilo, tack.
Smaka en! De är jättesöta.
Mmm, vad gott. Jag tar ett kilo i stället.
Behöver du en påse?
Nej tack, jag har en.
Är allt bra här?
Ursäkta, det här har jag inte beställt.
Oj, förlåt. Vad beställde du?
Fisken. Och jag är allergisk mot nötter.
Självklart. Jag byter den direkt.
Tack. Det är ingen brådska.
Ska jag ta med något att dricka medan du väntar?
Ja, lite vatten, tack.
Hej, vad kan jag hjälpa dig med?
Jag har ont i halsen. Har du något mot det?
Hur länge har du haft ont?
Sedan i går. Och jag hostar lite.
Har du feber?
Jag tror inte det.
Ta den här tre gånger om dagen, efter maten.
Förlåt, kan du säga det igen lite långsammare?
Förlåt, kan du upprepa det?
Lite långsammare, tack.
Hur säger man det här?
Vad betyder det?
Jag förstår inte.
Låt mig tänka en sekund.
Jag håller fortfarande på att lära mig.`),
L('pl', 'pl-PL', 'Polish', 'Polski', 'Cześć!', ['14 zł', '8 zł'], 'Worded so it works whether you\'re a man or a woman.', `
Cześć! Co podać?
Kawę z mlekiem, poproszę.
Na miejscu czy na wynos?
Na miejscu, poproszę.
Coś do jedzenia?
Nie, dziękuję, to wszystko.
Czternaście złotych.
Mogę zapłacić kartą?
Cześć, chyba się nie znamy. Jak masz na imię?
Mam na imię {n}. Miło mi.
Skąd jesteś?
Jestem z Londynu. A ty?
Ja jestem stąd. Podoba ci się miasto?
Tak, bardzo. Jedzenie jest naprawdę dobre.
Dobrze mówisz! Długo się uczysz?
Nie, dopiero kilka tygodni. Robię dużo błędów.
Dzień dobry, mogę w czymś pomóc?
Tak, proszę. Jak dojść do dworca?
Proszę iść prosto, a potem w drugą ulicę w lewo.
W drugą w lewo. Czy to daleko?
Dziesięć minut pieszo. Albo można pojechać autobusem.
Którym autobusem?
Numer dwanaście. Zatrzymuje się tam.
Świetnie, dziękuję za pomoc.
Dzień dobry! Co podać?
Po ile są pomidory?
Osiem złotych za kilogram.
Pół kilo, poproszę.
Proszę spróbować! Są bardzo słodkie.
Mmm, pyszne. To jednak poproszę kilogram.
Podać torbę?
Nie, dziękuję, mam swoją.
Czy wszystko w porządku?
Przepraszam, to nie jest moje zamówienie.
Oj, bardzo przepraszam. A co miało być?
Ryba. I mam alergię na orzechy.
Oczywiście. Już wymieniam.
Dziękuję. Nie ma pośpiechu.
Podać coś do picia w międzyczasie?
Tak, poproszę trochę wody.
Dzień dobry, w czym mogę pomóc?
Boli mnie gardło. Czy jest coś na to?
Od kiedy boli?
Od wczoraj. I mam lekki kaszel.
Czy jest gorączka?
Chyba nie.
Proszę to brać trzy razy dziennie, po jedzeniu.
Przepraszam, czy można powtórzyć trochę wolniej?
Przepraszam, czy można powtórzyć?
Trochę wolniej, proszę.
Jak to się mówi?
Co to znaczy?
Nie rozumiem.
Chwileczkę, muszę pomyśleć.
Dopiero się uczę.`),
L('tr', 'tr-TR', 'Turkish', 'Türkçe', 'Merhaba!', ['150 lira', '60 lira'], 'Prices climb quickly in Turkey, so expect to pay more than it says here.', `
Merhaba! Ne alırsınız?
Sütlü bir kahve, lütfen.
Burada mı içeceksiniz, paket mi?
Burada içeceğim.
Yiyecek bir şey ister misiniz?
Hayır, teşekkürler, bu kadar.
Yüz elli lira.
Kartla ödeyebilir miyim?
Merhaba, sanırım tanışmadık. Adın ne?
Ben {n}. Memnun oldum.
Nerelisin?
Londralıyım. Ya sen?
Ben buralıyım. Şehri beğendin mi?
Evet, çok beğendim. Yemekler gerçekten güzel.
İyi konuşuyorsun! Uzun zamandır mı öğreniyorsun?
Hayır, sadece birkaç haftadır. Çok hata yapıyorum.
Merhaba, yardımcı olabilir miyim?
Evet, lütfen. İstasyona nasıl giderim?
Düz gidin, sonra ikinci sokaktan sola dönün.
İkinci sokaktan sola. Uzak mı?
Yürüyerek on dakika. Ya da otobüse binebilirsiniz.
Hangi otobüse bineyim?
On iki numara. Hemen şurada duruyor.
Harika, yardımınız için teşekkürler.
Günaydın! Ne vereyim?
Domates ne kadar?
Kilosu altmış lira.
Yarım kilo, lütfen.
Bir tane deneyin! Çok tatlılar.
Mmm, çok lezzetli. Bir kilo olsun o zaman.
Poşet lazım mı?
Hayır, bende var, teşekkürler.
Her şey yolunda mı?
Pardon, ben bunu sipariş etmedim.
Ah, özür dilerim. Ne sipariş etmiştiniz?
Balık. Bir de kuruyemişe alerjim var.
Tabii. Hemen değiştiriyorum.
Teşekkürler. Acelesi yok.
Beklerken içecek bir şey getireyim mi?
Evet, biraz su, lütfen.
Merhaba, nasıl yardımcı olabilirim?
Boğazım ağrıyor. Bunun için bir şey var mı?
Ne zamandır ağrıyor?
Dünden beri. Biraz da öksürüyorum.
Ateşiniz var mı?
Sanmıyorum.
Bunu günde üç kez, yemeklerden sonra alın.
Pardon, daha yavaş tekrar eder misiniz?
Pardon, tekrar eder misiniz?
Daha yavaş, lütfen.
Bu nasıl söylenir?
Bu ne demek?
Anlamıyorum.
Bir saniye düşüneyim.
Hâlâ öğreniyorum.`),
L('ja', 'ja-JP', 'Japanese', '日本語', 'こんにちは！', ['¥450', '¥300'], 'Polite everyday Japanese. It\'s safe to use with anyone you\'ve just met.', `
いらっしゃいませ。ご注文は？ | Irasshaimase. Go-chūmon wa?
カフェラテをください。 | Kafe rate o kudasai.
店内ですか、お持ち帰りですか？ | Tennai desu ka, omochikaeri desu ka?
店内でお願いします。 | Tennai de onegai shimasu.
何か食べ物はいかがですか？ | Nanika tabemono wa ikaga desu ka?
いいえ、それだけで大丈夫です。 | Iie, sore dake de daijōbu desu.
四百五十円です。 | Yonhyaku gojū en desu.
カードで払えますか？ | Kādo de haraemasu ka?
こんにちは、はじめましてですよね。お名前は？ | Konnichiwa, hajimemashite desu yo ne. O-namae wa?
{n}です。よろしくお願いします。 | {n} desu. Yoroshiku onegai shimasu.
どちらから来ましたか？ | Dochira kara kimashita ka?
ロンドンから来ました。ご出身はどちらですか？ | Rondon kara kimashita. Go-shusshin wa dochira desu ka?
私はここの出身です。この街は好きですか？ | Watashi wa koko no shusshin desu. Kono machi wa suki desu ka?
はい、大好きです。食べ物が本当においしいです。 | Hai, daisuki desu. Tabemono ga hontō ni oishii desu.
お上手ですね！長く勉強しているんですか？ | O-jōzu desu ne! Nagaku benkyō shite irun desu ka?
いいえ、まだ数週間です。よく間違えます。 | Iie, mada sūshūkan desu. Yoku machigaemasu.
こんにちは、何かお手伝いしましょうか？ | Konnichiwa, nanika o-tetsudai shimashō ka?
はい、お願いします。駅へはどう行けばいいですか？ | Hai, onegai shimasu. Eki e wa dō ikeba ii desu ka?
まっすぐ行って、二つ目の角を左に曲がってください。 | Massugu itte, futatsu-me no kado o hidari ni magatte kudasai.
二つ目を左ですね。遠いですか？ | Futatsu-me o hidari desu ne. Tōi desu ka?
歩いて十分です。バスでも行けますよ。 | Aruite juppun desu. Basu demo ikemasu yo.
どのバスに乗ればいいですか？ | Dono basu ni noreba ii desu ka?
十二番です。すぐそこに止まります。 | Jūni-ban desu. Sugu soko ni tomarimasu.
助かりました。ありがとうございます。 | Tasukarimashita. Arigatō gozaimasu.
おはようございます！何にしましょう？ | Ohayō gozaimasu! Nani ni shimashō?
トマトはいくらですか？ | Tomato wa ikura desu ka?
一袋三百円です。 | Hito-fukuro sanbyaku en desu.
一袋ください。 | Hito-fukuro kudasai.
一つ食べてみて！とても甘いですよ。 | Hitotsu tabete mite! Totemo amai desu yo.
うーん、おいしい。やっぱり二袋ください。 | Ūn, oishii. Yappari futa-fukuro kudasai.
袋はいりますか？ | Fukuro wa irimasu ka?
いいえ、持っています。ありがとうございます。 | Iie, motte imasu. Arigatō gozaimasu.
いかがですか？ | Ikaga desu ka?
すみません、注文したものと違います。 | Sumimasen, chūmon shita mono to chigaimasu.
申し訳ありません。何をご注文でしたか？ | Mōshiwake arimasen. Nani o go-chūmon deshita ka?
魚です。それと、ナッツとピーナッツのアレルギーがあります。 | Sakana desu. Sore to, nattsu to pīnattsu no arerugī ga arimasu.
かしこまりました。すぐにお取り替えします。 | Kashikomarimashita. Sugu ni o-torikae shimasu.
ありがとうございます。急がなくて大丈夫です。 | Arigatō gozaimasu. Isoganakute daijōbu desu.
お待ちの間に、お飲み物をお持ちしましょうか？ | O-machi no aida ni, o-nomimono o o-mochi shimashō ka?
はい、お水をお願いします。 | Hai, o-mizu o onegai shimasu.
こんにちは、どうされましたか？ | Konnichiwa, dō saremashita ka?
のどが痛いです。何か薬はありますか？ | Nodo ga itai desu. Nanika kusuri wa arimasu ka?
いつから痛いですか？ | Itsu kara itai desu ka?
昨日からです。せきも少し出ます。 | Kinō kara desu. Seki mo sukoshi demasu.
熱はありますか？ | Netsu wa arimasu ka?
ないと思います。 | Nai to omoimasu.
これを一日三回、食後に飲んでください。 | Kore o ichinichi sankai, shokugo ni nonde kudasai.
すみません、もう一度ゆっくり言ってください。 | Sumimasen, mō ichido yukkuri itte kudasai.
すみません、もう一度お願いします。 | Sumimasen, mō ichido onegai shimasu.
もう少しゆっくりお願いします。 | Mō sukoshi yukkuri onegai shimasu.
これは何と言いますか？ | Kore wa nan to iimasu ka?
それはどういう意味ですか？ | Sore wa dō iu imi desu ka?
わかりません。 | Wakarimasen.
ちょっと考えさせてください。 | Chotto kangaesasete kudasai.
まだ勉強中です。 | Mada benkyō-chū desu.`),
L('zh', 'zh-CN', 'Mandarin', '中文', '你好！', ['¥28', '¥6'], '', `
你好！想喝点什么？ | Nǐ hǎo! Xiǎng hē diǎn shénme?
我要一杯加奶的咖啡，谢谢。 | Wǒ yào yì bēi jiā nǎi de kāfēi, xièxie.
在这儿喝还是带走？ | Zài zhèr hē háishi dàizǒu?
在这儿喝。 | Zài zhèr hē.
要吃点什么吗？ | Yào chī diǎn shénme ma?
不用了，谢谢，就这些。 | Bú yòng le, xièxie, jiù zhèxiē.
一共二十八块。 | Yígòng èrshíbā kuài.
可以用支付宝吗？ | Kěyǐ yòng Zhīfùbǎo ma?
你好，我们好像没见过。你叫什么名字？ | Nǐ hǎo, wǒmen hǎoxiàng méi jiànguo. Nǐ jiào shénme míngzi?
我叫{n}。很高兴认识你。 | Wǒ jiào {n}. Hěn gāoxìng rènshi nǐ.
你是哪里人？ | Nǐ shì nǎlǐ rén?
我是伦敦人。你呢？ | Wǒ shì Lúndūn rén. Nǐ ne?
我是本地人。你喜欢这个城市吗？ | Wǒ shì běndì rén. Nǐ xǐhuan zhège chéngshì ma?
喜欢，特别喜欢。这里的东西真好吃。 | Xǐhuan, tèbié xǐhuan. Zhèlǐ de dōngxi zhēn hǎochī.
你说得很好！学了很久了吗？ | Nǐ shuō de hěn hǎo! Xué le hěn jiǔ le ma?
没有，才几个星期。我常常说错。 | Méiyǒu, cái jǐ ge xīngqī. Wǒ chángcháng shuōcuò.
你好，需要帮忙吗？ | Nǐ hǎo, xūyào bāngmáng ma?
需要，谢谢。去火车站怎么走？ | Xūyào, xièxie. Qù huǒchēzhàn zěnme zǒu?
一直往前走，第二个路口左转。 | Yìzhí wǎng qián zǒu, dì-èr ge lùkǒu zuǒ zhuǎn.
第二个路口左转。远吗？ | Dì-èr ge lùkǒu zuǒ zhuǎn. Yuǎn ma?
走路十分钟。也可以坐公交车。 | Zǒulù shí fēnzhōng. Yě kěyǐ zuò gōngjiāochē.
坐几路车？ | Zuò jǐ lù chē?
十二路。公交车站就在那儿。 | Shí'èr lù. Gōngjiāochēzhàn jiù zài nàr.
太好了，谢谢你的帮助。 | Tài hǎo le, xièxie nǐ de bāngzhù.
早上好！要点什么？ | Zǎoshang hǎo! Yào diǎn shénme?
西红柿多少钱？ | Xīhóngshì duōshao qián?
六块一斤。 | Liù kuài yì jīn.
来一斤，谢谢。 | Lái yì jīn, xièxie.
尝一个！特别甜。 | Cháng yí ge! Tèbié tián.
嗯，真好吃。那来两斤吧。 | Ǹg, zhēn hǎochī. Nà lái liǎng jīn ba.
要袋子吗？ | Yào dàizi ma?
不用，我有，谢谢。 | Bú yòng, wǒ yǒu, xièxie.
菜还可以吗？ | Cài hái kěyǐ ma?
不好意思，这不是我点的。 | Bù hǎoyìsi, zhè bú shì wǒ diǎn de.
哎呀，对不起。您点的是什么？ | Āiyā, duìbuqǐ. Nín diǎn de shì shénme?
我点的是鱼。还有，我对坚果过敏。 | Wǒ diǎn de shì yú. Háiyǒu, wǒ duì jiānguǒ guòmǐn.
好的，马上给您换。 | Hǎo de, mǎshàng gěi nín huàn.
谢谢，不着急。 | Xièxie, bù zháojí.
等的时候，给您拿点喝的吗？ | Děng de shíhou, gěi nín ná diǎn hē de ma?
好，来点水吧，谢谢。 | Hǎo, lái diǎn shuǐ ba, xièxie.
你好，哪里不舒服？ | Nǐ hǎo, nǎlǐ bù shūfu?
我嗓子疼。有什么药吗？ | Wǒ sǎngzi téng. Yǒu shénme yào ma?
疼了多久了？ | Téng le duō jiǔ le?
从昨天开始。还有点咳嗽。 | Cóng zuótiān kāishǐ. Hái yǒudiǎn késou.
发烧吗？ | Fāshāo ma?
应该没有。 | Yīnggāi méiyǒu.
这个一天吃三次，饭后吃。 | Zhège yì tiān chī sān cì, fàn hòu chī.
不好意思，能慢一点再说一遍吗？ | Bù hǎoyìsi, néng màn yìdiǎn zài shuō yí biàn ma?
不好意思，能再说一遍吗？ | Bù hǎoyìsi, néng zài shuō yí biàn ma?
请说慢一点。 | Qǐng shuō màn yìdiǎn.
这个怎么说？ | Zhège zěnme shuō?
那是什么意思？ | Nà shì shénme yìsi?
我听不懂。 | Wǒ tīng bu dǒng.
让我想一下。 | Ràng wǒ xiǎng yíxià.
我还在学。 | Wǒ hái zài xué.`),
L('ko', 'ko-KR', 'Korean', '한국어', '안녕하세요!', ['₩4,500', '₩6,000'], 'All in the polite "yo" style, which works with nearly everyone.', `
안녕하세요! 뭐 드릴까요? | Annyeonghaseyo! Mwo deurilkkayo?
라떼 한 잔 주세요. | Latte han jan juseyo.
드시고 가세요, 아니면 포장이세요? | Deusigo gaseyo, animyeon pojang-iseyo?
먹고 갈게요. | Meokgo galgeyo.
드실 것도 필요하세요? | Deusil geotdo piryohaseyo?
아니요, 괜찮아요. 그게 다예요. | Aniyo, gwaenchanayo. Geuge dayeyo.
사천오백 원입니다. | Sacheon-obaek won-imnida.
카드로 계산해도 돼요? | Kadeuro gyesanhaedo dwaeyo?
안녕하세요, 처음 뵙는 것 같아요. 이름이 뭐예요? | Annyeonghaseyo, cheoeum boemneun geot gatayo. Ireumi mwoyeyo?
제 이름은 {n}입니다. 반가워요. | Je ireumeun {n}-imnida. Bangawoyo.
어디에서 오셨어요? | Eodieseo osyeosseoyo?
런던에서 왔어요. 어디 분이세요? | Reondeon-eseo wasseoyo. Eodi bun-iseyo?
저는 여기 사람이에요. 이 도시 좋아하세요? | Jeoneun yeogi saram-ieyo. I dosi joahaseyo?
네, 정말 좋아요. 음식이 진짜 맛있어요. | Ne, jeongmal joayo. Eumsigi jinjja masisseoyo.
한국말 잘하시네요! 오래 배우셨어요? | Hangungmal jalhasineyo! Orae baeusyeosseoyo?
아니요, 몇 주밖에 안 됐어요. 많이 틀려요. | Aniyo, myeot ju-bakke an dwaesseoyo. Mani teullyeoyo.
안녕하세요, 도와드릴까요? | Annyeonghaseyo, dowadeurilkkayo?
네, 부탁드려요. 역에 어떻게 가요? | Ne, butakdeuryeoyo. Yeoge eotteoke gayo?
쭉 가다가 두 번째 골목에서 왼쪽으로 가세요. | Jjuk gadaga du beonjjae golmogeseo oenjjogeuro gaseyo.
두 번째에서 왼쪽이요. 멀어요? | Du beonjjae-eseo oenjjog-iyo. Meoreoyo?
걸어서 십 분이에요. 버스를 타도 돼요. | Georeoseo sip bun-ieyo. Beoseureul tado dwaeyo.
몇 번 버스를 타요? | Myeot beon beoseureul tayo?
십이 번이요. 바로 저기에 서요. | Sibi beon-iyo. Baro jeogie seoyo.
아, 네. 도와주셔서 감사합니다. | A, ne. Dowajusyeoseo gamsahamnida.
어서 오세요! 뭐 드릴까요? | Eoseo oseyo! Mwo deurilkkayo?
토마토 얼마예요? | Tomato eolmayeyo?
일 킬로에 육천 원이에요. | Il killo-e yukcheon won-ieyo.
오백 그램 주세요. | Obaek geuraem juseyo.
하나 드셔 보세요! 진짜 달아요. | Hana deusyeo boseyo! Jinjja darayo.
음, 맛있어요. 그냥 일 킬로 주세요. | Eum, masisseoyo. Geunyang il killo juseyo.
봉투 필요하세요? | Bongtu piryohaseyo?
아니요, 있어요. 감사합니다. | Aniyo, isseoyo. Gamsahamnida.
음식은 괜찮으세요? | Eumsigeun gwaenchaneuseyo?
죄송한데, 제가 시킨 게 아니에요. | Joesonghande, jega sikin ge anieyo.
아, 죄송합니다. 뭐 시키셨어요? | A, joesonghamnida. Mwo sikisyeosseoyo?
생선이요. 그리고 견과류하고 땅콩 알레르기가 있어요. | Saengseon-iyo. Geurigo gyeongwaryu-hago ttangkong allereugiga isseoyo.
네, 바로 바꿔 드릴게요. | Ne, baro bakkwo deurilgeyo.
감사합니다. 천천히 하세요. | Gamsahamnida. Cheoncheonhi haseyo.
기다리시는 동안 마실 것 좀 드릴까요? | Gidarisineun dongan masil geot jom deurilkkayo?
네, 물 좀 주세요. | Ne, mul jom juseyo.
안녕하세요, 어디가 불편하세요? | Annyeonghaseyo, eodiga bulpyeonhaseyo?
목이 아파요. 약 있어요? | Mogi apayo. Yak isseoyo?
언제부터 아프셨어요? | Eonjebuteo apeusyeosseoyo?
어제부터요. 기침도 조금 해요. | Eojebuteoyo. Gichimdo jogeum haeyo.
열이 있으세요? | Yeori isseuseyo?
없는 것 같아요. | Eomneun geot gatayo.
이거 하루에 세 번, 식후에 드세요. | Igeo harue se beon, sikhu-e deuseyo.
죄송한데, 천천히 다시 말씀해 주세요. | Joesonghande, cheoncheonhi dasi malsseumhae juseyo.
죄송한데, 다시 말씀해 주세요. | Joesonghande, dasi malsseumhae juseyo.
조금 천천히 말씀해 주세요. | Jogeum cheoncheonhi malsseumhae juseyo.
이거 어떻게 말해요? | Igeo eotteoke malhaeyo?
그게 무슨 뜻이에요? | Geuge museun tteus-ieyo?
이해가 안 돼요. | Ihaega an dwaeyo.
잠깐만요, 생각 좀 할게요. | Jamkkanmanyo, saenggak jom halgeyo.
아직 배우고 있어요. | Ajik baeugo isseoyo.`),
L('ar', 'ar-EG', 'Arabic (Egyptian)', 'العربية', 'أهلاً!', ['60 Egyptian pounds', '20 Egyptian pounds'], 'Egyptian Arabic, because people don\'t chat in the formal kind. Women say "mish fahma" for "I don\'t understand".', `
أهلاً! أجيبلك إيه؟ | Ahlan! Agiblak eh?
قهوة بلبن، لو سمحت. | Ahwa bi-laban, law samaht.
هنا ولا تيك أواي؟ | Hina walla take away?
هنا، لو سمحت. | Hina, law samaht.
تحب تاكل حاجة؟ | Teheb takol haga?
لا شكراً، كده تمام. | La shukran, keda tamam.
ستين جنيه. | Sittin gineh.
ممكن أدفع بالكارت؟ | Mumkin adfaʿ bil-kart?
أهلاً، أظن ما اتقابلناش قبل كده. اسمك إيه؟ | Ahlan, azonn ma t'abelnash abl keda. Ismak eh?
اسمي {n}. تشرفنا. | Ismi {n}. Tasharrafna.
إنت منين؟ | Inta mineen?
أنا من لندن. وإنت؟ | Ana min London. Winta?
أنا من هنا. المدينة عاجباك؟ | Ana min hina. El-madina ʿagbak?
أيوه، بحبها أوي. الأكل حلو جداً. | Aywa, bahebbaha awi. El-akl helw geddan.
كلامك حلو! بتتعلم من زمان؟ | Kalamak helw! Btetʿallem min zaman?
لا، من كام أسبوع بس. بغلط كتير. | La, min kam osbuʿ bass. Baghlat ktir.
أهلاً، أقدر أساعدك؟ | Ahlan, a'dar asaʿdak?
أيوه، لو سمحت. أروح المحطة إزاي؟ | Aywa, law samaht. Aruh el-mahatta ezzay?
امشي على طول، وبعدين تاني شمال. | Imshi ʿala tul, wbaʿden tani shmal.
تاني شمال. هي بعيدة؟ | Tani shmal. Heyya beʿida?
عشر دقايق مشي. أو ممكن تركب الأتوبيس. | ʿAshar da'aye' mashy. Aw mumkin terkab el-otobis.
أركب أتوبيس كام؟ | Arkab otobis kam?
رقم اتناشر. بيقف هناك على طول. | Raqam itnashar. Byo'af henak ʿala tul.
تمام، شكراً على المساعدة. | Tamam, shukran ʿala el-mosaʿda.
صباح الخير! أجيبلك إيه؟ | Sabah el-kheir! Agiblak eh?
الطماطم بكام؟ | Et-tamatem bikam?
الكيلو بعشرين جنيه. | El-kilo bi-ʿishrin gineh.
نص كيلو، لو سمحت. | Noss kilo, law samaht.
دوق واحدة! مسكرة أوي. | Du' wahda! Mesakkara awi.
ممم، حلوة أوي. خليها كيلو. | Mmm, helwa awi. Khalliha kilo.
أجيبلك كيس؟ | Agiblak kis?
لا، معايا واحد، شكراً. | La, maʿaya wahed, shukran.
كله تمام؟ | Kollo tamam?
معلش، مش ده اللي طلبته. | Maʿlesh, mish da elli talabto.
آسف جداً. كان الطلب إيه؟ | Asef geddan. Kan et-talab eh?
السمك. وعندي حساسية من المكسرات. | Es-samak. Wʿandi hasaseyya min el-mekassarat.
أكيد. هغيره حالاً. | Akid. Haghayyaro halan.
شكراً. مفيش استعجال. | Shukran. Mafish esteʿgal.
أجيبلك حاجة للشرب على ما الأكل ييجي؟ | Agiblak haga lesh-shorb ʿala ma el-akl yigi?
أيوه، شوية ميه، لو سمحت. | Aywa, shwayyet mayya, law samaht.
أهلاً، أقدر أساعدك إزاي؟ | Ahlan, a'dar asaʿdak ezzay?
زوري بيوجعني. عندك حاجة للزور؟ | Zori byewgaʿni. ʿAndak haga lez-zor?
بيوجعك من إمتى؟ | Byewgaʿak min emta?
من امبارح. وعندي كحة شوية. | Min embareh. Wʿandi kohha shwayya.
عندك سخونية؟ | ʿAndak sokhoneyya?
ما أظنش. | Ma azonnesh.
خد ده تلات مرات في اليوم، بعد الأكل. | Khod da talat marrat fi el-yom, baʿd el-akl.
معلش، ممكن تاني بس بالراحة؟ | Maʿlesh, mumkin tani bass ber-raha?
معلش، ممكن تاني؟ | Maʿlesh, mumkin tani?
بالراحة شوية، لو سمحت. | Ber-raha shwayya, law samaht.
ده بيتقال إزاي؟ | Da byet'al ezzay?
يعني إيه؟ | Yaʿni eh?
مش فاهم. | Mish fahem.
ثانية واحدة أفكر. | Sanya wahda afakkar.
لسه بتعلم. | Lessa batʿallem.`),
L('hi', 'hi-IN', 'Hindi', 'हिन्दी', 'नमस्ते!', ['₹80', '₹40'], 'Women say "seekh rahi hoon" for "I\'m learning". The rest works for everyone.', `
नमस्ते! क्या लेंगे आप? | Namaste! Kya lenge aap?
एक दूध वाली कॉफ़ी दीजिए। | Ek doodh vaali coffee deejiye.
यहीं पिएँगे या पैक कर दूँ? | Yaheen piyenge ya pack kar doon?
यहीं, प्लीज़। | Yaheen, please.
कुछ खाने के लिए? | Kuchh khaane ke liye?
नहीं, शुक्रिया, बस इतना ही। | Nahin, shukriya, bus itna hi.
अस्सी रुपये हुए। | Assi rupaye hue.
क्या कार्ड से पेमेंट हो जाएगा? | Kya card se payment ho jaega?
नमस्ते, शायद हम पहले नहीं मिले। आपका नाम क्या है? | Namaste, shaayad hum pehle nahin mile. Aapka naam kya hai?
मेरा नाम {n} है। आपसे मिलकर अच्छा लगा। | Mera naam {n} hai. Aapse milkar achchha laga.
आप कहाँ से हैं? | Aap kahaan se hain?
मैं लंदन से हूँ। और आप? | Main London se hoon. Aur aap?
मैं यहीं से हूँ। आपको शहर पसंद है? | Main yaheen se hoon. Aapko shehar pasand hai?
हाँ, बहुत पसंद है। खाना सच में बहुत अच्छा है। | Haan, bahut pasand hai. Khaana sach mein bahut achchha hai.
आप अच्छा बोलते हैं! कब से सीख रहे हैं? | Aap achchha bolte hain! Kab se seekh rahe hain?
बस कुछ हफ़्तों से। मुझसे बहुत ग़लतियाँ होती हैं। | Bus kuchh hafton se. Mujhse bahut galtiyaan hoti hain.
नमस्ते, क्या मैं आपकी मदद करूँ? | Namaste, kya main aapki madad karoon?
जी हाँ। स्टेशन कैसे जाऊँ? | Ji haan. Station kaise jaoon?
सीधे जाइए, फिर दूसरी गली से बाएँ मुड़िए। | Seedhe jaiye, phir doosri gali se baaen mudiye.
दूसरी गली से बाएँ। क्या दूर है? | Doosri gali se baaen. Kya door hai?
पैदल दस मिनट। या आप बस ले सकते हैं। | Paidal das minute. Ya aap bus le sakte hain.
कौन सी बस लूँ? | Kaun si bus loon?
बारह नंबर। वहीं रुकती है। | Baarah number. Vaheen rukti hai.
बढ़िया, मदद के लिए शुक्रिया। | Badhiya, madad ke liye shukriya.
नमस्ते! क्या दूँ आपको? | Namaste! Kya doon aapko?
टमाटर कैसे दिए? | Tamaatar kaise diye?
चालीस रुपये किलो। | Chaalees rupaye kilo.
आधा किलो दीजिए। | Aadha kilo deejiye.
एक चखकर देखिए! बहुत मीठे हैं। | Ek chakhkar dekhiye! Bahut meethe hain.
वाह, बहुत अच्छे हैं। एक किलो कर दीजिए। | Vaah, bahut achchhe hain. Ek kilo kar deejiye.
थैला चाहिए? | Thaila chaahiye?
नहीं, मेरे पास है, शुक्रिया। | Nahin, mere paas hai, shukriya.
सब ठीक है? | Sab theek hai?
माफ़ कीजिए, मैंने यह ऑर्डर नहीं किया था। | Maaf keejiye, maine yeh order nahin kiya tha.
अरे, माफ़ कीजिए। आपने क्या ऑर्डर किया था? | Aray, maaf keejiye. Aapne kya order kiya tha?
मछली। और मुझे मेवों और मूँगफली से एलर्जी है। | Machhli. Aur mujhe mevon aur moongphali se allergy hai.
ज़रूर। मैं अभी बदल देता हूँ। | Zaroor. Main abhi badal deta hoon.
शुक्रिया। कोई जल्दी नहीं है। | Shukriya. Koi jaldi nahin hai.
तब तक पीने के लिए कुछ लाऊँ? | Tab tak peene ke liye kuchh laaoon?
हाँ, थोड़ा पानी दीजिए। | Haan, thoda paani deejiye.
नमस्ते, बताइए, क्या हुआ? | Namaste, bataiye, kya hua?
मेरे गले में दर्द है। इसके लिए कुछ है? | Mere gale mein dard hai. Iske liye kuchh hai?
कब से दर्द है? | Kab se dard hai?
कल से। और थोड़ी खाँसी भी है। | Kal se. Aur thodi khaansi bhi hai.
बुखार है? | Bukhaar hai?
मुझे नहीं लगता। | Mujhe nahin lagta.
यह दिन में तीन बार लीजिए, खाने के बाद। | Yeh din mein teen baar leejiye, khaane ke baad.
माफ़ कीजिए, ज़रा धीरे-धीरे फिर से बोलिए। | Maaf keejiye, zara dheere-dheere phir se boliye.
माफ़ कीजिए, फिर से बोलिए। | Maaf keejiye, phir se boliye.
थोड़ा धीरे, प्लीज़। | Thoda dheere, please.
इसे कैसे कहते हैं? | Ise kaise kehte hain?
इसका मतलब क्या है? | Iska matlab kya hai?
मुझे समझ नहीं आया। | Mujhe samajh nahin aaya.
एक सेकंड सोचने दीजिए। | Ek second sochne deejiye.
मैं अभी सीख रहा हूँ। | Main abhi seekh raha hoon.`),
];
