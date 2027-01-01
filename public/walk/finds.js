// Every word the children see and hear about each find. Change the wording here and nowhere else.
// seasons: when it's about. from: how far into the day it turns up (0 is the start, 1 is dark). shy: comes out when the child stands still.
// closer: there's something to do up close. call: which sound it makes.
const ALL = 'winter spring summer autumn';
export const finds = [
  { id: 'robin', name: 'Robin', a: 'a robin', seasons: ALL, shy: true, closer: 'Stand still with it', call: 'robin', facts: [
    ['It eats', 'Worms, insects, seeds and berries.'], ['It lives', 'In gardens, parks and woods. It builds its nest low down, often in ivy.'], ['Did you know?', 'Robins sing all through the winter, when most other birds go quiet.']],
    look: 'Near a hedge, or where someone is digging. Stand very still and wait.' },
  { id: 'blackbird', name: 'Blackbird', a: 'a blackbird', seasons: ALL, call: 'blackbird', facts: [
    ['It eats', 'Worms, insects and berries.'], ['It lives', 'In bushes and hedges. It looks for food on the grass.'], ['Did you know?', 'Only the father birds are black. The mothers are brown.']],
    look: 'On the grass, early in the morning. Watch for it tugging at a worm.' },
  { id: 'greattit', name: 'Great tit', a: 'a great tit', seasons: ALL, closer: 'Listen for it', call: 'greattit', facts: [
    ['It eats', 'Caterpillars, seeds and nuts.'], ['It lives', 'In holes in trees, and in nest boxes.'], ['Did you know?', 'In spring it sounds as if it is saying teacher, teacher, teacher.']],
    look: 'In trees and on bird feeders. Look for a yellow tummy with a black stripe.' },
  { id: 'parakeet', name: 'Parakeet', a: 'a parakeet', seasons: ALL, closer: 'Use the binoculars', call: 'parakeet', facts: [
    ['It eats', 'Fruit, seeds, nuts and flower buds.'], ['It lives', 'In holes in tall trees.'], ['Did you know?', 'London\'s parakeets come from pet birds that got out, or were let go.']],
    look: 'High up in the trees. Listen for screeching, then look for a long green tail.' },
  { id: 'owl', name: 'Tawny owl', a: 'a tawny owl', seasons: ALL, from: .5, call: 'owl', facts: [
    ['It eats', 'Mice, voles and big beetles.'], ['It lives', 'In a hole in an old tree.'], ['Did you know?', 'Twit-twoo is often two owls. One calls, and the other answers.']],
    look: 'You will probably hear one before you see one. Listen near big trees when it\'s dark.' },
  { id: 'mallard', name: 'Mallard', a: 'a mallard', seasons: ALL, call: 'mallard', facts: [
    ['It eats', 'Water plants, seeds and tiny pond animals.'], ['It lives', 'On ponds, rivers and canals.'], ['Did you know?', 'The loud quack comes from the mother ducks. The green-headed fathers are much quieter.']],
    look: 'On nearly any pond or canal. Can you see one tip upside down?' },
  { id: 'heron', name: 'Grey heron', a: 'a heron', seasons: ALL, facts: [
    ['It eats', 'Fish and frogs.'], ['It lives', 'By the water. It builds a big nest at the top of a tree.'], ['Did you know?', 'It stands as still as a statue, and waits for a fish to swim by.']],
    look: 'At the edge of a pond or canal. Look for something tall and grey that isn\'t moving.' },
  { id: 'frog', name: 'Common frog', a: 'a frog', seasons: 'spring summer', shy: true, facts: [
    ['It eats', 'Slugs, worms and insects. It catches them with a sticky tongue.'], ['It lives', 'In damp grass, near a pond.'], ['Did you know?', 'A frog starts as a tadpole. First it has a tail, then it grows legs.']],
    look: 'Near a pond in spring. You might see its eggs, like spotty jelly.' },
  { id: 'squirrel', name: 'Grey squirrel', a: 'a grey squirrel', seasons: ALL, shy: true, closer: 'Watch where it goes', facts: [
    ['It eats', 'Nuts, seeds, buds and bark.'], ['It lives', 'In a round nest of twigs and leaves, high in a tree. It\'s called a drey.'], ['Did you know?', 'Sometimes a squirrel only pretends to bury its nut, to trick anyone who is watching.']],
    look: 'In a park with big trees. If one is digging, stop and watch.' },
  { id: 'fox', name: 'Fox', a: 'a fox', seasons: ALL, shy: true, from: .3, closer: 'Look at its footprints', facts: [
    ['It eats', 'Nearly anything. Mice, worms, berries and leftovers.'], ['It lives', 'In a den called an earth. In London that can be under a shed.'], ['Did you know?', 'A fox curls its bushy tail round itself to keep warm.']],
    look: 'When it\'s getting dark. Or look for its footprints in soft mud.' },
  { id: 'hedgehog', name: 'Hedgehog', a: 'a hedgehog', seasons: 'spring summer autumn', shy: true, from: .45, facts: [
    ['It eats', 'Beetles, worms and caterpillars.'], ['It lives', 'Under hedges and piles of leaves. It sleeps all through the winter.'], ['Did you know?', 'It has thousands of spines. If it\'s scared, it rolls into a prickly ball.']],
    look: 'In gardens, just as it gets dark. A small gap under a fence lets them in.' },
  { id: 'woodlouse', name: 'Woodlouse', a: 'a woodlouse', seasons: ALL, closer: 'Lift the log', facts: [
    ['It eats', 'Old leaves and rotten wood.'], ['It lives', 'Anywhere dark and damp, like under a log.'], ['Did you know?', 'It has 14 legs, and it\'s a cousin of crabs.']],
    look: 'Under a log, a stone or a plant pot. Lift it gently, then put it back.' },
  { id: 'worm', name: 'Earthworm', a: 'an earthworm', seasons: ALL, facts: [
    ['It eats', 'Dead leaves, and bits in the soil.'], ['It lives', 'In tunnels under the ground. They let air and rain into the soil.'], ['Did you know?', 'A worm has no eyes, but its skin can feel the light.']],
    look: 'On the ground after rain. If you pick one up, have damp hands and be gentle.' },
  { id: 'snail', name: 'Snail', a: 'a snail', seasons: 'spring summer autumn', closer: 'Follow its trail', facts: [
    ['It eats', 'Leaves, and old rotting plants.'], ['It lives', 'In damp, shady places. In winter it shuts itself in its shell.'], ['Did you know?', 'A snail makes its own slimy path to slide along.']],
    look: 'On walls and under leaves, after it has rained.' },
  { id: 'ladybird', name: 'Seven-spot ladybird', a: 'a ladybird', seasons: 'spring summer autumn', closer: 'Count its spots', facts: [
    ['It eats', 'Greenfly. Lots and lots of them.'], ['It lives', 'On plants. In winter, ladybirds huddle together and rest.'], ['Did you know?', 'The spots don\'t tell you how old it is. It has the same seven all its life.']],
    look: 'On leaves, on a sunny day. Use your eyes and not your hands near nettles.' },
  { id: 'bumblebee', name: 'Bumblebee', a: 'a bumblebee', seasons: 'spring summer', call: 'bumblebee', facts: [
    ['It eats', 'Nectar and pollen from flowers.'], ['It lives', 'In a small nest, sometimes in an old mouse hole.'], ['Did you know?', 'Most bumblebees only live for one summer. The new queens sleep through the winter, tucked into the soil.']],
    look: 'On flowers, when it\'s warm. Stay still and let it get on with its work.' },
  { id: 'plane', name: 'London plane tree', a: 'a London plane tree', seasons: ALL, closer: 'Make a bark rubbing', tree: true, facts: [
    ['What it is', 'A very tall tree. There are lots along London\'s streets.'], ['Its bark', 'Falls off in patches, and leaves a pattern like a jigsaw.'], ['Did you know?', 'Its seeds hang in little bobbles, even in the winter.']],
    look: 'Along streets and in parks. Look for patchy bark, then look up for bobbles.' },
  { id: 'chestnut', name: 'Horse chestnut tree', a: 'a horse chestnut tree', seasons: ALL, closer: 'Look at a branch', tree: true, facts: [
    ['What it is', 'The tree that conkers come from. A conker is its seed.'], ['Its leaves', 'Are shaped like a big hand, often with seven fingers.'], ['Did you know?', 'When a leaf falls off, it leaves a mark on the twig like a horseshoe. Conkers are for playing with, not for eating.']],
    look: '', lookBy: { winter: 'In winter, look for twigs with big, sticky, brown buds.', spring: 'In spring, look for flowers that stand up like candles.', summer: 'In summer, look for leaves like big hands.', autumn: 'In autumn, look on the ground for shiny conkers.' } },
];
export const byId = Object.fromEntries(finds.map(f => [f.id, f]));
export const feelings = ['Beautiful', 'Funny', 'Surprising', 'A bit creepy'];
export const windows = ['Now look out of a real window. What is the sky doing?', 'Now look out of a real window. Can you see a tree?',
  'Now look out of a real window. Is the wind blowing?', 'Now look out of a real window. Can you spot a bird?'];
export const seasonNow = (d = new Date()) => ['winter', 'spring', 'summer', 'autumn'][Math.floor((d.getMonth() + 1) % 12 / 3)];
