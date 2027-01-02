// Every word the children see and hear about each find. Change the wording here and nowhere else.
// size: how big it really is. her: what the mother looks like, if she's different. out: the last thing said after the activity, which always points outdoors.
// When it's about, and in what weather, is in out.js. from: how far into the day it turns up (0 is the start, 1 is dark). shy: comes out when the child stands still.
// waits: its activity needs a real recording of the bird, and there isn't one yet, so it isn't offered. Put the recording in calls in sound.js, then take this out.
// group: where it goes on the hunting list. closer: the thing to do up close. call: which sound it makes.
export const finds = [
  { id: 'robin', size: 'About as long as your hand.', out: 'Try it outside. Stand really still, and see who comes.', group: 'Birds', name: 'Robin', a: 'a robin', shy: true, closer: 'Stand still with it', call: 'robin', facts: [
    ['It eats', 'Worms, insects, seeds and berries.'], ['It lives', 'In gardens, parks and woods. If you ever find its nest, leave it alone.'], ['Did you know?', 'Robins sing all through the winter, when most other birds go quiet.']],
    look: 'Near a hedge, or where someone is digging. Stand very still and wait.' },
  { id: 'blackbird', size: 'A bit shorter than a school ruler.', her: 'Is brown all over, with a brown beak.', group: 'Birds', name: 'Blackbird', a: 'a blackbird', call: 'blackbird', facts: [
    ['It eats', 'Worms, insects and berries.'], ['It lives', 'In bushes and hedges. It looks for food on the grass.'], ['Did you know?', 'Only the father birds are black. The mothers are brown.']],
    look: 'On the grass or under a hedge, early in the morning. Watch for it turning over leaves.' },
  { id: 'greattit', size: 'About as long as your hand.', out: 'In spring, listen for it outside. Tea-cher, tea-cher.', group: 'Birds', name: 'Great tit', a: 'a great tit', waits: true, closer: 'Listen for it', call: 'greattit', facts: [
    ['It eats', 'Caterpillars, seeds and nuts.'], ['It lives', 'In holes in trees, and in nest boxes.'], ['Did you know?', 'In spring it sounds as if it is saying teacher, teacher, teacher.']],
    look: 'In trees and on bird feeders. Look for a yellow tummy with a black stripe.' },
  { id: 'parakeet', size: 'Longer than a school ruler. Half of it is tail.', group: 'Birds', name: 'Parakeet', a: 'a parakeet', call: 'parakeet', facts: [
    ['It eats', 'Fruit, seeds, nuts and flower buds.'], ['It lives', 'In holes in tall trees.'], ['Did you know?', 'London\'s parakeets come from pet birds that got out, or were let go.']],
    look: 'High up in the trees. Listen for screeching, then look for a long green tail.' },
  { id: 'owl', size: 'A bit taller than a school ruler.', out: 'Turn your own head. How far round can you see?', group: 'Birds', closer: 'Watch it look round', name: 'Tawny owl', a: 'a tawny owl', from: .5, call: 'owl', facts: [
    ['It eats', 'Mice, voles and big beetles.'], ['It lives', 'In a hole in an old tree.'], ['Did you know?', 'Twit-twoo is often two owls. One calls, and the other answers.']],
    look: 'Go out with your grown-up when it\'s dark, and listen near big trees.' },
  { id: 'mallard', size: 'About as long as your arm.', her: 'Is brown all over, with a flash of blue on her wing.', group: 'Birds', name: 'Mallard', a: 'a mallard', call: 'mallard', facts: [
    ['It eats', 'Water plants, seeds and tiny pond animals.'], ['It lives', 'On ponds, rivers and canals.'], ['Did you know?', 'The loud quack comes from the mother. She\'s the brown one.']],
    look: 'Hold a grown-up\'s hand near water, and look for one tipping upside down.' },
  { id: 'heron', size: 'Nearly as tall as you.', out: 'Try it outside. Who can keep still the longest?', group: 'Birds', closer: 'Stand like a heron', name: 'Grey heron', a: 'a heron', facts: [
    ['It eats', 'Fish and frogs.'], ['It lives', 'By the water. It builds a big nest at the top of a tree.'], ['Did you know?', 'It stands as still as a statue, and waits for a fish to swim by.']],
    look: 'Hold a grown-up\'s hand near water, and look for something tall and grey that isn\'t moving.' },
  { id: 'frog', size: 'A bit bigger than a hen\'s egg.', out: 'In spring, look for spotty jelly in a pond, with your grown-up.', group: 'Animals', closer: 'Watch it grow', name: 'Common frog', a: 'a frog', shy: true, facts: [
    ['It eats', 'Slugs, worms and insects. It catches them with a sticky tongue.'], ['It lives', 'In damp grass, near a pond.'], ['Did you know?', 'A frog starts as a tadpole. It grows back legs, then front legs, and then the tail shrinks.']],
    look: 'Hold a grown-up\'s hand near water, and look in the damp grass. In spring, leave the eggs in the pond.' },
  { id: 'squirrel', size: 'A bit shorter than a school ruler, and then there\'s the tail.', out: 'Watch a real one in the park. Where does it dig?', group: 'Animals', name: 'Grey squirrel', a: 'a grey squirrel', shy: true, closer: 'Watch where it goes', facts: [
    ['It eats', 'Nuts, seeds, buds and bark.'], ['It lives', 'In a round nest of twigs and leaves, high in a tree. It\'s called a drey.'], ['Did you know?', 'Sometimes a squirrel only pretends to bury its nut, to trick anyone who is watching.']],
    look: 'In a park with big trees. If one is digging, stop and watch.' },
  { id: 'fox', size: 'About as big as a small dog.', out: 'Look for footprints in real mud.', group: 'Animals', name: 'Fox', a: 'a fox', shy: true, from: .3, closer: 'Look at its footprints', facts: [
    ['It eats', 'Nearly anything. Mice, worms, berries and leftovers.'], ['It lives', 'In a den called an earth. In London that can be under a shed.'], ['Did you know?', 'A fox curls its bushy tail round itself to keep warm.']],
    look: 'With your grown-up, when it\'s getting dark. Or look for its footprints in soft mud.' },
  { id: 'hedgehog', size: 'A bit shorter than a school ruler.', out: 'Outside, leave a pile of leaves in a quiet corner.', group: 'Animals', closer: 'Leave it some leaves', name: 'Hedgehog', a: 'a hedgehog', shy: true, from: .45, facts: [
    ['It eats', 'Beetles, worms and caterpillars.'], ['It lives', 'Under hedges and piles of leaves. It sleeps for most of the winter.'], ['Did you know?', 'It has thousands of spines. To keep safe, it rolls into a prickly ball.']],
    look: 'With your grown-up, just as it gets dark. Look, and let it walk by.' },
  { id: 'woodlouse', size: 'About as long as your fingernail.', out: 'Lift a small log with your grown-up. Then put it back, and wash your hands.', group: 'Bugs', name: 'Woodlouse', a: 'a woodlouse', closer: 'Lift the log', facts: [
    ['It eats', 'Old leaves and soft old wood.'], ['It lives', 'Anywhere dark and damp, like under a log.'], ['Did you know?', 'It has 14 legs, and it\'s a cousin of crabs.']],
    look: 'Under a small log or a plant pot. Lift it with a grown-up, put it back gently, and wash your hands.' },
  { id: 'worm', size: 'Some are as long as a pencil.', out: 'Pat the real ground after rain. Then wash your hands.', group: 'Bugs', closer: 'Tap like the rain', name: 'Earthworm', a: 'an earthworm', facts: [
    ['It eats', 'Fallen leaves, and bits in the soil.'], ['It lives', 'In tunnels under the ground. They let air and rain into the soil.'], ['Did you know?', 'A worm has no eyes, but its skin can feel the light.']],
    look: 'On the ground after rain. If you pick one up, be gentle. Then put it back, and wash your hands.' },
  { id: 'snail', size: 'Its shell is about as big as a two pound coin.', group: 'Bugs', name: 'Snail', a: 'a snail', facts: [
    ['It eats', 'Leaves and old plants.'], ['It lives', 'In damp, shady places. In winter it shuts itself in its shell.'], ['Did you know?', 'A snail makes its own slippery path to slide along.']],
    look: 'On walls and under leaves, after it has rained.' },
  { id: 'ladybird', size: 'About as big as your little fingernail.', out: 'Find a real one, and count its spots.', group: 'Bugs', name: 'Seven-spot ladybird', a: 'a ladybird', closer: 'Count its spots', facts: [
    ['It eats', 'Greenfly. Lots and lots of them.'], ['It lives', 'On plants. In winter, ladybirds huddle together and rest.'], ['Did you know?', 'The spots don\'t tell you how old it is. Once it\'s grown up, it always has seven.']],
    look: 'On leaves, on a sunny day. Use your eyes and not your hands near nettles.' },
  { id: 'bumblebee', size: 'About as big as the end of your finger.', out: 'Watch a real bee. How many flowers does it visit?', group: 'Bugs', closer: 'Visit the flowers', name: 'Bumblebee', a: 'a bumblebee', call: 'bumblebee', facts: [
    ['It eats', 'Nectar and pollen from flowers.'], ['It lives', 'In a small nest, sometimes in an old mouse hole.'], ['Did you know?', 'Most bumblebees only live for one summer. The new queens sleep through the winter, tucked into the soil.']],
    look: 'On flowers, when it\'s warm. Stay still and let it get on with its work.' },
  { id: 'plane', size: 'Much taller than a house.', out: 'Feel some real bark next time you\'re out.', group: 'Trees', name: 'London plane tree', a: 'a London plane tree', closer: 'Make a bark rubbing', facts: [
    ['What it is', 'A very tall tree. There are lots along London\'s streets.'], ['Its bark', 'Falls off in patches, and leaves a pattern like a jigsaw.'], ['Did you know?', 'Its seeds hang in little bobbles, even in the winter.']],
    look: 'Along streets and in parks. Look for patchy bark, then look up for bobbles.' },
  { id: 'chestnut', size: 'Much taller than a house.', out: 'Look really closely at a tree next time you\'re out.', group: 'Trees', name: 'Horse chestnut tree', a: 'a horse chestnut tree', closer: 'Look at a branch', facts: [
    ['What it is', 'The tree that conkers come from. A conker is its seed.'], ['Its leaves', 'Are shaped like a big hand, often with seven fingers.'], ['Did you know?', 'When a leaf falls off, it leaves a mark on the twig like a horseshoe. Conkers are for playing with, not for eating.']],
    look: '', lookBy: { winter: 'In winter, look for twigs with big, sticky, brown buds.', spring: 'In April and May, look for flowers that stand up like candles.', summer: 'In summer, look for leaves like big hands.', autumn: 'In autumn, look on the ground for shiny conkers.' } },
  // ---- the street ----
  { id: 'pigeon', size: 'About as long as a school ruler.', out: 'Look at a real pigeon\'s neck when the sun is out.', group: 'Birds', name: 'Pigeon', a: 'a pigeon', closer: 'Look at its neck', call: 'coo', facts: [
    ['It eats', 'Seeds, and crumbs that people drop.'], ['It lives', 'On ledges and under bridges. Long ago, its family lived on cliffs by the sea.'], ['Did you know?', 'A pigeon can find its way home from a very long way off.']],
    look: 'On nearly any street. Watch how its head bobs when it walks.' },
  { id: 'sparrow', size: 'About as long as your hand.', her: 'Is pale brown.', out: 'Stand back from a real hedge, and listen. How many can you hear?', group: 'Birds', name: 'House sparrow', a: 'a house sparrow', closer: 'Listen to the hedge', waits: true, call: 'sparrow', facts: [
    ['It eats', 'Seeds and insects.'], ['It lives', 'Close to people, in hedges and under roofs.'], ['Did you know?', 'Sparrows like a dust bath. They wriggle in dry soil to keep their feathers clean.']],
    look: 'In a thick hedge. Stand back and listen for lots of them chatting.' },
  { id: 'spider', size: 'Its body is about as big as your fingernail.', out: 'Look for a real web, and leave it where it is.', group: 'Bugs', name: 'Garden spider', a: 'a garden spider', closer: 'Help spin the web', facts: [
    ['It eats', 'Flies and other insects that get stuck in its web.'], ['It lives', 'On its web, between plants or railings.'], ['Did you know?', 'It has a white cross on its back, made of little spots.']],
    look: 'On railings and bushes. Look for the web first, and leave it alone.', lookBy: { autumn: 'A misty autumn morning is the best time.' } },
  { id: 'dandelion', size: 'The flower is about as wide as a two pound coin.', out: 'Find a real one, and blow.', group: 'Plants', name: 'Dandelion', a: 'a dandelion', closer: 'Blow the clock', facts: [
    ['What it is', 'A yellow flower that turns into a fluffy ball of seeds.'], ['It grows', 'Nearly anywhere, even in a crack in the pavement.'], ['Did you know?', 'Each bit of fluff is a tiny parachute, carrying one seed.']],
    look: 'In cracks in the pavement, and on the grass. Early in spring, bees need them.' },
  { id: 'moss', size: 'Most of it is shorter than your little finger.', out: 'Find some dry moss outside, and give it a drink.', group: 'Plants', name: 'Moss', a: 'some moss', closer: 'Give it a drink', facts: [
    ['What it is', 'A tiny plant with no flowers and no proper roots.'], ['It grows', 'On damp walls, roofs and trees.'], ['Did you know?', 'Moss can dry right out and go crisp. When it rains, it turns green again.']],
    look: 'On top of an old wall. Get really close. It looks like a tiny forest.' },
  { id: 'rowan', size: 'Each berry is about as big as a pea.', out: 'Look for birds in a real berry tree.', group: 'Berries', name: 'Rowan berries', a: 'a rowan tree with berries', many: 'some rowan berries', closer: 'See who eats them', facts: [
    ['What it is', 'A small tree with big bunches of red berries.'], ['It grows', 'On streets, in parks and high up on mountains.'], ['Did you know?', 'Birds love the berries. They\'d give us a tummy ache, so leave them for the birds.']],
    look: 'On small trees along the street. Look up for bunches of red or orange, and leave them for the birds.' },
  { id: 'puddle', size: 'Any size you like.', out: 'Ask your grown-up to pick a real puddle, and try it. Then wash your hands.', group: 'Mud and rain', name: 'Puddle', a: 'a puddle', closer: 'Drop things in', facts: [
    ['What it is', 'Rain that hasn\'t found anywhere to go yet.'], ['It goes', 'Down into the ground, or up into the air when the sun comes out.'], ['Did you know?', 'Birds drink from puddles, and have a bath in them.']],
    look: 'Anywhere, after it has rained. Ask your grown-up which puddle you can splash in.' },
  // ---- the park ----
  { id: 'butterfly', size: 'With its wings open, it\'s about as wide as your palm.', out: 'On a sunny day, look for one on a real flower.', group: 'Bugs', name: 'Peacock butterfly', a: 'a peacock butterfly', closer: 'Watch it grow up', facts: [
    ['It eats', 'Nectar from flowers. The caterpillars eat nettles.'], ['It lives', 'In gardens, parks and woods. It sleeps in a shed or a hollow tree in winter.'], ['Did you know?', 'The spots on its wings look like big eyes. Birds see them and keep away.']],
    look: 'On flowers, in the sunshine. Keep your shadow off it and it might stay.' },
  // ---- the playground ----
  { id: 'mud', size: 'Any size you like.', out: 'Make one with real mud. Then wash your hands.', group: 'Mud and rain', name: 'Mud', a: 'some lovely mud', many: 'some lovely mud', closer: 'Make a mud pie', facts: [
    ['What it is', 'Soil and water, mixed together.'], ['It\'s made of', 'Tiny bits of rock, and old leaves that worms have munched.'], ['Did you know?', 'Some birds and bees build their homes with mud.']],
    look: 'By a gate, or anywhere after the rain. Stir it with a stick, and wash your hands after.' },
  { id: 'rain', size: 'A raindrop is smaller than a pea.', out: 'Next time it rains, go out and listen.', group: 'Mud and rain', name: 'Rain', a: 'the rain', many: 'some rain', closer: 'Listen to it', facts: [
    ['What it is', 'Water falling out of a cloud.'], ['It helps', 'Plants to drink, and worms to wriggle about on top of the ground.'], ['Did you know?', 'The water has been round and round for millions of years. Dinosaurs got wet in it too.']],
    look: 'Outside, on a wet day. Put your hood up, stand still, and listen.' },
  { id: 'ants', size: 'Smaller than a grain of rice.', out: 'Put down a real crumb, and wait.', group: 'Bugs', name: 'Ants', a: 'an ants\' nest', many: 'some ants', closer: 'Drop a crumb', facts: [
    ['They eat', 'Seeds, sweet things and other insects.'], ['They live', 'Together in a big nest under the ground.'], ['Did you know?', 'Ants leave a trail of smell, so the others can find the food.']],
    look: 'In cracks in the ground. Put down a crumb, and wait to see who comes.' },
  { id: 'daisy', size: 'The flower is about as wide as a penny.', out: 'Look at a real daisy in the day, and again at bedtime.', group: 'Plants', name: 'Daisy', a: 'a daisy', closer: 'Move the sun', facts: [
    ['What it is', 'A small white flower with a yellow middle.'], ['It grows', 'In short grass, where there\'s plenty of sun.'], ['Did you know?', 'A daisy shuts when it gets dark, and opens again in the morning.']],
    look: 'On the grass. Find one in the day, then go back at bedtime. Has it shut?' },
  { id: 'magpie', size: 'Longer than a school ruler. About half of it is tail.', out: 'Watch a real one. What does it pick up?', group: 'Birds', name: 'Magpie', a: 'a magpie', closer: 'What will it choose?', call: 'magpie', facts: [
    ['It eats', 'Beetles, worms, berries and scraps.'], ['It lives', 'In parks, gardens and streets. In spring it builds a big round nest with a roof on top.'], ['Did you know?', 'It looks black and white. In the sun, its tail shines blue and green.']],
    look: 'On the grass or up on a roof. Listen for a rattle, like a box of matches.' },
  { id: 'masonbee', size: 'About as long as your fingernail.', out: 'Look for little holes in a wall, filled with mud.', group: 'Bugs', name: 'Red mason bee', a: 'a mason bee', closer: 'Help it build', facts: [
    ['It eats', 'Nectar and pollen.'], ['It lives', 'On its own, in a hole in a wall or a bug hotel.'], ['Did you know?', 'The mother bee carries mud, and uses it to shut the door on her eggs.']],
    look: 'Around a bug hotel in spring. Look for holes that have been filled with mud.' },
  { id: 'sycamore', size: 'Each wing is about as long as your little finger.', out: 'Find a real one, and throw it up high.', group: 'Trees', name: 'Sycamore seeds', a: 'a sycamore seed', many: 'some sycamore seeds', closer: 'Let one fly', facts: [
    ['What it is', 'A big tree. Its seeds have wings and come in pairs.'], ['The seeds', 'Spin as they fall, like little helicopters.'], ['Did you know?', 'Spinning makes it fall slowly, so the wind can carry it away.']],
    look: 'On the ground under big trees. Throw one up high and watch it come down.' },
  // ---- the canal ----
  { id: 'coot', size: 'A bit longer than a school ruler.', group: 'Birds', name: 'Coot', a: 'a coot', call: 'coot', facts: [
    ['It eats', 'Water plants, snails and insects.'], ['It lives', 'On canals, rivers and lakes. It builds its nest on the water, tied to the plants.'], ['Did you know?', 'It has big feet with flaps on the toes, to help it swim.']],
    look: 'Hold a grown-up\'s hand near water, and look for a black bird with a white beak.' },
  { id: 'kingfisher', size: 'Only a bit bigger than a sparrow.', out: 'Go and watch the water with your grown-up. Look for a flash of blue.', group: 'Birds', name: 'Kingfisher', a: 'a kingfisher', shy: true, closer: 'Use the binoculars', call: 'kingfisher', facts: [
    ['It eats', 'Little fish. It dives in head first to catch them.'], ['It lives', 'By rivers and canals. In spring it digs a tunnel in the bank for its eggs.'], ['Did you know?', 'It eats a fish head first, so the scales don\'t scratch.']],
    look: 'Hold a grown-up\'s hand, stay well back from the water, and look for a flash of blue.' },
  { id: 'dragonfly', size: 'Some are longer than your finger.', out: 'Look for a real one in summer, by the water with your grown-up.', group: 'Bugs', name: 'Dragonfly', a: 'a dragonfly', closer: 'Look really closely', facts: [
    ['It eats', 'Flies and midges. It catches them in the air.'], ['It lives', 'Near water. The young ones live under the water for years.'], ['Did you know?', 'It can fly forwards, backwards, and stop still in the air.']],
    look: 'Hold a grown-up\'s hand near water, and listen for its wings on a warm day.' },
  { id: 'pondskater', size: 'Its body is about as long as your fingernail.', out: 'Only dip a real net with a grown-up. Then wash your hands.', group: 'Bugs', name: 'Pond skater', a: 'a pond skater', closer: 'Dip the net', facts: [
    ['It eats', 'Small insects that fall in the water.'], ['It lives', 'On top of ponds and slow water.'], ['Did you know?', 'It walks on water. Its feet make little dents, and they don\'t go through.']],
    look: 'Hold a grown-up\'s hand near water, and look for little dents on top of a pond.' },
  { id: 'bramble', size: 'One berry is about as big as the end of your thumb.', out: 'Look for flowers and berries on the same bush.', group: 'Berries', name: 'Blackberries', a: 'a bramble bush', many: 'some blackberries', closer: 'Watch them ripen', facts: [
    ['What it is', 'A prickly bush that grows blackberries.'], ['It feeds', 'Birds, mice, butterflies, and us too, if a grown-up says yes.'], ['Did you know?', 'One blackberry is lots of tiny juicy balls stuck together. Each has a seed inside.']],
    look: 'Along paths, at the end of summer. Mind the prickles, and ask a grown-up before you pick.' },
  { id: 'willow', size: 'Taller than a house.', group: 'Trees', name: 'Weeping willow', a: 'a weeping willow', facts: [
    ['What it is', 'A big tree with long branches that hang right down.'], ['It grows', 'Near water. It\'s a very thirsty tree.'], ['Did you know?', 'The thin twigs are bendy enough to weave into a basket.']],
    look: 'Hold a grown-up\'s hand near water, and look at it from the path.' },
  { id: 'bat', size: 'Its body is about as long as your thumb.', out: 'Look up after sunset, with your grown-up.', group: 'Animals', name: 'Pipistrelle bat', a: 'a bat', from: .55, closer: 'Listen like a bat', facts: [
    ['It eats', 'Thousands of tiny flies in one night.'], ['It lives', 'In buildings and old trees. It sleeps upside down.'], ['Did you know?', 'It\'s so small it can fit in a matchbox.']],
    look: 'With your grown-up, just after sunset. Look up between the trees, and never touch a bat.' },
  // ---- the woods ----
  { id: 'oak', size: 'Much taller than a house.', out: 'In autumn, find a real acorn and plant it.', group: 'Trees', name: 'Oak tree', a: 'an oak tree', closer: 'Plant an acorn', facts: [
    ['What it is', 'A strong, slow tree that grows from an acorn.'], ['It helps', 'More than 2,000 kinds of living thing, from beetles to jays.'], ['Did you know?', 'Some oak trees have been growing for over 500 years.']],
    look: '', lookBy: { winter: 'Look for a big tree with wiggly branches. Some old brown leaves might still be there.', spring: 'In April and May, look for new leaves with wavy edges, like clouds.', summer: 'Look for leaves with wavy edges, like clouds.', autumn: 'Look on the ground for acorns with little hats on. They\'re not for eating.' } },
  { id: 'holly', size: 'A leaf is about as long as your finger.', out: 'Look for smooth leaves, high up on a real one.', group: 'Berries', name: 'Holly', a: 'a holly tree', many: 'some holly', closer: 'Look up the tree', facts: [
    ['What it is', 'A tree that stays green all winter.'], ['It feeds', 'Hungry birds. They eat the red berries when it\'s cold. The berries are poisonous for us.'], ['Did you know?', 'Only the girl trees have berries.']],
    look: 'In woods, parks and hedges. Look for shiny, spiky leaves, and leave the berries. They\'re poisonous for us.' },
  { id: 'flyagaric', size: 'The top can be as wide as a saucer.', out: 'Look for mushrooms in autumn. Look, and don\'t touch.', group: 'Mushrooms', name: 'Fly agaric', a: 'a fly agaric', closer: 'Watch it grow', facts: [
    ['What it is', 'A red mushroom with white spots. It\'s poisonous.'], ['It grows', 'Near birch trees, most of the time. It shares food with their roots.'], ['Did you know?', 'The white spots can wash off in the rain.']],
    look: 'Near birch trees in autumn. Some mushrooms can make you very ill. Look, and don\'t touch.' },
  { id: 'puffball', size: 'About as big as a golf ball.', out: 'Look for a real one in the woods. Look, and don\'t touch.', group: 'Mushrooms', name: 'Puffball', a: 'a puffball', closer: 'Make it rain', facts: [
    ['What it is', 'A round mushroom with a little hole in the top.'], ['It grows', 'In woods, in among the old leaves.'], ['Did you know?', 'When a raindrop hits it, out comes a puff of brown dust. That\'s how it spreads.']],
    look: 'On the ground in the woods. Some mushrooms can make you very ill. Look, and don\'t touch.' },
  { id: 'turkeytail', size: 'Each fan is about as wide as your palm.', out: 'Look for stripes on a real log. Look, and don\'t touch.', group: 'Mushrooms', name: 'Turkeytail', a: 'some turkeytail', closer: 'Look at its stripes', facts: [
    ['What it is', 'A tough, stripy mushroom shaped like a fan.'], ['It grows', 'On logs and old stumps, all year round.'], ['Did you know?', 'It slowly turns old wood back into soil.']],
    look: 'On old logs. Some mushrooms can make you very ill. Look, and don\'t touch.' },
  { id: 'woodpecker', size: 'A bit smaller than a blackbird.', her: 'Has no red on the back of her head.', out: 'In early spring, listen for real drumming.', group: 'Birds', name: 'Great spotted woodpecker', a: 'a woodpecker', closer: 'Drum with it', call: 'woodpecker', facts: [
    ['It eats', 'Insects under the bark, and nuts and seeds.'], ['It lives', 'In a hole that it digs in a tree with its beak.'], ['Did you know?', 'It drums on a tree to say, this is my wood.']],
    look: 'In woods and big parks. You\'ll hear the drumming most in early spring.' },
  { id: 'stagbeetle', size: 'The biggest are longer than your finger.', her: 'Is smaller, with little jaws.', out: 'If you see a real one, look, and let it walk off.', group: 'Bugs', name: 'Stag beetle', a: 'a stag beetle', from: .45, closer: 'Help it up', facts: [
    ['It eats', 'Hardly anything, once it\'s grown up. The young ones eat soft old wood.'], ['It lives', 'Under the ground for years, near old logs. So leave some old logs lying about.'], ['Did you know?', 'It\'s one of our biggest beetles. Only the males have big jaws.']],
    look: 'In gardens, parks and on pavements, with your grown-up, on a warm summer evening.' },
  { id: 'bluebell', size: 'About as tall as a school ruler.', out: 'In a real bluebell wood, stay on the path and don\'t pick them.', group: 'Plants', name: 'Bluebells', a: 'a bluebell wood', many: 'some bluebells', closer: 'Tiptoe through', facts: [
    ['What it is', 'A blue spring flower that grows from a bulb.'], ['It grows', 'In old woods, before the trees have all their leaves.'], ['Did you know?', 'If you squash the leaves, it can take years to grow back. So stay on the path.']],
    look: 'In the woods, in April and May. Look and smell, but don\'t pick. They\'re poisonous.' },
];
export const byId = Object.fromEntries(finds.map(f => [f.id, f]));
export const GROUPS = ['Birds', 'Animals', 'Bugs', 'Trees', 'Plants', 'Mushrooms', 'Berries', 'Mud and rain'];
// What was it like? Four words for each find. All four are true of the real thing, so there's no wrong answer, and they're all kind ones.
export const fits = {
  robin: 'Small Round Feathery Quick',
  blackbird: 'Feathery Quick Busy Noisy',
  greattit: 'Small Colourful Quick Noisy',
  parakeet: 'Colourful Long Quick Noisy',
  owl: 'Feathery Round Still Quiet',
  mallard: 'Feathery Shiny Splashy Noisy',
  heron: 'Tall Feathery Still Quiet',
  frog: 'Small Wet Shiny Jumpy',
  squirrel: 'Furry Fluffy Quick Busy',
  fox: 'Furry Fluffy Quick Quiet',
  hedgehog: 'Prickly Round Small Busy',
  woodlouse: 'Small Bumpy Busy Quiet',
  worm: 'Long Wriggly Wet Shiny',
  snail: 'Slow Curly Shiny Quiet',
  ladybird: 'Small Round Spotty Shiny',
  bumblebee: 'Fluffy Stripy Busy Noisy',
  plane: 'Tall Big Patchy Bumpy',
  chestnut: 'Tall Big Round Bumpy',
  pigeon: 'Feathery Round Shiny Noisy',
  sparrow: 'Small Feathery Busy Noisy',
  spider: 'Small Spotty Stripy Still',
  dandelion: 'Small Round Fluffy Soft',
  moss: 'Soft Small Fluffy Bumpy',
  rowan: 'Small Round Shiny Bright',
  puddle: 'Wet Shiny Splashy Muddy',
  butterfly: 'Colourful Bright Spotty Quiet',
  mud: 'Squelchy Wet Soft Bumpy',
  rain: 'Wet Splashy Quick Noisy',
  ants: 'Small Shiny Quick Busy',
  daisy: 'Small Round Bright Soft',
  magpie: 'Feathery Shiny Long Noisy',
  masonbee: 'Small Fluffy Quick Busy',
  sycamore: 'Small Spinny Bumpy Quiet',
  coot: 'Round Feathery Splashy Noisy',
  kingfisher: 'Small Colourful Shiny Quick',
  dragonfly: 'Long Colourful Shiny Quick',
  pondskater: 'Small Long Quick Quiet',
  bramble: 'Small Bumpy Shiny Prickly',
  willow: 'Tall Long Droopy Swishy',
  bat: 'Small Furry Quick Quiet',
  oak: 'Tall Big Round Bumpy',
  holly: 'Prickly Shiny Smooth Leafy',
  flyagaric: 'Bright Spotty Round Bumpy',
  puffball: 'Small Round Bumpy Still',
  turkeytail: 'Stripy Colourful Bumpy Still',
  woodpecker: 'Feathery Colourful Busy Noisy',
  stagbeetle: 'Big Shiny Smooth Slow',
  bluebell: 'Small Bright Curly Droopy',
};
export const wordsFor = id => fits[id].split(' ');
export const windows = ['Now look out of a real window. What is the sky doing?', 'Now look out of a real window. Can you see a tree?',
  'Now look out of a real window. Is the wind blowing?', 'Now look out of a real window. Can you spot a bird?'];
export const seasonNow = (d = new Date()) => ['winter', 'spring', 'summer', 'autumn'][Math.floor((d.getMonth() + 1) % 12 / 3)];
