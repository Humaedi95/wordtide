// WordTide input: click/tap and keyboard play on the 6x6 grid.
// Click a tile adjacent (diagonals count) to the last picked tile; each tile
// once per word. Typing a letter picks a matching adjacent tile. Enter
// submits, Backspace undoes one letter, Esc clears the word.
import { CONFIG } from './config.js';
import { isAdjacent, tileAt } from './board.js';

export function createSelection() {
  return { path: [] };
}

export function selectionHas(sel, row, col) {
  return sel.path.some((p) => p.row === row && p.col === col);
}

export function selectionIndex(sel, row, col) {
  return sel.path.findIndex((p) => p.row === row && p.col === col);
}

// Try to add a tile to the word. Returns 'ok', 'used' or 'far'.
export function pickTile(sel, row, col) {
  if (selectionHas(sel, row, col)) return 'used';
  const last = sel.path[sel.path.length - 1];
  if (last && !isAdjacent(last, { row, col })) return 'far';
  sel.path.push({ row, col });
  return 'ok';
}

export function undoLetter(sel) {
  sel.path.pop();
}

export function clearSelection(sel) {
  sel.path.length = 0;
}

// Find a tile holding `letter` that can legally extend the current word:
// adjacent to the last pick, or anywhere when nothing is picked yet.
export function findLetterTile(tiles, sel, letter) {
  const last = sel.path[sel.path.length - 1];
  for (let r = 0; r < CONFIG.rows; r++) {
    for (let c = 0; c < CONFIG.cols; c++) {
      if (selectionHas(sel, r, c)) continue;
      if (tileAt(tiles, r, c).letter !== letter) continue;
      if (!last || isAdjacent(last, { row: r, col: c })) return { row: r, col: c };
    }
  }
  return null;
}

// Wire mouse clicks and keyboard to the game's callbacks.
export function bindInput(el, hooks) {
  el.addEventListener('click', (ev) => {
    const tile = ev.target.closest('[data-row]');
    if (!tile) return;
    hooks.onTileClick(Number(tile.dataset.row), Number(tile.dataset.col));
  });
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') { hooks.onSubmit(); ev.preventDefault(); }
    else if (ev.key === 'Backspace') { hooks.onUndo(); ev.preventDefault(); }
    else if (ev.key === 'Escape') { hooks.onClear(); }
    else if (/^[a-zA-Z]$/.test(ev.key)) { hooks.onTypeLetter(ev.key.toUpperCase()); }
  });
}
