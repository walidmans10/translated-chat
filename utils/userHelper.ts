
import { User } from '../types';

const ADJECTIVES = ['Agile', 'Bright', 'Clever', 'Daring', 'Eager', 'Fearless', 'Gallant', 'Happy', 'Intrepid', 'Jolly', 'Keen', 'Loyal'];
const NOUNS = ['Alpaca', 'Badger', 'Capybara', 'Dingo', 'Echidna', 'Ferret', 'Gecko', 'Hedgehog', 'Iguana', 'Jackal', 'Koala', 'Lemur'];
const COLORS = [
    '#f87171', // red-400
    '#fb923c', // orange-400
    '#fbbf24', // amber-400
    '#a3e635', // lime-400
    '#4ade80', // green-400
    '#34d399', // emerald-400
    '#2dd4bf', // teal-400
    '#67e8f9', // cyan-300
    '#60a5fa', // blue-400
    '#a78bfa', // violet-400
    '#f472b6', // pink-400
    '#e879f9', // fuchsia-400
];

export const generateUser = (): User => {
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];

  return {
    id: crypto.randomUUID(),
    name: `${adj} ${noun}`,
    color: color,
  };
};
