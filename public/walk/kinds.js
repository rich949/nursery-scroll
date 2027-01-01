// The hunting lists, and the things on them that are for doing and not for finding.
import { GROUPS } from './finds.js';
export const DO = {
  jump: { id: 'jump', name: 'Splash in a puddle', pic: 'puddle', at: ['street', 'playground', 'park', 'woods'] }, squelch: { id: 'squelch', name: 'Squelch in the mud', pic: 'mud', at: ['playground', 'woods', 'park'] },
  kick: { id: 'kick', name: 'Swish through some leaves', pic: 'leafpile', at: ['woods', 'park', 'playground'], seasons: 'autumn winter' }, wash: { id: 'wash', name: 'Wash the mud off in a puddle', pic: 'boots', at: ['playground', 'woods', 'park'] }, pie: { id: 'mud', name: 'Make a mud pie' },
};
export const KINDS = [['street', 'Things on my street', []], ['birds', 'Birds', ['Birds']], ['bugs', 'Minibeasts', ['Bugs']], ['trees', 'Trees and flowers', ['Trees', 'Plants']], ['fungi', 'Mushrooms and berries', ['Mushrooms', 'Berries']], ['mud', 'Mud and rain', ['Mud and rain']], ['mix', 'A bit of everything', GROUPS]];
// Nearly any street has most of these, garden or no garden.
export const STREET = ['pigeon', 'plane', 'moss', 'sparrow', 'dandelion', 'ants', 'spider', 'puddle'];
// What to send a child out to find at the end of a walk: things you can nearly always see near home. Never a mushroom or a berry.
export const EASY = [...STREET, 'robin', 'blackbird', 'greattit', 'magpie', 'snail', 'worm', 'daisy', 'chestnut', 'sycamore', 'holly', 'ladybird', 'bumblebee', 'squirrel', 'mallard', 'mud'];
