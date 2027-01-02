// The five places, and how they join up:
//     canal ---- street
//       |        |    |
//     woods --- park --- playground
// Everything here is laid out by hand. x runs left to right and y runs from far away to near. world.js draws it.
// finds: where each thing can turn up. One of each pair is picked for the day. A third part says what sort of day or season a spot is for (or 'not' for). exits: walk into one and you're in the next place.
export const START = { place: 'street', x: 1610, y: 262, face: Math.PI / 2 };
export const places = {
  street: { name: 'Our street', the: 'our street', wide: 3200, deep: 1000, box: [100, 165, 3100, 940], lift: .72, back: 'houses', tune: 'bach', seed: 11,
    exits: [{ to: 'canal', side: 'left', x: 40, y: 236 }, { to: 'park', side: 'down', x: 1300, y: 985 }, { to: 'playground', side: 'down', x: 2640, y: 985 }],
    puddles: [[1460, 880, 110, 36], [2230, 870, 92, 30], [640, 880, 84, 28]], lamps: [[700, 230], [1760, 230], [2820, 230], [1560, 810], [460, 810]],
    trees: [[2000, 800, 'plane', .95], [1020, 800, 'rowan', 1], [340, 810, 'plane', .8], [2960, 810, 'plane', .8], [1470, 236, 'rowan', .8], [2300, 236, 'plane', .78], [1180, 236, 'holly', .72]], hedges: [[740, 118, .5], [2660, 114, .5], [932, 112, .4], [164, 112, .42]],
    // The only two ways over the road. road.js has the rules.
    crossings: [{ x: 1330, is: 'lights' }, { x: 2560, is: 'zebra' }],
    things: [{ kind: 'bench', x: 1780, y: 800, r: 60 }],
    finds: { pigeon: [[880, 250], [2120, 262], [2064, 110, 'rainy windy frosty snowy'], [912, 110, 'rainy windy frosty snowy']], sparrow: [[740, 176], [2660, 172], [2230, 752, 'sunny']], worm: [[900, 758, 'rainy'], [2390, 758, 'rainy']], spider: [[2400, 968], [960, 968]], snail: [[2852, 158], [548, 158], [2700, 262, 'rainy foggy'], [420, 262, 'rainy foggy']], moss: [[1324, 158], [2130, 158]], dandelion: [[1650, 742], [720, 742]], plane: [[2000, 800]], rowan: [[1020, 800]], puddle: [[1460, 880]], ants: [[1860, 900], [840, 900]], holly: [[1180, 236]], bramble: [[1850, 166]], stagbeetle: [[2080, 905], [200, 900]], fox: [[2800, 790], [560, 256]], blackbird: [[2400, 890], [1660, 890], [1100, 872, 'autumn']] } },

  park: { name: 'The park', the: 'the park', wide: 3400, deep: 2500, box: [90, 100, 3310, 2460], lift: .56, back: 'houses', rail: true, tune: 'bach', seed: 412,
    exits: [{ to: 'street', side: 'up', x: 1700, y: 60 }, { to: 'woods', side: 'left', x: 40, y: 1150 }, { to: 'playground', side: 'right', x: 3360, y: 1480 }],
    paths: [[[1700, 60], [1700, 700], [1650, 1250], [1700, 1900], [1650, 2300]], [[1680, 880], [1250, 930], [780, 1150], [40, 1150]], [[780, 1150], [640, 1700], [1000, 2120], [1680, 2050]], [[1690, 760], [2200, 720], [2750, 800], [3080, 1200], [3130, 1700], [2850, 2080], [2250, 2160], [1690, 2050]], [[3110, 1420], [3200, 1480], [3390, 1480]]],
    pond: { x: 2550, y: 1650, a: 420, b: 225 }, bed: [2250, 350, 620, 240], lamps: [[1790, 420], [1580, 900], [1790, 1420], [1780, 2120], [2420, 830], [3190, 1700], [1120, 900]],
    meadows: [[1790, 1200, 2080, 1960], [1180, 2150, 1600, 2420], [1370, 1380, 1590, 1700]], puddles: [[1640, 1590, 100, 36], [1080, 985, 86, 30], [2460, 745, 96, 32], [840, 1930, 84, 32]], mud: [[1790, 1000, 120, 46], [2130, 2050, 130, 48]], leaves: [[1180, 1320, 150, 56], [2960, 1000, 130, 50]],
    trees: [[1390, 1130, 'chestnut', 1]], groves: [[22, 175, [130, 560, 1230, 2150]], [16, 330, [160, 330, 3260, 2420]]], bushes: 20, things: [{ kind: 'bench', x: 1560, y: 1380, r: 60 }, { kind: 'bench', x: 2700, y: 1330, r: 60 }],
    finds: { robin: [[2330, 640], [2800, 650], [1450, 1310, 'frosty snowy']], blackbird: [[2020, 520], [1330, 620], [1975, 930, 'rainy']], greattit: [[1330, 2240], [2180, 1150]], parakeet: [[1330, 480], [2120, 2330]], mallard: [[2480, 1660, 'not frosty snowy'], [2660, 1640, 'not frosty snowy']], heron: [[2130, 1790, 'not frosty snowy'], [2960, 1830, 'not frosty snowy']], frog: [[2800, 1905], [2330, 1905]], squirrel: [[1130, 1240], [820, 1900], [1260, 1230, 'autumn']], hedgehog: [[1290, 1890], [900, 2210]], worm: [[2480, 520], [2640, 480], [1660, 1180, 'rainy']], pondskater: [[2420, 1800], [2700, 1795]], stagbeetle: [[1500, 560], [1900, 2260]], ladybird: [[1900, 1480], [1400, 2330]], bumblebee: [[1930, 1720], [1480, 1500], [2560, 640, 'spring']], butterfly: [[1900, 1300], [1480, 2290]], chestnut: [[1390, 1130]] } },

  playground: { name: 'The playground', the: 'the playground', wide: 2000, deep: 1500, box: [90, 100, 1910, 1455], lift: .6, back: 'houses', rail: true, tune: 'bach', seed: 77,
    exits: [{ to: 'street', side: 'up', x: 1000, y: 60 }, { to: 'park', side: 'left', x: 40, y: 800 }],
    paths: [[[1000, 60], [1000, 420], [860, 700], [500, 800], [40, 800]], [[960, 520], [1300, 700], [1500, 860]]], puddles: [[900, 1290, 140, 50], [300, 985, 90, 32]], mud: [[1470, 1180, 190, 74]], leaves: [[440, 660, 130, 48]], lamps: [[900, 300], [420, 730]],
    soft: [[640, 1040, 230, 110], [1290, 560, 230, 110]], sand: [1010, 1010, 150, 74], bushes: 9, trees: [[330, 560, 'sycamore', 1.05], [1780, 430, 'tree', 1], [1830, 1310, 'tree', .95], [170, 1290, 'tree', 1]],
    things: [{ kind: 'swing', x: 640, y: 1040, r: 50 }, { kind: 'slide', x: 1290, y: 570, r: 60 }, { kind: 'kitchen', x: 1480, y: 1060, r: 74 }, { kind: 'hotel', x: 1740, y: 790, r: 26 }, { kind: 'bench', x: 700, y: 380, r: 60 }],
    finds: { mud: [[1480, 1066]], ants: [[760, 560], [1150, 1290]], daisy: [[460, 1210], [560, 420]], magpie: [[880, 900], [1560, 420]], masonbee: [[1740, 800]], sycamore: [[330, 560]], worm: [[1330, 1270], [1640, 1260], [560, 800, 'rainy']], sparrow: [[1560, 300], [850, 270], [1230, 1040, 'sunny']] } },

  canal: { name: 'The canal', the: 'the canal', wide: 3200, deep: 1320, box: [100, 856, 3100, 1275], lift: .76, back: 'brick', tune: 'canon', seed: 31,
    exits: [{ to: 'woods', side: 'down', x: 1000, y: 1305 }, { to: 'street', side: 'right', x: 3160, y: 885 }], water: [300, 768], paths: [[[1000, 920], [1000, 1310]]],
    mud: [[1900, 1100, 130, 44]], leaves: [[620, 1130, 120, 42]], lamps: [[1560, 985], [2660, 985]],
    trees: [[440, 1040, 'willow', 1], [1585, 1215, 'tree', .9], [2920, 1180, 'tree', .95], [2050, 1230, 'tree', .85]], bushes: 9, reeds: [[300, 620], [1020, 1240], [2420, 2700]], things: [{ kind: 'boat', x: 1000, y: 470 }, { kind: 'boat', x: 2150, y: 456, flip: true }, { kind: 'bench', x: 2480, y: 1000, r: 60 }],
    finds: { mallard: [[1500, 620], [2000, 640]], heron: [[2060, 800], [700, 800]], coot: [[820, 660], [2560, 670]], kingfisher: [[2800, 790], [1330, 790]], frog: [[1760, 1020], [1180, 1050], [1290, 890, 'rainy']], dragonfly: [[1620, 850], [2460, 850]], bramble: [[2260, 1130], [1400, 1140]], willow: [[440, 1040]], bat: [[1500, 930], [2200, 930]] } },

  woods: { name: 'The woods', the: 'the woods', wide: 2700, deep: 2100, box: [90, 110, 2610, 2050], lift: .58, back: 'forest', tune: 'cello', seed: 905, floor: true,
    exits: [{ to: 'canal', side: 'up', x: 900, y: 60 }, { to: 'park', side: 'right', x: 2660, y: 1000 }],
    paths: [[[900, 60], [920, 450], [1100, 800], [1560, 860], [2050, 960], [2660, 1000]], [[1060, 760], [820, 1150], [760, 1600], [1200, 1880], [1750, 1760], [2050, 1380], [2070, 980]]], pathWide: 70,
    puddles: [[1420, 850, 100, 34], [800, 1390, 90, 34]], mud: [[930, 560, 130, 50], [1900, 1600, 150, 56], [2380, 990, 130, 44]], leaves: [[1250, 1260, 160, 58], [560, 560, 140, 52], [1560, 1560, 150, 56]],
    meadows: [[260, 1540, 660, 1960]], trees: [[1350, 1060, 'oak', 1.1], [560, 1330, 'holly', 1], [1950, 1460, 'birch', 1], [2230, 680, 'birch', 1], [1830, 1400, 'birch', .9], [2110, 600, 'birch', .9]], groves: [[36, 212, [120, 260, 2580, 1990]]], bushes: 12, ferns: 26,
    things: [{ kind: 'den', x: 1720, y: 1130, r: 90 }],
    finds: { oak: [[1350, 1060]], holly: [[560, 1330]], flyagaric: [[1900, 1510], [2190, 740]], puffball: [[1120, 1090], [1500, 1680]], turkeytail: [[2230, 1160], [1010, 1480]], woodpecker: [[640, 960], [1700, 640]], owl: [[1260, 620], [2250, 1620]], woodlouse: [[480, 1040], [1580, 1330]], bluebell: [[700, 1740]], robin: [[1450, 520], [2130, 1120]], squirrel: [[1160, 1400], [1940, 1830], [1230, 1150, 'autumn']], snail: [[730, 1210, 'rainy foggy']], blackbird: [[690, 1390, 'frosty snowy']] } },
};
export const order = Object.keys(places);
// Where you come out when you arrive from somewhere else, and which way you're facing.
export function arrive(to, from) { const p = places[to], e = p.exits.find(q => q.to === from); if (!e) { const q = p.exits[0]; return from === undefined && to === 'street' ? { x: START.x, y: START.y, face: START.face } : inside(q); } return inside(e); }
const inside = e => ({ left: { x: e.x + 190, y: e.y, face: 0 }, right: { x: e.x - 190, y: e.y, face: Math.PI }, up: { x: e.x, y: e.y + 170, face: Math.PI / 2 }, down: { x: e.x, y: e.y - 190, face: -Math.PI / 2 } })[e.side];
// The next place to walk through to get somewhere, and how many walks away it is.
export function towards(from, to) { const seen = { [from]: null }, line = [from]; for (const p of line) for (const e of places[p].exits) if (!(e.to in seen)) { seen[e.to] = p; line.push(e.to); } let n = 0, at = to, next = to; while (at !== from) { next = at; at = seen[at]; n++; } return { next, n }; }
// You don't have to hit the gate exactly. Anywhere along the edge by the sign will do.
export const leaving = (p, x, y) => places[p].exits.find(e => e.side === 'left' ? x < e.x + 95 && Math.abs(y - e.y) < 260 : e.side === 'right' ? x > e.x - 95 && Math.abs(y - e.y) < 260 : e.side === 'up' ? y < e.y + 62 && Math.abs(x - e.x) < 230 : y > e.y - 62 && Math.abs(x - e.x) < 230);
