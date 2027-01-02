// Thirty-one more places, for Greek only. Each line is written as greek=meaning/greek=meaning | the English.
// A star marks the eight words that place teaches first. Lines alternate: them, you, them, you...
// Fields: id | who | backdrop | title | You can ... | who they are // goals // twist // what to get across in each of your four lines
const GREEK = `
bakery|Bun|bakery|Go to the bakery|buy bread and a snack|a friendly baker who opens at six every morning//Choose some bread/Ask if it's fresh/Get something sweet//The cheese pies have sold out, so suggest a spinach one.//Ask for a cheese pie and some bread./You want brown. Check it's fresh./Ask for it sliced./You'd like something sweet. Ask what's good.
Καλημέρα!=good morning/Τι=what/θα θέλατε;=would you like | Good morning! What would you like?
Μία=one/*τυρόπιτα=cheese pie/και=and/ένα=a/*ψωμί,=bread/παρακαλώ.=please | A cheese pie and a loaf of bread, please.
Το=the/ψωμί=bread/*άσπρο=white/ή=or/μαύρο;=brown | White bread or brown?
*Μαύρο.=brown/Είναι=is it/*φρέσκο;=fresh | Brown. Is it fresh?
Μόλις=just/βγήκε=it came out/από=of/τον=the/φούρνο.=oven | It's just come out of the oven.
Ωραία.=lovely/Το θέλω=I want it/*κομμένο,=sliced/παρακαλώ.=please | Lovely. I'd like it sliced, please.
Κάτι=anything/*άλλο;=else | Anything else?
Κάτι=something/*γλυκό.=sweet/Τι=what/μου προτείνετε;=do you recommend | Something sweet. What do you recommend?

taverna|Olive|taverna|Get a table|get a table at a taverna|a busy waiter at a taverna by the sea//Ask for a table/Say where you'd like to sit/Ask for the menu//The outside tables are taken, but one might free up soon.//You haven't booked. Ask for a table for two./Outside, near the sea if possible./No problem, you'll wait./Perfect. Ask for the menu.
Καλησπέρα!=good evening/Έχετε=do you have/*κράτηση;=a booking | Good evening! Do you have a booking?
Όχι.=no/Έχετε=do you have/*τραπέζι=a table/για=for/*δύο;=two | No. Do you have a table for two?
Μέσα=inside/ή=or/έξω;=outside | Inside or outside?
*Έξω,=outside/κοντά=near/στη=to the/*θάλασσα,=sea/αν γίνεται.=if possible | Outside, near the sea if possible.
Σε=in/δέκα=ten/λεπτά.=minutes/Πειράζει;=is that a problem | In ten minutes. Is that a problem?
Δεν πειράζει,=no problem/*περιμένουμε.=we'll wait | No problem, we'll wait.
Το=the/τραπέζι σας=your table/είναι=is/*έτοιμο.=ready/Ελάτε!=come | Your table's ready. Come through!
Τέλεια!=perfect/Μας φέρνετε=can you bring us/τον=the/*κατάλογο;=menu | Perfect! Can you bring us the menu?

order|Olive|taverna|Order a meal|order a meal|a proud waiter who knows what's good today//Order a starter/Ask about the fish/Order some wine//The octopus has just run out, so offer the sardines.//Order a Greek salad to start./Ask what fish they have today./Say you'll have that./Order half a litre of white wine.
Είστε=are you/έτοιμοι;=ready/Τι=what/θα πάρετε;=will you have | Are you ready? What will you have?
Μία=one/χωριάτικη=village/*σαλάτα=salad/*για αρχή.=to start | A Greek salad to start.
Και=and/για=for/κυρίως;=main course | And for your main course?
Τι=what/*ψάρια=fish/έχετε=do you have/*σήμερα;=today | What fish do you have today?
Έχουμε=we have/φρέσκο=fresh/*χταπόδι=octopus/στα κάρβουνα.=on the grill | We have fresh grilled octopus.
Ωραία,=lovely/*θα πάρω=I'll have/αυτό.=that | Lovely, I'll have that.
Και=and/να πιείτε;=to drink | And to drink?
Μισό=half/κιλό=a kilo (litre)/*λευκό=white/*κρασί.=wine | Half a litre of white wine.

menu|Olive|taverna|Ask about the menu|find out what's in a dish|a waiter who is proud of the cooking//Ask what a dish is/Say what you can't eat/Choose something//Their first choice has run out today, so suggest another dish.//Ask what this dish is./Ask if it has nuts in it./You don't eat meat. Ask what they recommend./Lovely. Say you'll try them.
Θέλετε=do you want/να σας εξηγήσω=me to explain/κάτι;=something | Would you like me to explain anything?
Ναι.=yes/Τι=what/είναι=is/αυτό=this/το=the/*πιάτο;=dish | Yes. What is this dish?
Είναι=it is/μελιτζάνες=aubergines/με=with/*ντομάτα=tomato/και=and/*τυρί.=cheese | It's aubergines with tomato and cheese.
Έχει=does it have/μέσα=inside/*ξηρούς καρπούς;=nuts | Does it have nuts in it?
Όχι,=no/μόνο=only/*σκόρδο=garlic/και=and/μυρωδικά.=herbs | No, just garlic and herbs.
Δεν τρώω=I don't eat/*κρέας.=meat/Τι=what/*μου προτείνετε;=do you recommend | I don't eat meat. What do you recommend?
Τα γεμιστά.=stuffed vegetables/Είναι=they are/χωρίς=without/κιμά.=mince | The stuffed vegetables. There's no mince in them.
Ωραία,=lovely/*θα τα δοκιμάσω.=I'll try them | Lovely, I'll try them.

bar|Fizz|bar|Order at a bar|get a round in|a lively bartender on a warm night//Order some drinks/Say what size/Sort out paying//Only bottles are left, the draught has gone.//Order two beers./One small, one large./Yes, and a water with ice./Now. Then say cheers.
Γεια!=hi/Τι=what/θα πιείτε;=will you drink | Hi! What are you drinking?
Δύο=two/*μπίρες,=beers/παρακαλώ.=please | Two beers, please.
Μικρές=small/ή=or/μεγάλες;=large | Small or large?
Μία=one/*μικρή=small/και=and/μία=one/*μεγάλη.=large | One small and one large.
Θέλετε=do you want/*ποτήρια;=glasses | Do you want glasses?
Ναι,=yes/και=and/ένα=a/νερό=water/με=with/*πάγο.=ice | Yes, and a water with ice.
Πληρώνετε=are you paying/τώρα=now/ή=or/*μετά;=later | Are you paying now or later?
*Τώρα.=now/*Στην υγειά μας!=cheers | Now. Cheers!

souvlaki|Milo|market|Get a souvlaki|order a souvlaki your way|a fast-talking souvlaki seller with a queue, who uses the friendly you//Order for two/Say what to leave out/Ask what you owe//The chicken needs five more minutes, so offer pork straight away.//Two chicken gyros pittas./No onion, but lots of tzatziki./Yes, and a bit of salt./To take away. Ask what you owe.
Γεια σου!=hi/Τι=what/θα πάρεις;=will you have | Hi! What will you have?
Δύο=two/*πίτες=pittas/με=with/γύρο=gyros/*κοτόπουλο.=chicken | Two chicken gyros pittas.
Απ' όλα;=with everything | With everything on?
*Χωρίς=without/*κρεμμύδι,=onion/αλλά=but/με=with/πολύ=lots of/τζατζίκι.=tzatziki | No onion, but with lots of tzatziki.
*Πατάτες=chips/μέσα;=inside | Chips in it?
Ναι,=yes/και=and/βάλε=put/λίγο=a bit of/*αλάτι.=salt | Yes, and put a bit of salt on.
Για=for/εδώ=here/ή=or/στο χέρι;=in the hand | For here or to take away?
*Στο χέρι.=in the hand/Τι=what/*χρωστάω;=do I owe | To take away. What do I owe you?

bill|Milo|table|Ask for the bill|sort out the bill|a kind waiter at the end of a long evening//Say you enjoyed it/Ask for the bill/Point out a mistake//The card machine is broken, so ask if they have cash.//Say it was all very tasty./No dessert, you've eaten a lot. Ask for the bill./Together. But there's a mistake./No problem. Tell them to keep the change.
Όλα=everything/καλά;=all right | Is everything all right?
Ήταν=it was/όλα=all/πολύ=very/*νόστιμα.=tasty | It was all very tasty.
Χαίρομαι!=I'm glad/Θέλετε=do you want/κάτι=something/*γλυκό;=sweet | I'm glad! Would you like something sweet?
Όχι,=no/*έφαγα=I ate/πολύ.=a lot/Τον=the/*λογαριασμό,=bill/παρακαλώ.=please | No, I've eaten a lot. The bill, please.
Μαζί=together/ή=or/*χωριστά;=separately | Together or separately?
*Μαζί.=together/Αλλά=but/έχει=there's/ένα=a/*λάθος=mistake/εδώ.=here | Together. But there's a mistake here.
Έχετε δίκιο,=you're right/συγγνώμη.=sorry/Το διορθώνω.=I'll fix it | You're right, sorry. I'll fix it.
Δεν πειράζει.=no problem/Κρατήστε=keep/τα=the/*ρέστα.=change | No problem. Keep the change.

book|Ring|own|Book a table by phone|book a table over the phone|the owner of a noisy taverna called The Seagull, on the phone//Say you want to book/Give the day and time/Give your name//Nine o'clock is full, so offer half past nine.//Say you want to book a table./Four people, tomorrow evening./At nine. Ask if that's possible./Give your name and say thank you.
Ταβέρνα=taverna/Ο Γλάρος,=The Seagull/λέγετε.=go ahead | The Seagull taverna, hello.
Καλησπέρα.=good evening/Θέλω=I want/*να κλείσω=to book/ένα=a/τραπέζι.=table | Good evening. I'd like to book a table.
Για=for/πόσα=how many/*άτομα;=people | For how many people?
*Τέσσερα.=four/*Αύριο=tomorrow/το=the/*βράδυ.=evening | Four. Tomorrow evening.
Τι ώρα;=what time | What time?
*Στις εννιά.=at nine/*Γίνεται;=is that possible | At nine. Is that possible?
Βεβαίως.=certainly/Σε τι=in what/*όνομα;=name | Certainly. What name is it?
Στο=in the/όνομα=name/{n}.={n}/Ευχαριστώ=thank you/πολύ!=very much | It's {n}. Thanks very much!

bus|Bea|road|Catch a bus|catch the right bus|an older local waiting at the bus stop who loves a chat//Find the stop/Ask how often it comes/Ask where to get off//There's a strike this afternoon, so warn them.//Ask where the stop for the centre is./Ask how often it comes./Ask where to buy a ticket./Ask which stop to get off at.
Γεια σας,=hello/ψάχνετε=are you looking for/κάτι;=something | Hello, are you looking for something?
Ναι,=yes/πού=where/είναι=is/η=the/*στάση=stop/για=for/το=the/*κέντρο;=centre | Yes, where's the stop for the centre?
*Απέναντι,=opposite/δίπλα=next/στην=to the/τράπεζα.=bank | Opposite, next to the bank.
*Κάθε πότε=how often/περνάει;=does it come | How often does it come?
Κάθε=every/είκοσι=twenty/λεπτά.=minutes | Every twenty minutes.
Και=and/πού=where/*αγοράζω=do I buy/*εισιτήριο;=ticket | And where do I buy a ticket?
Από=from/το=the/*περίπτερο,=kiosk/εκεί.=there | From the kiosk, over there.
Ευχαριστώ.=thank you/Σε ποια=at which/στάση=stop/*κατεβαίνω;=do I get off | Thank you. Which stop do I get off at?

taxi|Zip|road|Take a taxi|get across town in a taxi|a chatty taxi driver with opinions on everything//Say where you're going/Ask the price/Say you're in a hurry//The main road is closed, so suggest a longer way round.//To the port. Ask how much it is./That's fine. You're in a bit of a hurry./Your boat leaves at ten./Here is fine. Tell them to keep the change.
Καλημέρα!=good morning/Πού=where/πάμε;=are we going | Good morning! Where are we going?
Στο=to the/*λιμάνι,=port/παρακαλώ.=please/Πόσο=how much/κάνει;=is it | To the port, please. How much is it?
*Περίπου=about/δεκαπέντε=fifteen/ευρώ.=euros | About fifteen euros.
*Εντάξει.=OK/*Βιάζομαι=I'm in a hurry/λίγο.=a bit | OK. I'm in a bit of a hurry.
Έχει=there's/πολλή=a lot of/*κίνηση=traffic/σήμερα.=today | There's a lot of traffic today.
*Το πλοίο=the boat/*φεύγει=leaves/στις δέκα.=at ten | The boat leaves at ten.
Θα προλάβουμε.=we'll make it/Πού=where/να σταματήσω;=shall I stop | We'll make it. Where shall I stop?
Εδώ=here/είναι=is/*μια χαρά.=fine/Κρατήστε=keep/τα=the/ρέστα.=change | Here is fine. Keep the change.

ferry|Skip|harbour|Buy a ferry ticket|buy a ferry ticket|a brisk ticket seller in a kiosk at the harbour//Buy your tickets/Ask how long it takes/Find out where to board//It's windy and the eight o'clock boat is cancelled.//Two tickets for Aegina. Ask when it leaves./At eleven. Ask how long it takes./No car, you're on foot. Ask which gate./Good. Now ask about the return.
Παρακαλώ,=go ahead/πού=where/πάτε;=are you going | Yes, where are you going?
Δύο=two/*εισιτήρια=tickets/για=for/την Αίγινα.=Aegina/*Πότε=when/φεύγει;=does it leave | Two tickets for Aegina. When does it leave?
Στις οκτώ=at eight/ή=or/στις έντεκα.=at eleven | At eight or at eleven.
Στις έντεκα.=at eleven/*Πόση ώρα=how long/κάνει;=does it take | At eleven. How long does it take?
Μία=one/ώρα.=hour/Έχετε=do you have/*αυτοκίνητο;=a car | One hour. Do you have a car?
Όχι,=no/είμαστε=we're/*με τα πόδια.=on foot/Σε ποια=at which/*πύλη;=gate | No, we're on foot. Which gate?
Πύλη=gate/οκτώ.=eight/Να είστε=be/εκεί=there/*νωρίς.=early | Gate eight. Be there early.
Ωραία.=good/Και=and/*η επιστροφή;=the return | Good. And the return?

hire|Kiki|road|Hire a car|hire a car|a relaxed clerk at a small car hire office//Say what you booked/Ask about insurance/Point out damage//The small car isn't back yet, so offer a bigger one for the same price.//A small car, for three days./Here you are. Ask if insurance is included./Point out a scratch and say you're taking a photo./OK. Ask what petrol it takes.
Καλημέρα!=good morning/Έχετε=do you have/κράτηση;=a booking | Good morning! Do you have a booking?
Ναι,=yes/ένα=a/μικρό=small/*αυτοκίνητο=car/για=for/τρεις=three/*μέρες.=days | Yes, a small car for three days.
Το δίπλωμά σας,=your licence/παρακαλώ.=please | Your licence, please.
*Ορίστε.=here you are/Η=the/*ασφάλεια=insurance/είναι=is/μέσα;=included | Here you are. Is insurance included?
Ναι,=yes/όλα=everything/είναι=is/μέσα.=included | Yes, everything's included.
Έχει=it has/μια=a/*γρατζουνιά=scratch/εδώ.=here/Βγάζω=I'm taking/*φωτογραφία.=a photo | It has a scratch here. I'm taking a photo.
Κανένα πρόβλημα.=no problem/Το θέλουμε=we want it/πίσω=back/*γεμάτο.=full | No problem. We want it back full.
Εντάξει.=OK/Τι=what/*βενζίνη=petrol/παίρνει;=does it take | OK. What petrol does it take?

petrol|Zip|road|Fill up with petrol|fill the car up|a cheerful petrol station attendant who fills the car for you//Say what petrol you need/Get the tyres checked/Find out where to pay//One tyre looks worn, so say they should get it changed soon.//Unleaded. Ask them to fill it up./No, but ask about the tyres./Say thanks. Ask if there's a toilet./Ask if you pay inside.
Καλησπέρα!=good evening/Τι=what/βάζουμε;=are we putting in | Good evening! What are we putting in?
*Αμόλυβδη.=unleaded/*Γεμίστε το,=fill it up/παρακαλώ.=please | Unleaded. Fill it up, please.
Να κοιτάξω=shall I check/τα=the/*λάδια;=oil | Shall I check the oil?
Όχι,=no/αλλά=but/τα=the/*λάστιχα,=tyres/αν μπορείτε.=if you can | No, but the tyres, if you can.
Το=the/πίσω=back one/θέλει=needs/λίγο=a bit of/αέρα.=air | The back one needs a bit of air.
Ευχαριστώ.=thank you/Έχετε=do you have/*τουαλέτα;=a toilet | Thank you. Do you have a toilet?
Ναι,=yes/*δεξιά,=on the right/δίπλα=next/στο=to the/*ταμείο.=till | Yes, on the right, next to the till.
Πληρώνω=do I pay/*μέσα;=inside | Do I pay inside?

checkin|Kiki|hotel|Check in|check in to a hotel|a warm receptionist at a small family hotel//Say what you booked/Ask about the room/Ask about breakfast//The room isn't ready for another hour, so offer a coffee.//Yes, a room for two nights./Here you are. Ask if it has a view./Ask if there's a lift./Ask what time breakfast is.
Καλώς ήρθατε!=welcome/Έχετε=do you have/κράτηση;=a booking | Welcome! Do you have a booking?
Ναι,=yes/ένα=a/*δωμάτιο=room/για=for/δύο=two/*νύχτες.=nights | Yes, a room for two nights.
*Το διαβατήριό σας,=your passport/παρακαλώ.=please | Your passport, please.
Ορίστε.=here you are/Έχει=does it have/*θέα;=a view | Here you are. Does it have a view?
Ναι,=yes/στη θάλασσα.=of the sea/Είναι=it's/στον=on the/τρίτο=third/όροφο.=floor | Yes, of the sea. It's on the third floor.
Υπάρχει=is there/*ασανσέρ;=a lift | Is there a lift?
Φυσικά.=of course/Ορίστε=here's/το=the/*κλειδί.=key | Of course. Here's the key.
Ευχαριστώ.=thank you/*Τι ώρα=what time/είναι=is/το=the/*πρωινό;=breakfast | Thank you. What time is breakfast?

ask|Kiki|hotel|Ask for what you need|ask for things at a hotel|a helpful receptionist who also runs the pool//Ask for towels/Get online/Swap something in the room//The wifi is down until this afternoon.//Ask for two more towels./Ask for the internet password./You found it. The pillow is hard./Say thank you warmly. Ask when the pool closes.
Καλημέρα!=good morning/Χρειάζεστε=do you need/κάτι;=something | Good morning! Do you need something?
Θα ήθελα=I'd like/δύο=two/*πετσέτες=towels/ακόμα.=more | I'd like two more towels.
Βεβαίως.=certainly/Κάτι=anything/άλλο;=else | Certainly. Anything else?
Ποιος=what/είναι=is/ο=the/*κωδικός=password/για=for/το=the/*ίντερνετ;=internet | What's the password for the internet?
Είναι=it's/πίσω από=behind/την=the/*πόρτα.=door | It's behind the door.
Τον βρήκα.=I found it/Το=the/*μαξιλάρι=pillow/είναι=is/*σκληρό.=hard | I found it. The pillow is hard.
Σας φέρνω=I'll bring you/ένα=a/*πιο μαλακό.=softer | I'll bring you a softer one.
Να είστε καλά!=be well (thank you)/Πότε=when/κλείνει=does close/η=the/*πισίνα;=pool | Thank you! When does the pool close?

aircon|Kiki|hotel|Report a problem|get something fixed in your room|a receptionist who wants to put things right//Say what's broken/Give your room number/Ask for a different room//The engineer can't come until tomorrow, so offer a fan.//The air con isn't working./Room 203. It's very hot./Say thanks. The tap's dripping too./Yes, somewhere quieter if possible.
Ρεσεψιόν,=reception/λέγετε.=go ahead | Reception, hello.
Το=the/*κλιματιστικό=air con/*δεν δουλεύει.=isn't working | The air con isn't working.
Σε ποιο=in which/δωμάτιο=room/είστε;=are you | Which room are you in?
Στο=in/*διακόσια τρία.=203/Κάνει=it's/πολλή=a lot of/*ζέστη.=heat | In 203. It's very hot.
Συγγνώμη!=sorry/Στέλνω=I'm sending/κάποιον=someone/αμέσως.=right away | Sorry! I'm sending someone right away.
Ευχαριστώ.=thank you/Στάζει=is dripping/και=also/η=the/*βρύση.=tap | Thank you. The tap's dripping too.
Θέλετε=do you want/*να αλλάξετε=to change/δωμάτιο;=room | Do you want to change rooms?
Ναι,=yes/κάτι=something/*πιο ήσυχο,=quieter/*αν γίνεται.=if possible | Yes, something quieter, if possible.

kiosk|Penny|way|Stop at a kiosk|get bits and pieces at a kiosk|a deadpan kiosk owner who sells everything//Buy a drink/Ask for a charger/Talk about the price//The cheap chargers never last, so say so honestly.//A bottle of water and some chewing gum./Very cold. Ask for a phone charger./It's a bit expensive. Ask for something cheaper./All right, you'll take it. You have no small change.
Καλημέρα!=good morning/Πείτε μου.=tell me | Good morning! What can I get you?
Ένα=a/*μπουκάλι=bottle/νερό=of water/και=and/*τσίχλες.=chewing gum | A bottle of water and some chewing gum.
*Κρύο=cold/το=the/νερό;=water | Do you want the water cold?
Πολύ=very/κρύο.=cold/Έχετε=do you have/*φορτιστή=a charger/για=for/*κινητό;=mobile | Very cold. Do you have a phone charger?
Έχω=I have/αυτόν,=this one/δέκα=ten/ευρώ.=euros | I've got this one, ten euros.
Είναι=it's/λίγο=a bit/*ακριβός.=expensive/Έχετε=do you have/κάτι=something/*πιο φτηνό;=cheaper | It's a bit expensive. Do you have something cheaper?
Όχι,=no/αλλά=but/αυτός=this one/είναι=is/καλός.=good | No, but this one's good.
Καλά,=all right/τον παίρνω.=I'll take it/Δεν έχω=I don't have/*ψιλά.=small change | All right, I'll take it. I don't have any change.

supermarket|Penny|bakery|Find things in a supermarket|find what you need in a supermarket|a patient shop assistant stacking shelves//Ask where something is/Ask about something they don't have/Order at the cheese counter//The feta is on offer if they buy half a kilo.//Ask where the eggs are./Ask for lactose-free milk./That's a shame. You'd like some feta too./Two hundred grams.
Μπορώ=can I/να σας βοηθήσω;=help you | Can I help you?
Πού=where/είναι=are/τα=the/*αυγά;=eggs | Where are the eggs?
Στο βάθος,=at the back/δίπλα=next/στα=to the/*τυριά.=cheeses | At the back, next to the cheeses.
Έχετε=do you have/γάλα=milk/*χωρίς=without/*λακτόζη;=lactose | Do you have lactose-free milk?
*Τελείωσε.=it's run out/Θα έχουμε=we'll have some/αύριο=tomorrow/το=the/*πρωί.=morning | It's run out. We'll have some tomorrow morning.
*Κρίμα.=that's a shame/Θέλω=I want/και=also/λίγη=a bit of/φέτα.=feta | That's a shame. I'd like some feta too.
Πόση=how much/θέλετε;=do you want | How much do you want?
*Διακόσια γραμμάρια,=200 grams/παρακαλώ.=please | 200 grams, please.

clothes|Penny|shop|Try on clothes|buy something to wear|a stylish shop assistant who tells the truth//Say what you're after/Ask to try it on/Ask for another size//They only have the bigger size in green.//A shirt. Ask if they have this in blue./Medium. Ask to try it on./It's tight. Ask for a bigger one./Say you'll take it.
Γεια σας!=hello/Ψάχνετε=are you looking for/κάτι;=something | Hello! Are you looking for something?
Ένα=a/*πουκάμισο.=shirt/Έχετε=do you have/αυτό=this/σε=in/*μπλε;=blue | A shirt. Do you have this in blue?
Τι=what/*νούμερο=size/φοράτε;=do you wear | What size are you?
*Μεσαίο.=medium/Μπορώ=can I/*να το δοκιμάσω;=try it on | Medium. Can I try it on?
Βεβαίως,=certainly/εκεί=there/αριστερά.=on the left | Certainly, over there on the left.
Μου είναι=on me it's/*στενό.=tight/Έχετε=do you have/ένα=a/*πιο μεγάλο;=bigger one | It's tight. Do you have a bigger one?
Ορίστε.=here you are/Σας πάει=it suits you/πολύ!=a lot | Here you are. It really suits you!
Ευχαριστώ!=thank you/*Θα το πάρω.=I'll take it | Thank you! I'll take it.

family|Hettie|home|Talk about your family|talk about your family|a curious neighbour who has invited you to sit down, using the friendly you//Say who's in your family/Answer a question about ages/Ask about theirs//You have a twin who lives in London. See if they ask about them.//You have a brother and a sister./Two, a boy and a girl./Five and eight. Then ask if they have children./Ask if they live nearby.
Έχεις=do you have/μεγάλη=a big/*οικογένεια;=family | Do you have a big family?
Έχω=I have/έναν=a/*αδερφό=brother/και=and/μία=a/*αδερφή.=sister | I have a brother and a sister.
Έχεις=do you have/παιδιά;=children | Do you have children?
Δύο,=two/ένα=a/*αγόρι=boy/και=and/ένα=a/*κορίτσι.=girl | Two, a boy and a girl.
Τι ωραία!=how lovely/*Πόσο χρονών=how old/είναι;=are they | How lovely! How old are they?
Πέντε=five/και=and/οκτώ.=eight/Εσύ=you/έχεις=do you have/*παιδιά;=children | Five and eight. Do you have children?
Όχι,=no/αλλά=but/έχω=I have/πολλά=lots of/ανίψια.=nieces and nephews | No, but I have lots of nieces and nephews.
Μένουν=do they live/*κοντά;=nearby | Do they live nearby?

work|Fern|meet|Say what you do|talk about work|a friendly guest at a party, using the friendly you//Say what you do/Say how you find it/Ask about their work//You're thinking of quitting to open a bookshop.//You work in a school./You like it but it's tiring. Ask what they do./That's hard! Ask when their day off is./You're free at the weekend.
Τι=what/*δουλειά=job/κάνεις;=do you do | What do you do for work?
*Δουλεύω=I work/σε=in/ένα=a/*σχολείο.=school | I work in a school.
Σου αρέσει;=do you like it | Do you like it?
Ναι,=yes/αλλά=but/είναι=it's/*κουραστικό.=tiring/Εσύ=you/τι=what/κάνεις;=do you do | Yes, but it's tiring. What do you do?
Είμαι=I'm/μαγείρισσα=a cook/σε=in/μια=a/ταβέρνα.=taverna/Δουλεύω=I work/κάθε=every/βράδυ.=evening | I'm a cook in a taverna. I work every evening.
*Δύσκολο!=hard/Πότε=when/έχεις=do you have/*ρεπό;=a day off | That's hard! When's your day off?
Μόνο=only/*τη Δευτέρα.=on Monday | Only on Monday.
Εγώ=I/έχω=have/το=the/*Σαββατοκύριακο.=weekend | I get the weekend.

weather|Sunny|beach|Chat about the weather|make small talk about the weather|a sunburnt local on a bench, using the friendly you//Agree about the heat/Say what it's like at home/Say what you'll do later//A storm is coming tonight, so tell them.//Very! It's raining in London./You like the sun, but it burns./They're right. Ask if it's windy in the evening./Good. You'll go for a walk later.
Τι=what/*ζέστη=heat/σήμερα!=today | It's so hot today!
Πολλή!=a lot/Στο Λονδίνο=in London/*βρέχει.=it's raining | Very! It's raining in London.
Εδώ=here/έχει=there's/ήλιο=sun/κάθε=every/μέρα.=day | It's sunny here every day.
*Μου αρέσει=I like/ο=the/*ήλιος,=sun/αλλά=but/καίει.=it burns | I like the sun, but it burns.
Θέλεις=you need/*καπέλο=a hat/και=and/νερό.=water | You need a hat and water.
*Έχεις δίκιο.=you're right/Το βράδυ=in the evening/έχει=is there/*αέρα;=wind | You're right. Is it windy in the evening?
Λίγο.=a bit/Δροσίζει.=it cools down | A bit. It cools down.
Ωραία.=good/Θα πάω=I'll go/μια=a/*βόλτα=walk/μετά.=later | Good. I'll go for a walk later.

plans|Lumo|way|Make plans|arrange to meet someone|a new friend with a busy week, using the friendly you//Suggest something to do/Agree where to meet/Change the time//It might rain, so suggest the cinema as a backup.//Nothing yet. Suggest a swim./Perfect. Ask where you'll meet./Ask if they can do a bit later./Agree. See you tomorrow.
Τι=what/θα κάνεις=will you do/αύριο;=tomorrow | What are you doing tomorrow?
Τίποτα=nothing/ακόμα.=yet/Πάμε=shall we go/*για μπάνιο;=for a swim | Nothing yet. Shall we go for a swim?
Το πρωί=in the morning/δουλεύω.=I work/*Το απόγευμα;=the afternoon | I'm working in the morning. The afternoon?
Τέλεια.=perfect/Πού=where/*βρισκόμαστε;=shall we meet | Perfect. Where shall we meet?
Στην=in the/*πλατεία,=square/στις πέντε.=at five | In the square, at five.
Μπορείς=can you/λίγο=a bit/*αργότερα;=later | Can you do a bit later?
*Στις έξι,=at six/τότε.=then | At six, then.
*Έγινε!=great, done/*Τα λέμε=see you/αύριο.=tomorrow | Great! See you tomorrow.

beach|Sunny|beach|Get sunbeds at the beach|sort yourself out at the beach|a barefoot beach attendant who knows everyone//Get sunbeds/Say where you'd like them/Ask about the sea//The wind has picked up and the red flag is out.//Two, and an umbrella. Ask how much they are./Good. At the front, by the sea./OK. Ask if the water's warm./Say thanks. Ask where the showers are.
Καλημέρα!=good morning/Θέλετε=do you want/*ξαπλώστρες;=sunbeds | Good morning! Do you want sunbeds?
Ναι,=yes/δύο=two/και=and/μία=one/*ομπρέλα.=umbrella/Πόσο=how much/κάνουν;=are they | Yes, two and an umbrella. How much are they?
Είκοσι=twenty/ευρώ=euros/όλη=all/τη μέρα.=day | Twenty euros all day.
Ωραία.=good/*Μπροστά,=in front/στη=by the/θάλασσα.=sea | Good. At the front, by the sea.
Η=the/πρώτη=first/*σειρά=row/είναι=is/*γεμάτη.=full | The front row is full.
Εντάξει.=OK/Το=the/νερό=water/είναι=is/*ζεστό;=warm | OK. Is the water warm?
Τέλειο!=perfect/Προσοχή=watch out/στους=for the/*αχινούς.=sea urchins | It's perfect! Watch out for sea urchins.
Ευχαριστώ.=thank you/Πού=where/είναι=are/τα=the/*ντους;=showers | Thank you. Where are the showers?

invite|Hettie|home|Get invited to dinner|say yes to an invitation|a generous neighbour who loves feeding people, using the friendly you//Say yes/Offer to bring something/Say what you don't eat//Your mother-in-law is coming and she only speaks fast Greek.//You'd love to. Ask what to bring./You'll bring a dessert. Ask what time./You don't eat meat, everything else is fine./No. Ask them to send you the address.
Έρχεσαι=will you come/για=for/φαγητό=food/*το Σάββατο;=on Saturday | Will you come for dinner on Saturday?
*Πολύ ευχαρίστως!=I'd love to/Τι=what/*να φέρω;=shall I bring | I'd love to! What shall I bring?
Τίποτα,=nothing/μόνο=only/την όρεξή σου!=your appetite | Nothing, just your appetite!
Θα φέρω=I'll bring/ένα=a/*γλυκό.=dessert/Τι ώρα;=what time | I'll bring a dessert. What time?
Στις εννιά.=at nine/Τρως=do you eat/τα πάντα;=everything | At nine. Do you eat everything?
*Δεν τρώω=I don't eat/*κρέας,=meat/αλλά=but/όλα τα άλλα=everything else/ναι.=yes | I don't eat meat, but everything else is fine.
*Κανένα πρόβλημα.=no problem/Ξέρεις=do you know/πού=where/μένουμε;=we live | No problem. Do you know where we live?
Όχι.=no/Μου στέλνεις=will you send me/τη=the/*διεύθυνση;=address | No. Will you send me the address?

guest|Hettie|home|Be a good guest|be a guest in someone's home|a host who won't let anyone leave hungry, using the friendly you//Give a present/Say something nice/Turn down more food politely//Offer a third helping and act a little hurt if they say no.//Say you're glad to be here. You've brought a present./What a lovely house. Offer to help./A bit. It smells wonderful./You can't eat any more, but it was very tasty.
Καλώς όρισες!=welcome/Πέρασε=come/μέσα.=in | Welcome! Come in.
*Καλώς σε βρήκα!=glad to be here/Αυτό=this/είναι=is/*για σένα.=for you | Glad to be here! This is for you.
Δεν ήταν ανάγκη!=you shouldn't have/Κάθισε.=sit down | You shouldn't have! Sit down.
Τι=what/ωραίο=lovely/*σπίτι!=house/*Να βοηθήσω;=can I help | What a lovely house! Can I help?
Όχι,=no/όχι.=no/*Πεινάς;=are you hungry | No, no. Are you hungry?
Λίγο.=a bit/Μυρίζει=it smells/*υπέροχα!=wonderful | A bit. It smells wonderful!
Φάε=eat/*κι άλλο!=some more | Eat some more!
*Δεν μπορώ=I can't/άλλο,=any more/αλλά=but/ήταν=it was/πολύ=very/νόστιμο.=tasty | I can't eat any more, but it was very tasty.

nameday|Fern|meet|Go to a name day|wish someone a happy name day|a delighted host whose name day it is, using the friendly you//Wish them well/Give them a present/Talk about birthdays//Insist they join in a dance.//Wish them well. You brought a present./Yes, a little wine. Ask how many are coming./In England you only celebrate birthdays./In May. You'll have a party.
Πέρασε!=come in/Σήμερα=today/*γιορτάζω.=it's my name day | Come in! It's my name day today.
*Χρόνια πολλά!=many happy returns/Σου έφερα=I brought you/ένα=a/*δώρο.=present | Many happy returns! I brought you a present.
Ευχαριστώ!=thank you/Θα πιεις=will you drink/κάτι;=something | Thank you! Will you have a drink?
Ναι,=yes/λίγο=a little/κρασί.=wine/Πόσοι=how many/*θα έρθουν;=will come | Yes, a little wine. How many are coming?
Όλη=the whole/η γειτονιά!=neighbourhood | The whole neighbourhood!
Στην Αγγλία=in England/*γιορτάζουμε=we celebrate/μόνο=only/τα=the/*γενέθλια.=birthdays | In England we only celebrate birthdays.
Πότε=when/είναι=are/τα δικά σου;=yours | When's yours?
*Τον Μάιο.=in May/Θα κάνω=I'll have/*πάρτι!=a party | In May. I'll have a party!

late|Ring|own|Say you're running late|ring someone when you're late|a friend waiting at a restaurant, on the phone, using the friendly you//Say sorry and why/Say how long you'll be/Say what you want ordered//The kitchen closes in twenty minutes.//Sorry, you'll be late. You missed the bus./About half an hour. You're taking a taxi./Yes, a beer. Tell them not to wait./You'll be there soon.
Έλα,=hi (on the phone)/πού=where/είσαι;=are you | Hi, where are you?
Συγγνώμη,=sorry/*θα αργήσω.=I'll be late/*Έχασα=I missed/το λεωφορείο.=the bus | Sorry, I'll be late. I missed the bus.
Πόση ώρα=how long/θέλεις;=do you need | How long will you be?
*Μισή ώρα=half an hour/περίπου.=about/Παίρνω=I'm taking/ταξί.=a taxi | About half an hour. I'm getting a taxi.
Να παραγγείλω=shall I order/κάτι=something/*για σένα;=for you | Shall I order you something?
Ναι,=yes/μια=a/μπίρα.=beer/*Μη με περιμένεις.=don't wait for me | Yes, a beer. Don't wait for me.
Εντάξει,=OK/*μην ανησυχείς.=don't worry | OK, don't worry.
*Φτάνω=I'm arriving/*σε λίγο!=soon | I'll be there soon!

lost|Lumo|way|Report a lost bag|report a lost bag|a methodical police officer filling in a form//Say what you lost/Say where and when/Describe it//Someone handed in a bag this morning, but it's green.//You lost your bag./On the train, an hour ago./Your wallet and your phone./Black and small. Ask them to ring if they find it.
Καλημέρα.=good morning/Τι=what/έγινε;=happened | Good morning. What happened?
*Έχασα=I lost/*την τσάντα μου.=my bag | I lost my bag.
Πού=where/την είχατε=did you have it/*τελευταία φορά;=last time | Where did you last have it?
Στο=on the/*τρένο,=train/πριν=before (ago)/μία=one/ώρα.=hour | On the train, an hour ago.
Τι=what/είχε=did it have/μέσα;=inside | What was in it?
*Το πορτοφόλι μου=my wallet/και=and/*το κινητό μου.=my phone | My wallet and my phone.
*Τι χρώμα=what colour/είναι;=is it | What colour is it?
*Μαύρη=black/και=and/μικρή.=small/Θα με πάρετε τηλέφωνο=will you ring me/αν τη βρείτε;=if you find it | Black and small. Will you ring me if you find it?

doctor|Dot|chemist|See a doctor|see a doctor|a calm doctor in a small island clinic//Say what's wrong/Mention an allergy/Ask what to do next//They want to do a quick blood test, just to be safe.//Your stomach has hurt since yesterday./Once. And you feel dizzy./No, but you're allergic to penicillin./Ask if you need to come back.
Περάστε.=come in/Τι=what/έχετε;=do you have | Come in. What's the matter?
Πονάει=hurts/*η κοιλιά μου=my stomach/από=since/χθες.=yesterday | My stomach has been hurting since yesterday.
Κάνατε εμετό;=have you been sick | Have you been sick?
*Μία φορά.=once/Και=and/*ζαλίζομαι.=I feel dizzy | Once. And I feel dizzy.
Παίρνετε=do you take/*φάρμακα;=medicines | Do you take any medicines?
Όχι,=no/αλλά=but/έχω=I have/αλλεργία=an allergy/*στην πενικιλίνη.=to penicillin | No, but I'm allergic to penicillin.
*Να ξεκουραστείτε=you should rest/και=and/να πίνετε=drink/πολύ=a lot of/νερό.=water | Rest, and drink plenty of water.
*Πρέπει=do I have to/*να ξαναέρθω;=come back | Do I have to come back?

breakdown|Zip|road|Get help when you break down|get help when the car breaks down|a calm breakdown operator on the phone//Say what's wrong/Say where you are/Find out how long//Your van is on the other side of the island, so ask if they're somewhere safe.//Your car won't start./On the road to the beach./You don't know. You can hear a noise./Say thanks. You'll wait for them here.
Οδική βοήθεια,=breakdown service/λέγετε.=go ahead | Breakdown service, hello.
Το αυτοκίνητό μου=my car/*δεν παίρνει μπρος.=won't start | My car won't start.
Πού=where/είστε;=are you | Where are you?
Στον=on the/*δρόμο=road/για=to/την=the/*παραλία.=beach | On the road to the beach.
Είναι=is it/*η μπαταρία;=the battery | Is it the battery?
*Δεν ξέρω.=I don't know/Ακούω=I hear/έναν=a/*θόρυβο.=noise | I don't know. I can hear a noise.
Ερχόμαστε=we're coming/σε=in/*μισή ώρα.=half an hour | We'll be there in half an hour.
Ευχαριστώ.=thank you/*Σας περιμένω=I'll wait for you/εδώ.=here | Thank you. I'll wait for you here.`;

