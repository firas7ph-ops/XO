const WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

let board    = Array(9).fill(null);
let current  = 'X';
let gameOver = false;
let scores   = { X: 0, O: 0 };

const cells    = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const scoreX   = document.getElementById('score-x');
const scoreO   = document.getElementById('score-o');
const cardX    = document.getElementById('card-x');
const cardO    = document.getElementById('card-o');

function updateActiveCard() {
  cardX.className = 'score-card' + (current === 'X' && !gameOver ? ' active-x' : '');
  cardO.className = 'score-card' + (current === 'O' && !gameOver ? ' active-o' : '');
}

function setStatus(msg, cls) {
  statusEl.textContent = msg;
  statusEl.className   = 'status ' + cls;
}

function checkWin() {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return [a, b, c];
    }
  }
  return null;
}

function handleClick(e) {
  const cell = e.currentTarget;
  const i    = +cell.dataset.i;
  if (gameOver || board[i]) return;

  board[i] = current;
  cell.classList.add('taken', current === 'X' ? 'x-cell' : 'o-cell');
  cell.innerHTML = `<span class="mark">${current === 'X' ? '✕' : '○'}</span>`;

  const win = checkWin();
  if (win) {
    gameOver = true;
    win.forEach(idx => cells[idx].classList.add('win-cell'));
    scores[current]++;
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    setStatus(`Player ${current} Wins! 🎉`, (current === 'X' ? 'x' : 'o') + ' win');
    cardX.className = 'score-card';
    cardO.className = 'score-card';
    return;
  }

  if (board.every(Boolean)) {
    gameOver = true;
    setStatus("It's a Draw! 🤝", 'draw');
    cardX.className = 'score-card';
    cardO.className = 'score-card';
    return;
  }

  current = current === 'X' ? 'O' : 'X';
  setStatus(`Player ${current}'s Turn`, current === 'X' ? 'x' : 'o');
  updateActiveCard();
}

function restart() {
  board    = Array(9).fill(null);
  gameOver = false;
  cells.forEach(c => { c.className = 'cell'; c.innerHTML = ''; });
  setStatus(`Player ${current}'s Turn`, current === 'X' ? 'x' : 'o');
  updateActiveCard();
}

function resetAll() {
  scores  = { X: 0, O: 0 };
  scoreX.textContent = 0;
  scoreO.textContent = 0;
  current = 'X';
  restart();
}

cells.forEach(c => c.addEventListener('click', handleClick));
document.getElementById('btn-restart').addEventListener('click', restart);
document.getElementById('btn-reset').addEventListener('click', resetAll);

updateActiveCard();
