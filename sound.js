// ===== إعدادات الصوت =====
const MUSIC_FILE = 'music.mp3'; // تبي أغنيتك؟ حط الملف بجنب هذا واكتب اسمه، مثل 'music.mp3'
const MUSIC_VOLUME = 0.25;  // من 0 إلى 1
const CLICK_VOLUME = 0.15;  // من 0 إلى 1
// نغمات اللحن (هرتز)، غيّرها لتغيّر اللحن
const NOTES = [220, 261.6, 329.6, 392, 349.2, 329.6, 261.6, 293.7];

let ctx, loop, step = 0, playing = false;
const audio = MUSIC_FILE ? new Audio(MUSIC_FILE) : null;
if (audio) { audio.loop = true; audio.volume = MUSIC_VOLUME; }

function tone(freq, length, volume, type = 'sine') {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  const o = ctx.createOscillator(), g = ctx.createGain(), now = ctx.currentTime;
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(Math.max(volume, 0.0002), now + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, now + length);
  o.connect(g).connect(ctx.destination);
  o.start(now);
  o.stop(now + length);
}

// ===== الموسيقى =====
function nextNote() {
  const n = NOTES[step++ % NOTES.length];
  tone(n, 1.6, MUSIC_VOLUME * 0.5, 'triangle');
  if (step % 4 === 1) tone(n / 2, 2.4, MUSIC_VOLUME * 0.4);
}

const btn = document.getElementById('music');
btn.onclick = async () => {
  playing = !playing;
  clearInterval(loop);
  if (audio) {
    if (playing) {
      try { await audio.play(); } catch { playing = false; }
    } else audio.pause();
  } else if (playing) {
    nextNote();
    loop = setInterval(nextNote, 700);
  }
  btn.textContent = playing ? '🔊 STOP' : '🎵 CONTINUE';
  btn.setAttribute('aria-pressed', playing);
};

// ===== مؤثر الضغط =====
document.addEventListener('click', e => {
  if (e.target.closest('button, a, summary')) tone(620, 0.09, CLICK_VOLUME);
});

// ===== تشغيل الموسيقى مع أول ضغطة في الموقع =====
// المتصفحات تمنع الصوت قبل ما الزائر يضغط
function autoStart(e) {
  document.removeEventListener('click', autoStart);
  if (!playing && !e.target.closest('#music, a')) btn.onclick();
}
document.addEventListener('click', autoStart);
