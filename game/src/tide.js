// WordTide tide: the water level that rises from the bottom of the board.
// tide is measured in rows (0 = dry, 6 = the board is flooded).
import { CONFIG } from './config.js';

export function newTide() {
  return { level: 0, lastTick: Date.now() };
}

// Advance the tide by real time. Returns true when the board floods.
export function tickTide(tide) {
  const now = Date.now();
  const elapsed = (now - tide.lastTick) / 1000;
  tide.lastTick = now;
  tide.level += elapsed / CONFIG.tideRowSeconds;
  if (tide.level >= CONFIG.rows) {
    tide.level = CONFIG.rows;
    return true;
  }
  return false;
}

// A valid word pushes the tide back: one row per 3 letters.
export function pushTideBack(tide, wordLength) {
  const rows = Math.floor(wordLength / CONFIG.tidePushPerLetters);
  tide.level = Math.max(0, tide.level - rows);
  return rows;
}

// How full the tide meter is, 0 to 1.
export function tideFraction(tide) {
  return Math.min(1, Math.max(0, tide.level / CONFIG.rows));
}

export function tideLabel(tide) {
  if (tide.level < 1) return 'Calm water';
  if (tide.level < 3) return 'Tide rising…';
  if (tide.level < 5) return 'High tide — spell fast!';
  return 'FLOOD WARNING!';
}
