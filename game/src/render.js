// WordTide render: draws the board, the tide overlay, the score HUD and
// the feedback line. The board is plain DOM so every tile stays readable.
import { CONFIG } from './config.js';
import { tileAt } from './board.js';
import { tideFraction, tideLabel } from './tide.js';
import { selectionIndex } from './input.js';

export function renderAll(els, state) {
  renderBoard(els, state);
  renderHud(els, state);
  renderTide(els, state);
  renderWordBar(els, state);
}

export function renderBoard(els, state) {
  const { tiles, sel } = state;
  for (let r = 0; r < CONFIG.rows; r++) {
    for (let c = 0; c < CONFIG.cols; c++) {
      const cell = els.cells[r * CONFIG.cols + c];
      const tile = tileAt(tiles, r, c);
      cell.textContent = tile.letter;
      cell.classList.toggle('gold', tile.gold);
      const idx = selectionIndex(sel, r, c);
      cell.classList.toggle('picked', idx >= 0);
      cell.dataset.order = idx >= 0 ? String(idx + 1) : '';
      if (idx >= 0) cell.setAttribute('aria-label', `${tile.letter}, letter ${idx + 1} of your word`);
      else cell.setAttribute('aria-label', `Letter ${tile.letter}${tile.gold ? ', gold foam, double points' : ''}`);
    }
  }
}

export function renderHud(els, state) {
  els.score.textContent = String(state.score);
  els.best.textContent = String(state.best);
  els.streak.textContent = state.streak > 1 ? `🔥 ${state.streak} in a row` : '';
  els.words.textContent = String(state.wordsFound);
}

export function renderTide(els, state) {
  const frac = tideFraction(state.tide);
  els.water.style.height = `${(frac * 100).toFixed(1)}%`;
  els.meterFill.style.width = `${(frac * 100).toFixed(1)}%`;
  els.meterLabel.textContent = tideLabel(state.tide);
  els.meter.classList.toggle('danger', frac >= 0.66);
}

export function renderWordBar(els, state) {
  els.word.textContent = state.currentWord || '— pick letters —';
  els.word.classList.toggle('empty', !state.currentWord);
}

export function showMessage(els, text, kind) {
  els.message.textContent = text;
  els.message.className = `message ${kind || ''}`;
}

export function shakeBoard(els) {
  els.boardWrap.classList.remove('shake');
  void els.boardWrap.offsetWidth;
  els.boardWrap.classList.add('shake');
}

export function flashValid(els) {
  els.boardWrap.classList.remove('flash');
  void els.boardWrap.offsetWidth;
  els.boardWrap.classList.add('flash');
}
