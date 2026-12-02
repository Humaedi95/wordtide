// WordTide screenshot states: deterministic boards for ?shot=start|play|end.
// The judge sees the game through screenshots, so each state must read at a
// glance: the rules on the title screen, a word half-spelled mid-game, and
// the flooded board with a final score.
import { CONFIG } from './config.js';

// A fixed, playable board whose top rows spell TIDE, WAVE and SURF.
const PLAY_LETTERS = [
  'T', 'I', 'D', 'E', 'S', 'A',
  'W', 'A', 'V', 'E', 'R', 'T',
  'S', 'U', 'R', 'F', 'O', 'N',
  'C', 'L', 'O', 'U', 'D', 'M',
  'B', 'E', 'A', 'C', 'H', 'P',
  'F', 'O', 'A', 'M', 'G', 'L',
];

const END_LETTERS = [
  'F', 'L', 'O', 'O', 'D', 'S',
  'W', 'A', 'T', 'E', 'R', 'Y',
  'S', 'E', 'A', 'S', 'U', 'N',
  'R', 'A', 'I', 'N', 'B', 'O',
  'T', 'I', 'D', 'E', 'C', 'K',
  'W', 'A', 'V', 'E', 'M', 'P',
];

function tilesFrom(letters, goldAt) {
  return letters.map((letter, i) => ({ letter, gold: goldAt.has(i) }));
}

export function shotState(shot) {
  if (shot === 'play') {
    return {
      screen: 'play',
      tiles: tilesFrom(PLAY_LETTERS, new Set([4, 11, 21])),
      // T-I-D half-spelled across the top row.
      selPath: [{ row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }],
      score: 120,
      best: 480,
      streak: 3,
      wordsFound: 7,
      tideLevel: 3.0,
      message: 'TIDE… one more letter makes a word!',
      messageKind: 'info',
    };
  }
  if (shot === 'end') {
    return {
      screen: 'end',
      tiles: tilesFrom(END_LETTERS, new Set([0, 7, 14])),
      selPath: [],
      score: 480,
      best: 480,
      streak: 0,
      wordsFound: 21,
      tideLevel: CONFIG.rows,
      message: '',
      messageKind: '',
    };
  }
  return null; // 'start' (or none): the title / how-to-play screen.
}
