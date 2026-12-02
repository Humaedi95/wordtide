// WordTide configuration: board size, tide speed, scoring and letter values.
// All tuning lives here so the other modules stay small and single-purpose.
export const CONFIG = {
  rows: 6,
  cols: 6,
  // The tide climbs one full row every 14 seconds of play.
  tideRowSeconds: 14,
  // A valid word pushes the tide back one row per 3 letters.
  tidePushPerLetters: 3,
  // A word needs at least 3 letters.
  minWordLength: 3,
  maxWordLength: 8,
  // About 1 in 7 tiles is a gold foam letter worth double points.
  goldChance: 0.15,
  // Streak bonus: +2 points per word in the current streak, per letter.
  streakBonusPerLetter: 2,
  // Letter values, Scrabble-style, tuned for a 6x6 rising board.
  letterValues: {
    A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5,
    L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4,
    W: 4, X: 8, Y: 4, Z: 10,
  },
};

// Frequency-weighted bag used to deal fresh letters onto the board.
export const LETTER_BAG =
  'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ';