// How a word sounds, worked out from the spelling. Greek is regular enough for this to hold.
const STRESS = { ά: 'α', έ: 'ε', ή: 'η', ί: 'ι', ό: 'ο', ύ: 'υ', ώ: 'ω', ΐ: 'ϊ', ΰ: 'ϋ' }, ACUTE = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
function sounds(text) {
  const word = w => {
    if (/^μμμ$/i.test(w)) return 'Mmm'; if (w === 'ίντερνετ') return 'ínternet'; if (/^γυαλι/.test(w)) return 'yaliá';
    let s = w.toLowerCase(), out = '', i = 0; const up = w[0] !== s[0], soft = '[αάοόωώυύηήιίεέ]';
    const vow = { α: 'a', ε: 'e', η: 'i', ι: 'i', ο: 'o', υ: 'i', ω: 'o', ϊ: 'i', ϋ: 'i' }, con = { β: 'v', δ: 'dh', ζ: 'z', θ: 'th', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'x', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', φ: 'f', χ: 'h', ψ: 'ps' };
    const has = re => { const m = s.slice(i).match(new RegExp('^(?:' + re + ')')); return m && m[0]; }; let m;
    while (i < s.length) {
      const a = c => c && STRESS[c] ? 1 : 0, put = (n, r) => { out += r; i += n; };
      if ((m = has('γ(?:ει|ι)(?=[αάοόωώεέ])')) || (m = has('γι(?=ού|ου)'))) put(m.length, 'y');
      else if (has('γ(?=[εέηήιίυύ]|α[ιί]|ο[ιί])')) put(1, 'y');
      else if (has('γγν')) put(3, 'ghn');
      else if (has('γγ|γκ')) put(2, i ? 'ng' : 'g');
      else if (has('γ')) put(1, 'gh');
      else if (has('μπ')) put(2, i ? 'b' : 'b'); else if (has('ντ')) put(2, i ? 'nd' : 'd'); else if (has('τζ')) put(2, 'dz');
      else if ((m = has('ου|ού'))) put(2, a(m[1]) ? 'ú' : 'u');
      else if ((m = has('α[ιί]'))) put(2, a(m[1]) ? 'é' : 'e');
      else if ((m = has('ε[ιί]|ο[ιί]|υ[ιί]'))) put(2, a(m[1]) ? 'í' : 'i');
      else if ((m = has('[αε][υύ]'))) { const v = m[0] === 'α' ? 'a' : 'e', hard = !s[i + 2] || /[θκξπσςτφχψ]/.test(s[i + 2]); put(2, (a(m[1]) ? ACUTE[v] : v) + (hard ? 'f' : 'v')); }
      else if ((m = has('σ(?=[βγδμ])'))) put(1, 'z');
      else if (s[i] === s[i + 1] && con[s[i]]) i++;
      else { const c = s[i], b = STRESS[c] || c, v = vow[b]; put(1, v ? (a(c) ? ACUTE[v] : v) : con[b] || c); }
    }
    if ((out.match(/[aeiouáéíóú]/g) || []).length < 2) out = out.normalize('NFD').replace(/\u0301/g, '');
    return up ? out[0].toUpperCase() + out.slice(1) : out;
  };
  return text.replace(/[\p{Script=Greek}]+/gu, word).replaceAll(';', '?');
}

// Built only when Greek is open.
const MORE = { el: null };
function morePlaces(lang) {
  if (lang !== 'el') return MORE[lang] || []; // the other languages come from places/
  return MORE.el ??= GREEK.trim().split(/\n\s*\n/).map(b => {
    const [head, ...rows] = b.split('\n'), [top, goals, twist, want] = head.split('//'), [id, who, back, title, can, role] = top.split('|'), stars = [];
    const lines = rows.map((row, j) => {
      const [body, en] = row.split(' | '), raw = body.trim().split('/').map(x => x.split('='));
      const c = raw.map(([t, m], k) => { const star = t[0] === '*', w = star ? t.slice(1) : t; const o = { t: w.includes('{n}') ? '{n}' : w.replace(/[.,;!]+$/, ''), en: m }; o.r = sounds(o.t); if (star) stars.push({ j, k, t: o.t[0].toLowerCase() + o.t.slice(1), en: m }); return o; });
      const t = raw.map(([w]) => w.replace('*', '')).join(' '); return { t, r: sounds(t), en: en.trim(), c };
    });
    const teach = stars.sort((a, b) => (b.j % 2) - (a.j % 2) || a.j - b.j || a.k - b.k).map(({ t, en }) => ({ t: /^(Σαββατοκύριακο)/i.test(t) ? t[0].toUpperCase() + t.slice(1) : t, r: sounds(t), en: tidyEn(en), word: 1 }));
    return { id, who, back, title, can, role, goals: goals.split('/'), twist, want: want.split('/'), lines, teach };
  });
}
// Level two in every place: the least you can say and still be understood, one for each of your four lines.
const BRIEF = `
cafe#Έναν=a/καφέ,=coffee/παρακαλώ.=please|A coffee, please.#Εδώ,=here/παρακαλώ.=please|Here, please.#Όχι,=no/ευχαριστώ.=thank you|No, thank you.#Με=with/κάρτα;=card|By card?
meet#Με λένε=my name is/{n}.={n}|My name's {n}.#Από=from/το Λονδίνο.=London|From London.#Ναι,=yes/πολύ!=very much|Yes, very much!#Όχι,=no/λίγες=a few/εβδομάδες.=weeks|No, a few weeks.
way#Πού είναι=where is/ο σταθμός;=the station|Where's the station?#Είναι=is it/μακριά;=far|Is it far?#Ποιο=which/λεωφορείο;=bus|Which bus?#Τέλεια,=great/ευχαριστώ.=thank you|Great, thank you.
market#Πόσο=how much/έχουν;=are they|How much are they?#Μισό=half/κιλό.=kilo|Half a kilo.#Πολύ=very/νόστιμη!=tasty|Very tasty!#Όχι,=no/ευχαριστώ.=thank you|No, thank you.
table#Συγγνώμη,=sorry/δεν είναι=it isn't/δικό μου.=mine|Sorry, this isn't mine.#Το=the/ψάρι.=fish|The fish.#Δεν=not/βιάζομαι.=I'm in a hurry|I'm in no hurry.#Λίγο=a little/νερό,=water/παρακαλώ.=please|Some water, please.
chemist#Πονάει=hurts/ο=the/λαιμός=throat/μου.=my|My throat hurts.#Από=since/χθες.=yesterday|Since yesterday.#Δεν=not/νομίζω.=I think|I don't think so.#Πιο=more/αργά,=slowly/παρακαλώ.=please|More slowly, please.
bakery#Ένα=a/ψωμί,=bread/παρακαλώ.=please|A loaf of bread, please.#Μαύρο,=brown/παρακαλώ.=please|Brown, please.#Κομμένο,=sliced/παρακαλώ.=please|Sliced, please.#Κάτι=something/γλυκό.=sweet|Something sweet.
taverna#Ένα=a/τραπέζι=table/για=for/δύο.=two|A table for two.#Έξω,=outside/παρακαλώ.=please|Outside, please.#Δεν πειράζει.=no problem|No problem.#Τον κατάλογο,=the menu/παρακαλώ.=please|The menu, please.
order#Μία=a/σαλάτα,=salad/παρακαλώ.=please|A salad, please.#Έχετε=do you have/ψάρι;=fish|Do you have fish?#Θα πάρω=I'll have/αυτό.=that|I'll have that.#Λευκό=white/κρασί.=wine|White wine.
menu#Τι είναι=what is/αυτό;=this|What's this?#Έχει=does it have/ξηρούς καρπούς;=nuts|Does it have nuts?#Δεν τρώω=I don't eat/κρέας.=meat|I don't eat meat.#Θα τα δοκιμάσω.=I'll try them|I'll try them.
bar#Δύο=two/μπίρες.=beers|Two beers.#Μικρές.=small|Small ones.#Ναι,=yes/παρακαλώ.=please|Yes, please.#Τώρα.=now|Now.
souvlaki#Δύο=two/πίτες.=pittas|Two pittas.#Χωρίς=without/κρεμμύδι.=onion|No onion.#Ναι,=yes/παρακαλώ.=please|Yes, please.#Στο χέρι.=in the hand|To take away.
bill#Πολύ=very/νόστιμα!=tasty|Very tasty!#Τον λογαριασμό,=the bill/παρακαλώ.=please|The bill, please.#Μαζί.=together|Together.#Δεν πειράζει.=no problem|No problem.
book#Ένα=a/τραπέζι,=table/παρακαλώ.=please|A table, please.#Τέσσερα.=four|Four.#Στις εννιά.=at nine|At nine.#Στο όνομα=in the name/{n}.={n}|In the name of {n}.
bus#Πού είναι=where is/η στάση;=the stop|Where's the stop?#Κάθε πότε;=how often|How often?#Πού=where/αγοράζω=do I buy/εισιτήριο;=ticket|Where do I buy a ticket?#Ποια=which/στάση;=stop|Which stop?
taxi#Στο=to the/λιμάνι,=port/παρακαλώ.=please|To the port, please.#Εντάξει.=OK|OK.#Βιάζομαι.=I'm in a hurry|I'm in a hurry.#Εδώ,=here/παρακαλώ.=please|Here, please.
ferry#Δύο=two/εισιτήρια,=tickets/παρακαλώ.=please|Two tickets, please.#Στις=at/έντεκα.=eleven|At eleven.#Όχι,=no/με τα πόδια.=on foot|No, on foot.#Και=and/η επιστροφή;=the return|And the return?
hire#Ένα=a/μικρό=small/αυτοκίνητο.=car|A small car.#Ορίστε.=here you are|Here you are.#Έχει=it has/μια=a/γρατζουνιά.=scratch|It has a scratch.#Τι=what/βενζίνη;=petrol|What petrol?
petrol#Γεμίστε το,=fill it up/παρακαλώ.=please|Fill it up, please.#Όχι,=no/ευχαριστώ.=thank you|No, thank you.#Έχετε=do you have/τουαλέτα;=toilet|Do you have a toilet?#Πληρώνω=do I pay/μέσα;=inside|Do I pay inside?
checkin#Ένα=a/δωμάτιο,=room/παρακαλώ.=please|A room, please.#Ορίστε.=here you are|Here you are.#Έχει=does it have/ασανσέρ;=lift|Is there a lift?#Τι ώρα=what time/είναι=is/το πρωινό;=breakfast|What time is breakfast?
ask#Δύο=two/πετσέτες,=towels/παρακαλώ.=please|Two towels, please.#Ποιος είναι=what is/ο κωδικός;=the password|What's the password?#Το μαξιλάρι=the pillow/είναι=is/σκληρό.=hard|The pillow is hard.#Πότε=when/κλείνει;=does it close|When does it close?
aircon#Έχω=I have/ένα=a/πρόβλημα.=problem|I have a problem.#Στο=in/διακόσια τρία.=203|In 203.#Ευχαριστώ=thank you/πολύ.=very much|Thank you very much.#Ναι,=yes/αν γίνεται.=if possible|Yes, if possible.
kiosk#Ένα=a/νερό,=water/παρακαλώ.=please|A water, please.#Ναι,=yes/κρύο.=cold|Yes, cold.#Είναι=it is/ακριβός.=expensive|It's expensive.#Τον παίρνω.=I'll take it|I'll take it.
supermarket#Τα αυγά;=the eggs|The eggs?#Έχετε=do you have/γάλα;=milk|Do you have milk?#Κρίμα.=that's a shame|That's a shame.#Διακόσια γραμμάρια.=200 grams|200 grams.
clothes#Ένα=a/πουκάμισο.=shirt|A shirt.#Μεσαίο.=medium|Medium.#Μου είναι=on me it's/στενό.=tight|It's tight on me.#Θα το πάρω.=I'll take it|I'll take it.
family#Έναν=a/αδερφό.=brother|A brother.#Ναι,=yes/δύο.=two|Yes, two.#Πέντε=five/και=and/οκτώ.=eight|Five and eight.#Μένουν=do they live/κοντά;=nearby|Do they live nearby?
work#Σε=in/ένα=a/σχολείο.=school|In a school.#Ναι,=yes/πολύ.=very much|Yes, very much.#Δύσκολο!=hard|That's hard!#Εγώ=I (for me)/το Σαββατοκύριακο.=the weekend|Mine's the weekend.
weather#Πολλή=a lot of/ζέστη!=heat|Very hot!#Μου αρέσει=I like/ο ήλιος.=the sun|I like the sun.#Έχεις δίκιο.=you're right|You're right.#Πάω=I'm going/βόλτα.=walk|I'm going for a walk.
plans#Τίποτα.=nothing|Nothing.#Πού=where/βρισκόμαστε;=shall we meet|Where shall we meet?#Λίγο=a little/αργότερα;=later|A bit later?#Έγινε!=great, done|Great, done!
beach#Δύο,=two/παρακαλώ.=please|Two, please.#Μπροστά,=in front/παρακαλώ.=please|At the front, please.#Εντάξει.=OK|OK.#Πού είναι=where are/τα ντους;=the showers|Where are the showers?
invite#Πολύ ευχαρίστως!=I'd love to|I'd love to!#Τι ώρα;=what time|What time?#Δεν τρώω=I don't eat/κρέας.=meat|I don't eat meat.#Ποια είναι=what is/η διεύθυνση;=the address|What's the address?
guest#Καλώς σε βρήκα!=glad to be here|Glad to be here!#Τι=what/ωραίο=lovely/σπίτι!=house|What a lovely house!#Λίγο.=a little|A little.#Δεν μπορώ=I can't/άλλο.=more|I can't eat any more.
nameday#Χρόνια πολλά!=many happy returns|Many happy returns!#Λίγο=a little/κρασί.=wine|A little wine.#Τι=how/ωραία!=lovely|How lovely!#Τον Μάιο.=in May|In May.
late#Θα αργήσω.=I'll be late|I'll be late.#Μισή ώρα.=half an hour|Half an hour.#Μια=a/μπίρα.=beer|A beer.#Φτάνω!=I'm arriving|I'm nearly there!
lost#Έχασα=I lost/την τσάντα.=the bag|I lost my bag.#Στο=on the/τρένο.=train|On the train.#Το πορτοφόλι μου.=my wallet|My wallet.#Μαύρη.=black|Black.
doctor#Πονάει=hurts/η κοιλιά μου.=my stomach|My stomach hurts.#Μία φορά.=once|Once.#Όχι,=no/τίποτα.=nothing|No, nothing.#Ευχαριστώ,=thank you/γιατρέ.=doctor|Thank you, doctor.
breakdown#Χρειάζομαι=I need/βοήθεια.=help|I need help.#Κοντά=near/στην=to the/παραλία.=beach|Near the beach.#Δεν ξέρω.=I don't know|I don't know.#Περιμένω=I'm waiting/εδώ.=here|I'll wait here.
`;
const brief = BRIEF.trim().split('\n').reduce((o, row) => {
  const [id, ...four] = row.split('#');
  o[id] = four.map((x, j) => { const [body, en] = x.split('|'), raw = body.split('/').map(y => y.split('=')), t = raw.map(([w]) => w).join(' '); return { j, t, r: sounds(t), en, c: raw.map(([w, m]) => { const k = w.replace(/[.,;!]+$/, ''); return { t: k, r: sounds(k), en: m }; }) }; }); return o;
}, {});
// How the places are grouped once there are this many. The first in each group is where that group starts.
const GROUPS = [
  ['Cafés and quick bites', 'Moka', 'cafe', ['cafe', 'bakery', 'souvlaki', 'bar']],
  ['At a restaurant', 'Olive', 'taverna', ['taverna', 'order', 'menu', 'bill', 'table', 'book']],
  ['Getting around', 'Skip', 'harbour', ['way', 'bus', 'taxi', 'ferry', 'hire', 'petrol']],
  ['Shops', 'Penny', 'shop', ['market', 'kiosk', 'supermarket', 'clothes']],
  ['People', 'Hettie', 'home', ['meet', 'family', 'work', 'weather', 'cymraeg']],
  ['Making plans', 'Sunny', 'beach', ['plans', 'beach', 'invite', 'guest', 'nameday', 'late']],
  ['Somewhere to stay', 'Kiki', 'hotel', ['checkin', 'ask', 'aircon']],
  ['When things go wrong', 'Zip', 'road', ['chemist', 'lost', 'doctor', 'breakdown']],
];

LANGS.find(l => l.id === 'el').lines.forEach(l => { l.r = sounds(l.t); });
