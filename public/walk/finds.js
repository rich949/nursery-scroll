// Every word the children see and hear about each find. Change the wording here and nowhere else.
// seasons: when it's about. from: how far into the day it turns up (0 is the start, 1 is dark). shy: comes out when the child stands still.
// group: where it goes on the hunting list. closer: the thing to do up close. call: which sound it makes.
const ALL = 'winter spring summer autumn';
export const finds = [
  { id: 'robin', group: 'Birds', name: 'Robin', a: 'a robin', seasons: ALL, shy: true, closer: 'Stand still with it', call: 'robin', facts: [
    ['It eats', 'Worms, insects, seeds and berries.'], ['It lives', 'In gardens, parks and woods. It builds its nest low down, often in ivy.'], ['Did you know?', 'Robins sing all through the winter, when most other birds go quiet.']],
    look: 'Near a hedge, or where someone is digging. Stand very still and wait.' },
  { id: 'blackbird', group: 'Birds', closer: 'Help it pull', name: 'Blackbird', a: 'a blackbird', seasons: ALL, call: 'blackbird', facts: [
    ['It eats', 'Worms, insects and berries.'], ['It lives', 'In bushes and hedges. It looks for food on the grass.'], ['Did you know?', 'Only the father birds are black. The mothers are brown.']],
    look: 'On the grass, early in the morning. Watch for it tugging at a worm.' },
  { id: 'greattit', group: 'Birds', name: 'Great tit', a: 'a great tit', seasons: ALL, closer: 'Listen for it', call: 'greattit', facts: [
    ['It eats', 'Caterpillars, seeds and nuts.'], ['It lives', 'In holes in trees, and in nest boxes.'], ['Did you know?', 'In spring it sounds as if it is saying teacher, teacher, teacher.']],
    look: 'In trees and on bird feeders. Look for a yellow tummy with a black stripe.' },
  { id: 'parakeet', group: 'Birds', name: 'Parakeet', a: 'a parakeet', seasons: ALL, closer: 'Use the binoculars', call: 'parakeet', facts: [
    ['It eats', 'Fruit, seeds, nuts and flower buds.'], ['It lives', 'In holes in tall trees.'], ['Did you know?', 'London\'s parakeets come from pet birds that got out, or were let go.']],
    look: 'High up in the trees. Listen for screeching, then look for a long green tail.' },
  { id: 'owl', group: 'Birds', closer: 'Watch it look round', name: 'Tawny owl', a: 'a tawny owl', seasons: ALL, from: .5, call: 'owl', facts: [
    ['It eats', 'Mice, voles and big beetles.'], ['It lives', 'In a hole in an old tree.'], ['Did you know?', 'Twit-twoo is often two owls. One calls, and the other answers.']],
    look: 'You will probably hear one before you see one. Listen near big trees when it\'s dark.' },
  { id: 'mallard', group: 'Birds', closer: 'Drip some water on it', name: 'Mallard', a: 'a mallard', seasons: ALL, call: 'mallard', facts: [
    ['It eats', 'Water plants, seeds and tiny pond animals.'], ['It lives', 'On ponds, rivers and canals.'], ['Did you know?', 'The loud quack comes from the mother ducks. The green-headed fathers are much quieter.']],
    look: 'On nearly any pond or canal. Can you see one tip upside down?' },
  { id: 'heron', group: 'Birds', closer: 'Stand like a heron', name: 'Grey heron', a: 'a heron', seasons: ALL, facts: [
    ['It eats', 'Fish and frogs.'], ['It lives', 'By the water. It builds a big nest at the top of a tree.'], ['Did you know?', 'It stands as still as a statue, and waits for a fish to swim by.']],
    look: 'At the edge of a pond or canal. Look for something tall and grey that isn\'t moving.' },
  { id: 'frog', group: 'Animals', closer: 'Watch it grow', name: 'Common frog', a: 'a frog', seasons: 'spring summer', shy: true, facts: [
    ['It eats', 'Slugs, worms and insects. It catches them with a sticky tongue.'], ['It lives', 'In damp grass, near a pond.'], ['Did you know?', 'A frog starts as a tadpole. First it has a tail, then it grows legs.']],
    look: 'Near a pond in spring. You might see its eggs, like spotty jelly.' },
  { id: 'squirrel', group: 'Animals', name: 'Grey squirrel', a: 'a grey squirrel', seasons: ALL, shy: true, closer: 'Watch where it goes', facts: [
    ['It eats', 'Nuts, seeds, buds and bark.'], ['It lives', 'In a round nest of twigs and leaves, high in a tree. It\'s called a drey.'], ['Did you know?', 'Sometimes a squirrel only pretends to bury its nut, to trick anyone who is watching.']],
    look: 'In a park with big trees. If one is digging, stop and watch.' },
  { id: 'fox', group: 'Animals', name: 'Fox', a: 'a fox', seasons: ALL, shy: true, from: .3, closer: 'Look at its footprints', facts: [
    ['It eats', 'Nearly anything. Mice, worms, berries and leftovers.'], ['It lives', 'In a den called an earth. In London that can be under a shed.'], ['Did you know?', 'A fox curls its bushy tail round itself to keep warm.']],
    look: 'When it\'s getting dark. Or look for its footprints in soft mud.' },
  { id: 'hedgehog', group: 'Animals', closer: 'Help make its nest', name: 'Hedgehog', a: 'a hedgehog', seasons: 'spring summer autumn', shy: true, from: .45, facts: [
    ['It eats', 'Beetles, worms and caterpillars.'], ['It lives', 'Under hedges and piles of leaves. It sleeps all through the winter.'], ['Did you know?', 'It has thousands of spines. If it\'s scared, it rolls into a prickly ball.']],
    look: 'In gardens, just as it gets dark. A small gap under a fence lets them in.' },
  { id: 'woodlouse', group: 'Bugs', name: 'Woodlouse', a: 'a woodlouse', seasons: ALL, closer: 'Lift the log', facts: [
    ['It eats', 'Old leaves and rotten wood.'], ['It lives', 'Anywhere dark and damp, like under a log.'], ['Did you know?', 'It has 14 legs, and it\'s a cousin of crabs.']],
    look: 'Under a log, a stone or a plant pot. Lift it gently, then put it back.' },
  { id: 'worm', group: 'Bugs', closer: 'Tap like the rain', name: 'Earthworm', a: 'an earthworm', seasons: ALL, facts: [
    ['It eats', 'Dead leaves, and bits in the soil.'], ['It lives', 'In tunnels under the ground. They let air and rain into the soil.'], ['Did you know?', 'A worm has no eyes, but its skin can feel the light.']],
    look: 'On the ground after rain. If you pick one up, have damp hands and be gentle.' },
  { id: 'snail', group: 'Bugs', name: 'Snail', a: 'a snail', seasons: 'spring summer autumn', closer: 'Follow its trail', facts: [
    ['It eats', 'Leaves, and old rotting plants.'], ['It lives', 'In damp, shady places. In winter it shuts itself in its shell.'], ['Did you know?', 'A snail makes its own slimy path to slide along.']],
    look: 'On walls and under leaves, after it has rained.' },
  { id: 'ladybird', group: 'Bugs', name: 'Seven-spot ladybird', a: 'a ladybird', seasons: 'spring summer autumn', closer: 'Count its spots', facts: [
    ['It eats', 'Greenfly. Lots and lots of them.'], ['It lives', 'On plants. In winter, ladybirds huddle together and rest.'], ['Did you know?', 'The spots don\'t tell you how old it is. It has the same seven all its life.']],
    look: 'On leaves, on a sunny day. Use your eyes and not your hands near nettles.' },
  { id: 'bumblebee', group: 'Bugs', closer: 'Visit the flowers', name: 'Bumblebee', a: 'a bumblebee', seasons: 'spring summer', call: 'bumblebee', facts: [
    ['It eats', 'Nectar and pollen from flowers.'], ['It lives', 'In a small nest, sometimes in an old mouse hole.'], ['Did you know?', 'Most bumblebees only live for one summer. The new queens sleep through the winter, tucked into the soil.']],
    look: 'On flowers, when it\'s warm. Stay still and let it get on with its work.' },
  { id: 'plane', group: 'Trees', name: 'London plane tree', a: 'a London plane tree', seasons: ALL, closer: 'Make a bark rubbing', facts: [
    ['What it is', 'A very tall tree. There are lots along London\'s streets.'], ['Its bark', 'Falls off in patches, and leaves a pattern like a jigsaw.'], ['Did you know?', 'Its seeds hang in little bobbles, even in the winter.']],
    look: 'Along streets and in parks. Look for patchy bark, then look up for bobbles.' },
  { id: 'chestnut', group: 'Trees', name: 'Horse chestnut tree', a: 'a horse chestnut tree', seasons: ALL, closer: 'Look at a branch', facts: [
    ['What it is', 'The tree that conkers come from. A conker is its seed.'], ['Its leaves', 'Are shaped like a big hand, often with seven fingers.'], ['Did you know?', 'When a leaf falls off, it leaves a mark on the twig like a horseshoe. Conkers are for playing with, not for eating.']],
    look: '', lookBy: { winter: 'In winter, look for twigs with big, sticky, brown buds.', spring: 'In spring, look for flowers that stand up like candles.', summer: 'In summer, look for leaves like big hands.', autumn: 'In autumn, look on the ground for shiny conkers.' } },
  // ---- the street ----
  { id: 'pigeon', group: 'Birds', name: 'Pigeon', a: 'a pigeon', seasons: ALL, closer: 'Look at its neck', call: 'coo', facts: [
    ['It eats', 'Seeds, and crumbs that people drop.'], ['It lives', 'On ledges and under bridges. Long ago, its family lived on cliffs by the sea.'], ['Did you know?', 'A pigeon can find its way home from a very long way off.']],
    look: 'On nearly any street. Watch how its head bobs when it walks.' },
  { id: 'sparrow', group: 'Birds', name: 'House sparrow', a: 'a house sparrow', seasons: ALL, closer: 'Peek in the hedge', call: 'sparrow', facts: [
    ['It eats', 'Seeds and insects.'], ['It lives', 'Close to people, in hedges and under roofs.'], ['Did you know?', 'Sparrows like a dust bath. They wriggle in dry soil to keep their feathers clean.']],
    look: 'In a thick hedge. You\'ll hear lots of them chatting before you see one.' },
  { id: 'spider', group: 'Bugs', name: 'Garden spider', a: 'a garden spider', seasons: 'summer autumn', closer: 'Help spin the web', facts: [
    ['It eats', 'Flies and other insects that get stuck in its web.'], ['It lives', 'On its web, between plants or railings.'], ['Did you know?', 'It has a white cross on its back, made of little spots.']],
    look: 'On railings and bushes, on a misty autumn morning. Look, and leave the web alone.' },
  { id: 'dandelion', group: 'Plants', name: 'Dandelion', a: 'a dandelion', seasons: 'spring summer autumn', closer: 'Blow the clock', facts: [
    ['What it is', 'A yellow flower that turns into a fluffy ball of seeds.'], ['It grows', 'Nearly anywhere, even in a crack in the pavement.'], ['Did you know?', 'Each bit of fluff is a tiny parachute, carrying one seed.']],
    look: 'In cracks in the pavement, and on the grass. Early in spring, bees need them.' },
  { id: 'moss', group: 'Plants', name: 'Moss', a: 'some moss', seasons: ALL, closer: 'Give it a drink', facts: [
    ['What it is', 'A tiny plant with no flowers and no proper roots.'], ['It grows', 'On damp walls, roofs and trees.'], ['Did you know?', 'Moss can dry right out and look dead. When it rains, it turns green again.']],
    look: 'On top of an old wall. Get really close. It looks like a tiny forest.' },
  { id: 'rowan', group: 'Berries', name: 'Rowan berries', a: 'a rowan tree with berries', many: 'some rowan berries', seasons: 'summer autumn', closer: 'See who eats them', facts: [
    ['What it is', 'A small tree with big bunches of red berries.'], ['It grows', 'On streets, in parks and high up on mountains.'], ['Did you know?', 'Birds love the berries. They\'re for birds, and not for us.']],
    look: 'On small trees along the street. Look up for bunches of red or orange.' },
  { id: 'puddle', group: 'Mud and rain', name: 'Puddle', a: 'a puddle', seasons: ALL, closer: 'Drop things in', facts: [
    ['What it is', 'Rain that hasn\'t found anywhere to go yet.'], ['It goes', 'Down into the ground, or up into the air when the sun comes out.'], ['Did you know?', 'Birds drink from puddles, and have a bath in them.']],
    look: 'Anywhere, after it has rained. Put your wellies on and jump in the middle.' },
  // ---- the park ----
  { id: 'butterfly', group: 'Bugs', name: 'Peacock butterfly', a: 'a peacock butterfly', seasons: 'spring summer', closer: 'Watch it grow up', facts: [
    ['It eats', 'Nectar from flowers. The caterpillars eat nettles.'], ['It lives', 'In gardens, parks and woods. It sleeps in a shed or a hollow tree in winter.'], ['Did you know?', 'The spots on its wings look like big eyes. They scare birds away.']],
    look: 'On flowers, in the sunshine. Keep your shadow off it and it might stay.' },
  // ---- the playground ----
  { id: 'mud', group: 'Mud and rain', name: 'Mud', a: 'some lovely mud', many: 'some lovely mud', seasons: ALL, closer: 'Make a mud pie', facts: [
    ['What it is', 'Soil and water, mixed together.'], ['It\'s made of', 'Tiny bits of rock, and old leaves that worms have munched.'], ['Did you know?', 'Some birds and bees build their homes with mud.']],
    look: 'Under a swing, by a gate, or anywhere after the rain. Find a stick and give it a stir.' },
  { id: 'rain', group: 'Mud and rain', name: 'Rain', a: 'the rain', many: 'some rain', seasons: ALL, closer: 'Listen to it', facts: [
    ['What it is', 'Water falling out of a cloud.'], ['It helps', 'Plants to drink, and worms to wriggle about on top of the ground.'], ['Did you know?', 'The water has been round and round for millions of years. Dinosaurs got wet in it too.']],
    look: 'Outside, on a wet day. Put your hood up, stand still, and listen.' },
  { id: 'ants', group: 'Bugs', name: 'Ants', a: 'an ants\' nest', many: 'some ants', seasons: 'spring summer autumn', closer: 'Drop a crumb', facts: [
    ['They eat', 'Seeds, sweet things and other insects.'], ['They live', 'Together in a big nest under the ground.'], ['Did you know?', 'Ants leave a smelly trail, so the others can find the food.']],
    look: 'In cracks in the ground. Put down a crumb, and wait to see who comes.' },
  { id: 'daisy', group: 'Plants', name: 'Daisy', a: 'a daisy', seasons: 'spring summer autumn', closer: 'Move the sun', facts: [
    ['What it is', 'A small white flower with a yellow middle.'], ['It grows', 'In short grass, where there\'s plenty of sun.'], ['Did you know?', 'A daisy shuts when it gets dark, and opens again in the morning.']],
    look: 'On the grass. Find one in the day, then go back at bedtime. Has it shut?' },
  { id: 'magpie', group: 'Birds', name: 'Magpie', a: 'a magpie', seasons: ALL, closer: 'What will it choose?', call: 'magpie', facts: [
    ['It eats', 'Beetles, worms, berries and scraps.'], ['It lives', 'In a big round nest of sticks, with a roof on top.'], ['Did you know?', 'It looks black and white. In the sun, its tail shines blue and green.']],
    look: 'On the grass or up on a roof. Listen for a rattle, like a box of matches.' },
  { id: 'masonbee', group: 'Bugs', name: 'Red mason bee', a: 'a mason bee', seasons: 'spring', closer: 'Help it build', facts: [
    ['It eats', 'Nectar and pollen.'], ['It lives', 'On its own, in a hole in a wall or a bug hotel.'], ['Did you know?', 'The mother bee carries mud, and uses it to shut the door on her eggs.']],
    look: 'Around a bug hotel in spring. Look for holes that have been filled with mud.' },
  { id: 'sycamore', group: 'Trees', name: 'Sycamore seeds', a: 'a sycamore tree', many: 'some sycamore seeds', seasons: 'autumn winter', closer: 'Let one fly', facts: [
    ['What it is', 'A big tree. Its seeds have wings and come in pairs.'], ['The seeds', 'Spin as they fall, like little helicopters.'], ['Did you know?', 'Spinning makes them fall slowly, so the wind can carry them away.']],
    look: 'On the ground under big trees. Throw one up high and watch it come down.' },
  // ---- the canal ----
  { id: 'coot', group: 'Birds', name: 'Coot', a: 'a coot', seasons: ALL, closer: 'Help build its nest', call: 'coot', facts: [
    ['It eats', 'Water plants, snails and insects.'], ['It lives', 'On canals, rivers and lakes. Its nest floats on the water.'], ['Did you know?', 'It has big, strange feet with flaps on the toes, to help it swim.']],
    look: 'On the canal. Look for a black bird with a white beak.' },
  { id: 'kingfisher', group: 'Birds', name: 'Kingfisher', a: 'a kingfisher', seasons: ALL, shy: true, closer: 'Use the binoculars', call: 'kingfisher', facts: [
    ['It eats', 'Little fish. It dives in head first to catch them.'], ['It lives', 'In a tunnel in the river bank.'], ['Did you know?', 'It eats a fish head first, so the scales don\'t scratch.']],
    look: 'By a quiet canal or river. You might only see a flash of blue, so keep watching.' },
  { id: 'dragonfly', group: 'Bugs', name: 'Dragonfly', a: 'a dragonfly', seasons: 'summer autumn', closer: 'Look really closely', facts: [
    ['It eats', 'Flies and midges. It catches them in the air.'], ['It lives', 'Near water. The young ones live under the water for years.'], ['Did you know?', 'It can fly forwards, backwards, and stop still in the air.']],
    look: 'Over a pond or a canal, on a warm day. Listen for its wings.' },
  { id: 'pondskater', group: 'Bugs', name: 'Pond skater', a: 'a pond skater', seasons: 'spring summer autumn', closer: 'Dip the net', facts: [
    ['It eats', 'Small insects that fall in the water.'], ['It lives', 'On top of ponds and slow water.'], ['Did you know?', 'It walks on water. Its feet make little dents, and they don\'t go through.']],
    look: 'On still water. Go with a grown-up, and lie on your tummy to look.' },
  { id: 'bramble', group: 'Berries', name: 'Blackberries', a: 'a bramble bush', many: 'some blackberries', seasons: 'summer autumn', closer: 'Watch them ripen', facts: [
    ['What it is', 'A prickly bush that grows blackberries.'], ['It feeds', 'Birds, mice, butterflies, and us too, if a grown-up says yes.'], ['Did you know?', 'One blackberry is lots of tiny juicy balls stuck together. Each has a seed inside.']],
    look: 'Along paths, at the end of summer. Mind the prickles, and ask a grown-up before you pick.' },
  { id: 'willow', group: 'Trees', name: 'Weeping willow', a: 'a weeping willow', seasons: ALL, closer: 'Look behind the curtain', facts: [
    ['What it is', 'A big tree with long branches that hang right down.'], ['It grows', 'Near water. It\'s a very thirsty tree.'], ['Did you know?', 'The thin twigs are bendy enough to weave into a basket.']],
    look: 'Beside water. Can you stand inside it, like a tent?' },
  { id: 'bat', group: 'Animals', name: 'Pipistrelle bat', a: 'a bat', seasons: 'spring summer autumn', from: .55, closer: 'Listen like a bat', facts: [
    ['It eats', 'Hundreds of tiny flies in one night.'], ['It lives', 'In buildings and old trees. It sleeps upside down.'], ['Did you know?', 'It\'s so small it can fit in a matchbox.']],
    look: 'Just after sunset, when it\'s warm. Look up between the trees.' },
  // ---- the woods ----
  { id: 'oak', group: 'Trees', name: 'Oak tree', a: 'an oak tree', seasons: ALL, closer: 'Plant an acorn', facts: [
    ['What it is', 'A strong, slow tree that grows from an acorn.'], ['It feeds', 'More than 2,000 kinds of living thing, from beetles to jays.'], ['Did you know?', 'Some oak trees have been growing for over 500 years.']],
    look: '', lookBy: { winter: 'Look for a big tree with wiggly branches. Some old brown leaves might still be there.', spring: 'Look for new leaves with wavy edges, like clouds.', summer: 'Look for leaves with wavy edges, like clouds.', autumn: 'Look on the ground for acorns. Some will have little hats on.' } },
  { id: 'holly', group: 'Berries', name: 'Holly', a: 'a holly tree', many: 'some holly', seasons: 'autumn winter', closer: 'Look up the tree', facts: [
    ['What it is', 'A tree that stays green all winter.'], ['It feeds', 'Hungry birds. They eat the red berries when it\'s cold. They\'re poisonous for us.'], ['Did you know?', 'Only the girl trees have berries.']],
    look: 'In woods, parks and hedges. Look for shiny, dark green leaves with spikes.' },
  { id: 'flyagaric', group: 'Mushrooms', name: 'Fly agaric', a: 'a fly agaric', seasons: 'autumn', closer: 'Watch it grow', facts: [
    ['What it is', 'A red mushroom with white spots. It\'s poisonous.'], ['It grows', 'Under birch trees. It shares food with their roots.'], ['Did you know?', 'The white spots can wash off in the rain.']],
    look: 'Under birch trees in autumn. Look with your eyes and keep your hands behind your back.' },
  { id: 'puffball', group: 'Mushrooms', name: 'Puffball', a: 'a puffball', seasons: 'summer autumn', closer: 'Make it rain', facts: [
    ['What it is', 'A round mushroom with a little hole in the top.'], ['It grows', 'In woods, in among the old leaves.'], ['Did you know?', 'When a raindrop hits it, out comes a puff of brown dust. That\'s how it spreads.']],
    look: 'On the ground in the woods. Look with your eyes, and watch it in the rain.' },
  { id: 'turkeytail', group: 'Mushrooms', name: 'Turkeytail', a: 'some turkeytail', seasons: ALL, closer: 'Look at its stripes', facts: [
    ['What it is', 'A tough, stripy mushroom shaped like a fan.'], ['It grows', 'On logs and old stumps, all year round.'], ['Did you know?', 'It slowly turns dead wood back into soil.']],
    look: 'On dead logs. Count the stripes, but leave it growing.' },
  { id: 'woodpecker', group: 'Birds', name: 'Great spotted woodpecker', a: 'a woodpecker', seasons: ALL, closer: 'Drum with it', call: 'woodpecker', facts: [
    ['It eats', 'Insects under the bark, and nuts and seeds.'], ['It lives', 'In a hole that it digs in a tree with its beak.'], ['Did you know?', 'It drums on a tree to say, this is my wood.']],
    look: 'In woods and big parks. Early in spring, listen for very fast drumming.' },
  { id: 'stagbeetle', group: 'Bugs', name: 'Stag beetle', a: 'a stag beetle', seasons: 'summer', closer: 'Help it up', facts: [
    ['It eats', 'Hardly anything, once it\'s grown up. The young ones eat rotten wood.'], ['It lives', 'Under the ground for years, near dead wood. Then it comes out for one summer.'], ['Did you know?', 'It\'s one of our biggest beetles, and London is a good place to see one.']],
    look: 'On a warm summer evening. Leave old logs where they are, because the young ones need them.' },
  { id: 'bluebell', group: 'Plants', name: 'Bluebells', a: 'a bluebell wood', many: 'some bluebells', seasons: 'spring', closer: 'Tiptoe through', facts: [
    ['What it is', 'A blue spring flower that grows from a bulb.'], ['It grows', 'In old woods, before the trees have all their leaves.'], ['Did you know?', 'If you squash the leaves, it can take years to grow back. So stay on the path.']],
    look: 'In the woods, in April and May. Breathe in. They smell lovely.' },
];
export const byId = Object.fromEntries(finds.map(f => [f.id, f]));
export const GROUPS = ['Birds', 'Animals', 'Bugs', 'Trees', 'Plants', 'Mushrooms', 'Berries', 'Mud and rain'];
export const feelings = ['Beautiful', 'Funny', 'Surprising', 'A bit creepy'];
export const windows = ['Now look out of a real window. What is the sky doing?', 'Now look out of a real window. Can you see a tree?',
  'Now look out of a real window. Is the wind blowing?', 'Now look out of a real window. Can you spot a bird?'];
export const seasonNow = (d = new Date()) => ['winter', 'spring', 'summer', 'autumn'][Math.floor((d.getMonth() + 1) % 12 / 3)];
