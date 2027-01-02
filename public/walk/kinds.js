// The hunting lists, and the things on them that are for doing and not for finding.
import { GROUPS } from './finds.js';
export const DO = {
  jump: { id: 'jump', name: 'Splash in a puddle', pic: 'puddle', at: ['street', 'playground', 'park', 'woods'] }, squelch: { id: 'squelch', name: 'Squelch in the mud', pic: 'mud', at: ['playground', 'woods', 'park'] },
  kick: { id: 'kick', name: 'Swish through some leaves', pic: 'leafpile', at: ['woods', 'park', 'playground'], seasons: 'autumn winter' }, wash: { id: 'wash', name: 'Wash the mud off in a puddle', pic: 'boots', at: ['playground', 'woods', 'park'] }, pie: { id: 'mud', name: 'Make a mud pie' },
  // One thing to do for each sort of day. These can be done anywhere.
  shadow: { id: 'shadow', name: 'Wave at your shadow', pic: 'shadow', at: [], any: 1 }, wind: { id: 'wind', name: 'Feel the wind', pic: 'windy', at: [], any: 1 }, breath: { id: 'breath', name: 'See your breath', pic: 'breath', at: [], any: 1 },
  tracks: { id: 'tracks', name: 'Make some footprints', pic: 'tracks', at: [], any: 1 }, peer: { id: 'peer', name: 'Peer through the fog', pic: 'foggy', at: [], any: 1 },
};
export const KINDS = [['street', 'Things on my street', []], ['birds', 'Birds', ['Birds']], ['bugs', 'Minibeasts', ['Bugs']], ['trees', 'Trees and flowers', ['Trees', 'Plants']], ['fungi', 'Mushrooms and berries', ['Mushrooms', 'Berries']], ['day', '', []], ['mix', 'A bit of everything', GROUPS]];
// The list that goes with the weather: what it's called, and what always goes on it. lists.js adds whatever that weather brings out.
export const DAYS = { rainy: ['Mud and rain', ['jump', 'squelch', 'rain', 'worm', 'mud']], cloudy: ['Mud and puddles', ['jump', 'squelch', 'wash', 'mud']], sunny: ['Things for a sunny day', ['shadow']], windy: ['Things for a windy day', ['wind', 'kick']], frosty: ['Things for a frosty day', ['breath', 'kick']], snowy: ['Things for a snowy day', ['tracks']], foggy: ['Things for a foggy day', ['peer']] };
// Nearly any street has most of these, garden or no garden. The list only uses the ones that live on the street on this walk.
const PLAIN = ['pigeon', 'plane', 'moss', 'sparrow', 'dandelion', 'ants', 'spider', 'puddle'];
export const STREET = [...PLAIN, 'gull', 'crow', 'starling', 'magpie', 'snail', 'slug', 'blackbird', 'worm'];
// What to send a child out to find at the end of a walk: things you can nearly always see near home. Never a mushroom or a berry, and that goes for holly too. Sparrows are left out because London has lost so many.
export const EASY = [...PLAIN.filter(id => id !== 'sparrow'), 'crow', 'bluetit', 'slug', 'robin', 'blackbird', 'greattit', 'magpie', 'snail', 'worm', 'daisy', 'chestnut', 'sycamore', 'ladybird', 'bumblebee', 'squirrel', 'mallard', 'mud'];
