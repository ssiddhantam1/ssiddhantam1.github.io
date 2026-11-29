const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Rotating typed phrase in the hero
const typed = document.getElementById('typed');
const phrases = ['AI agents', 'RAG assistants', 'LLM evaluation tools', 'data pipelines'];
if (!still) {
  let p = 0, n = phrases[0].length, step = -1;
  (function type() {
    n += step;
    typed.textContent = phrases[p].slice(0, n);
    let wait = step > 0 ? 80 : 40;
    if (step > 0 && n === phrases[p].length) { step = -1; wait = 1600; }
    else if (n === 0) { step = 1; p = (p + 1) % phrases.length; }
    setTimeout(type, wait);
  })();
}

// Question chips
const answer = document.getElementById('answer');
const chips = document.querySelectorAll('.chips button');
let timer;
chips.forEach(button => button.addEventListener('click', () => {
  chips.forEach(b => b.setAttribute('aria-pressed', b === button));
  clearInterval(timer);
  const text = button.dataset.a;
  if (still) { answer.textContent = text; return; }
  const words = text.split(' ');
  let i = 0;
  answer.textContent = '';
  timer = setInterval(() => {
    answer.textContent = words.slice(0, ++i).join(' ');
    if (i === words.length) clearInterval(timer);
  }, 45);
}));

// Fade sections in and count up the highlight numbers
function countUp(el) {
  const end = Number(el.dataset.count), start = performance.now();
  requestAnimationFrame(function tick(now) {
    const t = Math.min(Math.max((now - start) / 1200, 0), 1);
    el.textContent = Math.round(end * t).toLocaleString('en-US');
    if (t < 1) requestAnimationFrame(tick);
  });
}
const watcher = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('show');
  if (!still) entry.target.querySelectorAll('[data-count]').forEach(countUp);
  watcher.unobserve(entry.target);
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => watcher.observe(el));

// Moving network of dots behind the hero; lines follow the pointer
const canvas = document.getElementById('net');
const ctx = canvas.getContext('2d');
let w, h, dots, mouse = null;
function resize() {
  w = canvas.width = canvas.clientWidth;
  h = canvas.height = canvas.clientHeight;
  dots = Array.from({ length: Math.min(80, Math.floor(w / 16)) }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    dx: (Math.random() - 0.5) * 0.5, dy: (Math.random() - 0.5) * 0.5
  }));
}
function line(a, b, reach) {
  const d = Math.hypot(a.x - b.x, a.y - b.y);
  if (d > reach) return;
  ctx.strokeStyle = `rgba(124,92,255,${1 - d / reach})`;
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  dots.forEach((d, i) => {
    if (!still) {
      d.x += d.dx; d.y += d.dy;
      if (d.x < 0 || d.x > w) d.dx *= -1;
      if (d.y < 0 || d.y > h) d.dy *= -1;
    }
    ctx.fillStyle = '#35e0c2';
    ctx.beginPath(); ctx.arc(d.x, d.y, 2, 0, Math.PI * 2); ctx.fill();
    for (let j = i + 1; j < dots.length; j++) line(d, dots[j], 120);
    if (mouse) line(d, mouse, 180);
  });
  if (!still) requestAnimationFrame(draw);
}
addEventListener('resize', () => { resize(); if (still) draw(); });
canvas.parentElement.addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect();
  mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
});
canvas.parentElement.addEventListener('pointerleave', () => mouse = null);
resize(); draw();
