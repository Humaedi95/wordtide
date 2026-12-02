// WordTide main: game state, the play loop, screens and screenshot states.
// Spell words on the 6x6 grid to push back the rising tide. If the water
// reaches the top row the board floods and the round ends.
import { CONFIG } from './config.js';
import { newBoard, isWord, wordOf, scoreWord, clearWord } from './board.js';
import { newTide, tickTide, pushTideBack } from './tide.js';
import { createSelection, pickTile, undoLetter, clearSelection, findLetterTile, bindInput } from './input.js';
import { renderAll, showMessage, shakeBoard, flashValid } from './render.js';
import { shotState } from './shots.js';
import { sounds } from './audio.js';

const $ = (id) => document.getElementById(id);

const els = {
  boardWrap: $('board-wrap'),
  board: $('board'),
  cells: [],
  water: $('water'),
  meter: $('tide-meter'),
  meterFill: $('tide-fill'),
  meterLabel: $('tide-label'),
  score: $('score'),
  best: $('best'),
  streak: $('streak'),
  words: $('words'),
  word: $('current-word'),
  message: $('message'),
  startScreen: $('start-screen'),
  endScreen: $('end-screen'),
  finalScore: $('final-score'),
  finalBest: $('final-best'),
  finalWords: $('final-words'),
};

const state = {
  screen: 'start',
  tiles: newBoard(),
  sel: createSelection(),
  tide: newTide(),
  score: 0,
  best: Number(localStorage.getItem('wordtide-best') || 0),
  streak: 0,
  wordsFound: 0,
  currentWord: '',
  timer: null,
};

function buildCells() {
  for (let r = 0; r < CONFIG.rows; r++) {
    for (let c = 0; c < CONFIG.cols; c++) {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'cell';
      cell.dataset.row = String(r);
      cell.dataset.col = String(c);
      els.board.appendChild(cell);
      els.cells.push(cell);
    }
  }
}

function refreshWord() {
  state.currentWord = wordOf(state.tiles, state.sel.path);
}

function showScreen(name) {
  state.screen = name;
  els.startScreen.classList.toggle('hidden', name !== 'start');
  els.endScreen.classList.toggle('hidden', name !== 'end');
  els.boardWrap.classList.toggle('hidden', name === 'start');
  document.querySelector('.hud').classList.toggle('hidden', name === 'start');
  document.querySelector('.wordbar').classList.toggle('hidden', name === 'start');
}

function startGame() {
  state.tiles = newBoard();
  state.sel = createSelection();
  state.tide = newTide();
  state.score = 0;
  state.streak = 0;
  state.wordsFound = 0;
  state.currentWord = '';
  showScreen('play');
  renderAll(els, state);
  showMessage(els, 'Spell a word — click or type letters, Enter to submit.', 'info');
  sounds.start();
  clearInterval(state.timer);
  state.timer = setInterval(() => {
    if (state.screen !== 'play') return;
    if (tickTide(state.tide)) {
      flood();
      return;
    }
    renderAll(els, state);
  }, 250);
}

function flood() {
  clearInterval(state.timer);
  state.best = Math.max(state.best, state.score);
  localStorage.setItem('wordtide-best', String(state.best));
  els.finalScore.textContent = String(state.score);
  els.finalBest.textContent = String(state.best);
  els.finalWords.textContent = String(state.wordsFound);
  showScreen('end');
  renderAll(els, state);
  sounds.flood();
}

function submitWord() {
  if (state.screen !== 'play') return;
  const word = state.currentWord;
  if (word.length < CONFIG.minWordLength) {
    showMessage(els, `“${word || '…'}” is too short — words need ${CONFIG.minWordLength}+ letters.`, 'bad');
    shakeBoard(els);
    sounds.invalid();
    return;
  }
  if (!isWord(word)) {
    state.streak = 0;
    showMessage(els, `“${word}” is not in the WordTide dictionary — try another.`, 'bad');
    shakeBoard(els);
    sounds.invalid();
    clearSelection(state.sel);
    refreshWord();
    renderAll(els, state);
    return;
  }
  const gained = scoreWord(state.tiles, state.sel.path, state.streak);
  const rowsBack = pushTideBack(state.tide, word.length);
  state.score += gained;
  state.streak += 1;
  state.wordsFound += 1;
  state.tiles = clearWord(state.tiles, state.sel.path);
  clearSelection(state.sel);
  refreshWord();
  renderAll(els, state);
  flashValid(els);
  sounds.valid();
  showMessage(els, `✓ ${word} — +${gained} points, tide pushed back ${rowsBack} row${rowsBack === 1 ? '' : 's'}!`, 'good');
}

function onTileClick(row, col) {
  if (state.screen !== 'play') return;
  const result = pickTile(state.sel, row, col);
  if (result === 'used') { undoLetter(state.sel); }
  else if (result === 'far') {
    showMessage(els, 'Letters must touch — neighbours and diagonals count.', 'bad');
    shakeBoard(els);
    return;
  } else {
    sounds.pick();
  }
  refreshWord();
  renderAll(els, state);
}

function onTypeLetter(letter) {
  if (state.screen !== 'play') return;
  const found = findLetterTile(state.tiles, state.sel, letter);
  if (!found) {
    showMessage(els, `No “${letter}” next to your word.`, 'bad');
    return;
  }
  pickTile(state.sel, found.row, found.col);
  sounds.pick();
  refreshWord();
  renderAll(els, state);
}

// Deterministic screenshot states: ?shot=start | play | end.
function applyShot() {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot || shot === 'start') {
    showScreen('start');
    renderAll(els, state);
    return;
  }
  const preset = shotState(shot);
  if (!preset) { showScreen('start'); renderAll(els, state); return; }
  state.tiles = preset.tiles;
  state.sel = createSelection();
  state.sel.path = preset.selPath.slice();
  state.score = preset.score;
  state.best = preset.best;
  state.streak = preset.streak;
  state.wordsFound = preset.wordsFound;
  state.tide = { level: preset.tideLevel, lastTick: Date.now() };
  refreshWord();
  showScreen(preset.screen);
  renderAll(els, state);
  if (preset.message) showMessage(els, preset.message, preset.messageKind);
  if (preset.screen === 'end') {
    els.finalScore.textContent = String(preset.score);
    els.finalBest.textContent = String(preset.best);
    els.finalWords.textContent = String(preset.wordsFound);
  }
}

buildCells();
bindInput(els.board, {
  onTileClick,
  onSubmit: submitWord,
  onUndo: () => { undoLetter(state.sel); refreshWord(); renderAll(els, state); },
  onClear: () => { clearSelection(state.sel); refreshWord(); renderAll(els, state); },
  onTypeLetter,
});
$('play-btn').addEventListener('click', startGame);
$('again-btn').addEventListener('click', startGame);
$('submit-btn').addEventListener('click', submitWord);
$('clear-btn').addEventListener('click', () => { clearSelection(state.sel); refreshWord(); renderAll(els, state); });
$('how-btn').addEventListener('click', () => showScreen('start'));
applyShot();
