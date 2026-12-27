// ===== إعدادات سهلة التعديل =====
const INVITE = 'https://discord.gg/CjMySypRx';
const BG_LOGOS = 18; // عدد الشعارات في الخلفية

const $ = id => document.getElementById(id);
$('l2').src = 'logo.png';

// ===== خلفية الشعارات =====
for (let i = 0; i < BG_LOGOS; i++) {
  const img = document.createElement('img');
  img.src = 'logo.png';
  img.alt = '';
  img.style.cssText = `width:${50 + Math.random() * 110}px; left:${(i % 3) * 33 + Math.random() * 25}%; top:${Math.floor(i / 3) * 100 / Math.ceil(BG_LOGOS / 3)}%; animation-delay:-${Math.random() * 12}s`;
  $('bg').append(img);
}

// ===== حركة ظهور البانلات =====
const seen = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); seen.unobserve(e.target); }
}));
document.querySelectorAll('.t, .pick, .person').forEach(el => seen.observe(el));

// ===== نسخ الرابط =====
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(INVITE); $('msg').textContent = 'تم نسخ الرابط'; }
  catch { $('msg').textContent = 'انسخه يدوياً: ' + INVITE; }
};

// ===== وش نلعب اليوم =====
$('spin').onclick = () => {
  const list = $('list').value.split('\n').map(s => s.trim()).filter(Boolean);
  $('res').textContent = list.length ? list[Math.random() * list.length | 0] : 'اكتب لعبة أولاً';
};
