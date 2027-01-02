// Is it out today? The month decides, and then the weather. Everything that gets drawn, listed or hinted at has been through about().
// months: when a family could really find one in the south of England. hides: the weather it isn't out in. best: the weather that brings it out.
// doIn: the only months its activity makes sense in. notDo: the weather it doesn't.
// late: a line for some months, whatever the weather.
// says: one true line for a day like that. It's said on its page, and in the notebook it explains why it isn't out. Some lines are only true in some months.
// The sources are in tools/walk-weather/sources.md. Any change here needs one. A changed line needs a new recording too.
import { monthOf, sky } from './sky.js';
const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
export const OUT = {
  robin: { months: ALL, best: 'frosty snowy', says: { frosty: 'Robins puff up their feathers to keep warm.', windy: 'Small birds hide in thick bushes when it\'s very windy.', snowy: 'Robins puff up their feathers to keep warm.' } },
  blackbird: { months: ALL, best: 'rainy', notDo: 'frosty snowy', says: { rainy: 'After rain, blackbirds look for worms on the grass.', frosty: 'Worms go deep in the cold, so blackbirds look under leaves.' } },
  greattit: { months: ALL, best: 'frosty', doIn: [2, 3, 4, 5, 6], says: { windy: 'Small birds hide in thick bushes when it\'s very windy.', frosty: 'Birds fluff up their feathers to trap warm air.' } },
  parakeet: { months: ALL, best: 'frosty', says: { frosty: 'Parakeets can stay here all winter, even when it\'s cold.' } },
  owl: { months: ALL, hides: 'rainy windy foggy', says: { windy: 'Owls are quieter on wet and windy nights.', rainy: 'Owls are quieter on wet and windy nights.' } },
  mallard: { months: ALL, best: 'rainy frosty', late: ['In late summer his green head turns brown for a while. Then it grows back green.', [7, 8, 9]], says: { rainy: 'Oil on its feathers helps a duck stay dry in the rain.', frosty: 'When ponds freeze, water birds look for water without ice.', snowy: 'When ponds freeze, water birds look for water without ice.' } },
  heron: { months: ALL, best: 'frosty', says: { frosty: 'When ponds freeze, herons look for water without ice.', snowy: 'When ponds freeze, herons look for water without ice.' } },
  frog: { months: [2, 3, 4, 5, 6, 7, 8, 9, 10], hides: 'frosty snowy', best: 'rainy', says: { rainy: 'Frogs have to keep their skin damp, so they like wet places.', sunny: 'On hot days, frogs hide somewhere cool and damp.' } },
  squirrel: { months: ALL, hides: 'rainy snowy', says: { rainy: 'Squirrels may stay in their nest when it\'s very wet.', frosty: 'Squirrels don\'t sleep all winter. They still need to find food.', snowy: 'Squirrels may stay in their nest on a snowy day.' } },
  fox: { months: ALL, best: 'snowy', says: { snowy: 'Look for fox footprints in the snow. They go in a straight line.', rainy: 'Soft mud is a good place to look for fox footprints.' } },
  hedgehog: { months: [4, 5, 6, 7, 8, 9, 10], hides: 'frosty snowy', best: 'rainy', doIn: [9, 10, 11], says: { rainy: 'Rain brings out worms, and hedgehogs like to eat them.', frosty: 'Hedgehogs sleep through the coldest part of the year.' } },
  woodlouse: { months: ALL, hides: 'snowy', best: 'cloudy foggy', says: { sunny: 'Woodlice hide under logs so the sun can\'t dry them out.' } },
  worm: { months: ALL, hides: 'sunny windy frosty snowy', best: 'rainy', says: { rainy: 'Worms come up when it rains. It\'s easier to slide along.', frosty: 'In the cold, worms stay deep down where it\'s warmer.', snowy: 'In the cold, worms stay deep down where it\'s warmer.' } },
  snail: { months: [3, 4, 5, 6, 7, 8, 9, 10, 11], hides: 'frosty snowy', best: 'rainy foggy', says: { rainy: 'Snails come out when it\'s wet.', sunny: 'On dry days, snails tuck themselves inside their shells.', foggy: 'Snails come out when it\'s wet.', frosty: 'Snails shut themselves in their shells when it\'s cold.', snowy: 'Snails shut themselves in their shells when it\'s cold.' } },
  ladybird: { months: [3, 4, 5, 6, 7, 8, 9, 10], hides: 'rainy frosty snowy foggy', best: 'sunny', says: { sunny: ['Ladybirds wake up when spring gets warm.', [3, 4]], frosty: 'In the cold months, ladybirds huddle together and sleep.', snowy: 'In the cold months, ladybirds huddle together and sleep.' } },
  bumblebee: { months: [3, 4, 5, 6, 7, 8, 9, 10, 11], hides: 'frosty snowy foggy rainy', best: 'sunny', says: { rainy: 'In wet weather, bumblebees stay still to save energy.' } },
  plane: { months: ALL, best: 'windy', says: { windy: ['In winter and spring, the wind blows the plane tree\'s seeds about.', [12, 1, 2, 3, 4]] } },
  chestnut: { months: ALL, doIn: [12, 1, 2, 4, 5, 6, 7, 8, 9, 10] },
  pigeon: { months: ALL, best: 'sunny', says: { rainy: 'Pigeons like a dry ledge, or the space under a bridge.', frosty: 'Birds puff up their feathers to keep warm.' } },
  sparrow: { months: ALL, says: { sunny: ['Sparrows take a bath in dry dust, often lots together.', [4, 5, 6, 7, 8, 9]], frosty: 'Sparrows cuddle up close to keep warm on cold nights.' } },
  spider: { months: [6, 7, 8, 9, 10, 11], hides: 'snowy', best: 'foggy', says: { foggy: 'Tiny drops of mist make hidden webs show up.', frosty: 'Ice crystals make a spider\'s web sparkle.' } },
  dandelion: { months: [3, 4, 5, 6, 7, 8, 9, 10, 11], hides: 'snowy', best: 'sunny windy', says: { windy: 'The wind carries dandelion seeds away.', sunny: 'Dandelions open in the day and close at night.' } },
  moss: { months: ALL, hides: 'snowy', best: 'rainy foggy', notDo: 'rainy', says: { rainy: 'Dry moss soaks up the rain and opens its tiny leaves.', frosty: 'Moss stays green all winter, even when it\'s very cold.' } },
  rowan: { months: [8, 9, 10, 11], best: 'frosty', says: { frosty: 'When it\'s frosty, more birds come to eat the berries.' } },
  puddle: { months: ALL, hides: 'sunny frosty snowy', best: 'rainy', says: { sunny: 'The sun slowly dries puddles up. The water goes into the air.', frosty: 'When it\'s freezing, puddles can turn to ice. Ice is slippery.' } },
  butterfly: { months: [3, 4, 5, 7, 8, 9], hides: 'cloudy rainy windy frosty snowy foggy', best: 'sunny', says: { sunny: 'Butterflies need the sun to warm them up before they fly.', rainy: 'Butterflies hide under big leaves when it rains.' } },
  mud: { months: ALL, hides: 'frosty snowy', best: 'rainy' },
  rain: { months: ALL, hides: 'sunny cloudy windy frosty snowy foggy', best: 'rainy' },
  ants: { months: [3, 4, 5, 6, 7, 8, 9, 10], hides: 'rainy frosty snowy', best: 'sunny', says: { sunny: ['On hot, still summer days, you might see flying ants.', [7, 8]] } },
  daisy: { months: [3, 4, 5, 6, 7, 8, 9, 10, 11], hides: 'rainy foggy snowy', best: 'sunny', says: { sunny: 'Daisies open in the morning when the sun comes up.' } },
  magpie: { months: ALL, says: { frosty: 'Lots of birds puff up their feathers when it\'s cold.' } },
  masonbee: { months: [4, 5, 6], hides: 'rainy windy frosty snowy foggy', best: 'sunny', says: { sunny: 'Mason bees like to nest in warm, sunny places.' } },
  sycamore: { months: [9, 10, 11, 12], hides: 'snowy', best: 'windy', says: { windy: 'The wind carries sycamore seeds. They spin like little helicopters.' } },
  coot: { months: ALL, says: { frosty: 'When ponds freeze, water birds look for water without ice.', snowy: 'When ponds freeze, water birds look for water without ice.' } },
  kingfisher: { months: ALL, hides: 'rainy windy snowy' },
  dragonfly: { months: [5, 6, 7, 8, 9, 10], hides: 'rainy windy frosty snowy foggy', best: 'sunny', says: { sunny: 'Sunny days without much wind are best for dragonflies.', rainy: 'On wet days, dragonflies rest, and wait for the sun.' } },
  pondskater: { months: [4, 5, 6, 7, 8, 9, 10, 11], hides: 'frosty snowy', says: { frosty: 'Pond skaters leave the pond and sleep through the winter.' } },
  bramble: { months: [7, 8, 9, 10], hides: 'snowy' },
  willow: { months: ALL, best: 'windy' },
  bat: { months: [4, 5, 6, 7, 8, 9, 10], hides: 'rainy windy frosty snowy foggy', says: { rainy: 'Fewer insects fly when it\'s wet, so bats find less to eat.', sunny: ['A warm summer evening is a good time to see bats.', [6, 7, 8]] } },
  oak: { months: ALL, doIn: [9, 10, 11] },
  holly: { months: [11, 12, 1, 2], best: 'frosty snowy', says: { frosty: 'Holly berries help to feed birds when it\'s cold.' } },
  flyagaric: { months: [9, 10, 11], hides: 'snowy', best: 'rainy', says: { rainy: 'Rain can wash the white spots off.' } },
  puffball: { months: [7, 8, 9, 10, 11], hides: 'snowy', best: 'rainy', says: { rainy: 'When a raindrop hits a puffball, out comes a puff of dust.' } },
  turkeytail: { months: ALL, hides: 'snowy', best: 'frosty' },
  woodpecker: { months: ALL, doIn: [1, 2, 3, 4] },
  stagbeetle: { months: [5, 6, 7], hides: 'rainy windy frosty snowy foggy', best: 'sunny', says: { sunny: ['Stag beetles fly on warm, still summer evenings.', [6, 7]] } },
  gull: { months: ALL, best: 'rainy windy' },
  starling: { months: ALL, best: 'frosty cloudy' },
  bluetit: { months: ALL, best: 'frosty', says: { windy: 'Small birds hide in thick bushes when it\'s very windy.', frosty: 'Birds fluff up their feathers to trap warm air.' } },
  wren: { months: ALL, best: 'frosty', says: { windy: 'Small birds hide in thick bushes when it\'s very windy.', frosty: 'On very cold nights, lots of wrens squeeze into one nest box to keep warm.', snowy: 'On very cold nights, lots of wrens squeeze into one nest box to keep warm.' } },
  crow: { months: ALL, best: 'windy cloudy' },
  jay: { months: ALL },
  swan: { months: ALL, says: { frosty: 'When ponds freeze, water birds look for water without ice.', snowy: 'When ponds freeze, water birds look for water without ice.' } },
  goose: { months: ALL },
  moorhen: { months: ALL, says: { frosty: 'When ponds freeze, water birds look for water without ice.', snowy: 'When ponds freeze, water birds look for water without ice.' } },
  deer: { months: ALL, best: 'foggy' },
  badger: { months: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], hides: 'frosty snowy', says: { frosty: 'When it\'s very cold, badgers stay in their sett more.', snowy: 'When it\'s very cold, badgers stay in their sett more.' } },
  mouse: { months: ALL, hides: 'snowy', says: { frosty: 'Wood mice don\'t sleep all winter. They eat the food they\'ve saved.' } },
  slug: { months: [3, 4, 5, 6, 7, 8, 9, 10, 11], hides: 'sunny frosty snowy', best: 'rainy foggy', says: { rainy: 'Slugs come out when it\'s wet.', sunny: 'On dry days, slugs hide somewhere cool and damp.', foggy: 'Slugs come out when it\'s wet.', frosty: 'Slugs hide away when it\'s very cold.', snowy: 'Slugs hide away when it\'s very cold.' } },
  grasshopper: { months: [6, 7, 8, 9], hides: 'rainy windy frosty snowy foggy', best: 'sunny', says: { sunny: 'Grasshoppers sing the most on warm, sunny days.' } },
  centipede: { months: ALL, hides: 'frosty snowy' },
  toad: { months: [3, 4, 5, 6, 7, 8, 9, 10], hides: 'frosty snowy', best: 'rainy', says: { rainy: 'Toads like to be out on a damp evening.' } },
  bluebell: { months: [4, 5], hides: 'snowy', best: 'sunny', says: { sunny: 'Bluebell woods smell sweet on a warm day.' } },
};
const has = (list, is) => !!list?.split(' ').includes(is);
export const about = (f, season, is = sky.is) => OUT[f.id].months.includes(monthOf(season)) && !has(OUT[f.id].hides, is);
export const loves = (f, is = sky.is) => has(OUT[f.id].best, is);
export const suits = (f, season) => !!f.closer && !f.waits && !(OUT[f.id].doIn && !OUT[f.id].doIn.includes(monthOf(season))) && !has(OUT[f.id].notDo, sky.is);
export const today = (f, season) => { const s = OUT[f.id].says?.[sky.is], l = OUT[f.id].late; if (l?.[1].includes(monthOf(season))) return l[0]; return Array.isArray(s) ? s[1].includes(monthOf(season)) ? s[0] : '' : s || ''; };
export const dayLines = f => [OUT[f.id].late, ...Object.values(OUT[f.id].says || {})].filter(Boolean).map(s => [s].flat()[0]);
