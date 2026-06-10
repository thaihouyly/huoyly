/* ============================================================
   script.js — Vogue Coming Soon
   ============================================================ */

// ── Countdown Target: 14d 20h 18m 50s from page load ────────
const target = new Date();
target.setDate(target.getDate() + 14);
target.setHours(target.getHours() + 20);
target.setMinutes(target.getMinutes() + 18);
target.setSeconds(target.getSeconds() + 50);

// ── Helper: zero-pad single digits ──────────────────────────
function pad(n) {
  return String(n).padStart(2, '0');
}

// ── Update countdown display every second ───────────────────
function tick() {
  const now  = new Date();
  const diff = Math.max(0, target - now);

  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000)  / 60000);
  const seconds = Math.floor((diff % 60000)    / 1000);

  document.getElementById('days').textContent    = pad(days);
  document.getElementById('hours').textContent   = pad(hours);
  document.getElementById('minutes').textContent = pad(minutes);
  document.getElementById('seconds').textContent = pad(seconds);
}

tick();
setInterval(tick, 1000);

// ── Toast helper ─────────────────────────────────────────────
function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Email validation & notify handler ────────────────────────
function handleNotify() {
  const input   = document.getElementById('emailInput');
  const email   = input.value.trim();
  const isValid = /\S+@\S+\.\S+/.test(email);

  if (!email || !isValid) {
    input.focus();
    return;
  }

  showToast();
  input.value = '';
}

// ── Event listeners ──────────────────────────────────────────
document.getElementById('notifyBtn').addEventListener('click', handleNotify);

document.getElementById('emailInput').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') handleNotify();
});
