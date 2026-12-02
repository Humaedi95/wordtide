// WordTide board: the 6x6 letter grid, word validation and scoring.
// A tile is { letter, gold } — gold "foam" letters are worth double points.
import { CONFIG, LETTER_BAG } from './config.js';
import { WORDS } from './words.js';

const DICTIONARY = new Set(WORDS.map((w) => w.toLowerCase()));

export function isWord(text) {
  return text.length >= CONFIG.minWordLength && DICTIONARY.has(text.toLowerCase());
}

export function randomLetter() {
  return LETTER_BAG[Math.floor(Math.random() * LETTER_BAG.length)];
}

export function newBoard() {
  const tiles = [];
  for (let r = 0; r < CONFIG.rows; r++) {
    for (let c = 0; c < CONFIG.cols; c++) {
      tiles.push({ letter: randomLetter(), gold: Math.random() < CONFIG.goldChance });
    }
  }
  return tiles;
}

export function tileAt(tiles, row, col) {
  return tiles[row * CONFIG.cols + col];
}

// Two cells are neighbours when they touch, diagonals included.
export function isAdjacent(a, b) {
  const dr = Math.abs(a.row - b.row);
  const dc = Math.abs(a.col - b.col);
  return dr <= 1 && dc <= 1 && !(dr === 0 && dc === 0);
}

export function wordOf(tiles, path) {
  return path.map((p) => tileAt(tiles, p.row, p.col).letter).join('');
}

// Score: letter values, gold tiles doubled, a length bonus, then a streak bonus.
export function scoreWord(tiles, path, streak) {
  let points = 0;
  for (const p of path) {
    const tile = tileAt(tiles, p.row, p.col);
    let v = CONFIG.letterValues[tile.letter] || 1;
    if (tile.gold) v *= 2;
    points += v;
  }
  const lengthBonus = path.length >= 6 ? 15 : path.length >= 5 ? 8 : path.length >= 4 ? 3 : 0;
  const streakBonus = streak * CONFIG.streakBonusPerLetter * path.length;
  return points + lengthBonus + streakBonus;
}

// Remove the spelled word's tiles; fresh letters rise from below to refill.
export function clearWord(tiles, path) {
  const gone = new Set(path.map((p) => p.row * CONFIG.cols + p.col));
  const kept = tiles.filter((_, i) => !gone.has(i));
  const fresh = [];
  for (let i = 0; i < path.length; i++) {
    fresh.push({ letter: randomLetter(), gold: Math.random() < CONFIG.goldChance });
  }
  return [...fresh, ...kept];
}
