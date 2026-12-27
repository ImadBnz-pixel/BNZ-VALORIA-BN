// ===== 1) إكس أو (أنت X والكمبيوتر O) =====
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board, over;
const won = p => LINES.some(l => l.every(i => board[i] === p));

function drawXO(text) {
  $('xoMsg').textContent = text;
  [...$('xo').children].forEach((b, i) => b.textContent = board[i]);
}
function newXO() { board = Array(9).fill(''); over = false; drawXO('دورك'); }
function finished(p, text) {
  if (won(p)) { over = true; drawXO(text); }
  else if (board.every(Boolean)) { over = true; drawXO('تعادل'); }
  return over;
}
function play(i) {
  if (over || board[i]) return;
  board[i] = 'X';
  if (finished('X', 'فزت!')) return;
  const free = board.map((v, n) => v ? -1 : n).filter(n => n >= 0);
  const winning = p => free.find(n => { board[n] = p; const w = won(p); board[n] = ''; return w; });
  board[winning('O') ?? winning('X') ?? free[Math.random() * free.length | 0]] = 'O';
  if (!finished('O', 'فاز الكمبيوتر')) drawXO('دورك');
}
for (let i = 0; i < 9; i++) {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'خانة ' + (i + 1));
  b.onclick = () => play(i);
  $('xo').append(b);
}
$('xoNew').onclick = newXO;
newXO();

// ===== 2) لعبة الذاكرة =====
const ICONS = ['🎮','🎧','🏆','🎲','🚀','👾'];
let open = [], moves = 0, round = 0;

function newMemory() {
  open = []; moves = 0; round++;
  $('mem').innerHTML = '';
  $('memMsg').textContent = 'طابق كل زوجين';
  const cards = [...ICONS, ...ICONS];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.random() * (i + 1) | 0;
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  cards.forEach(icon => {
    const b = document.createElement('button');
    b.textContent = '؟';
    b.onclick = () => flip(b, icon);
    $('mem').append(b);
  });
}
function flip(b, icon) {
  if (open.length === 2 || b.textContent !== '؟') return;
  b.textContent = icon;
  open.push(b);
  if (open.length < 2) return;
  moves++;
  if (open[0].textContent === open[1].textContent) {
    open = [];
    if ([...$('mem').children].every(c => c.textContent !== '؟')) $('memMsg').textContent = 'خلصتها في ' + moves + ' محاولة';
  } else {
    const r = round;
    setTimeout(() => { if (r !== round) return; open.forEach(c => c.textContent = '؟'); open = []; }, 800);
  }
}
$('memNew').onclick = newMemory;
newMemory();

// ===== 3) سرعة ردة الفعل =====
let state = 'idle', timer, start, best = Infinity;
$('react').onclick = () => {
  const b = $('react');
  if (state === 'idle') {
    state = 'wait'; b.textContent = 'انتظر...';
    timer = setTimeout(() => { state = 'go'; start = performance.now(); b.textContent = 'الآن!'; }, 1500 + Math.random() * 3000);
  } else if (state === 'wait') {
    clearTimeout(timer); state = 'idle'; b.textContent = 'بدري! حاول مرة ثانية';
  } else {
    const ms = Math.round(performance.now() - start);
    best = Math.min(best, ms); state = 'idle';
    b.textContent = ms + ' ms';
    $('best').textContent = 'أفضل نتيجة: ' + best + ' ms';
  }
};
