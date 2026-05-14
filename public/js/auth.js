// ── Session helpers ───────────────────────────────────────
function getUser() {
  try { return JSON.parse(sessionStorage.getItem('nu-user')); } catch { return null; }
}
function setUser(user) {
  sessionStorage.setItem('nu-user', JSON.stringify(user));
}
function logout() {
  sessionStorage.removeItem('nu-user');
  window.location.href = '/index.html';
}
function requireAuth() {
  if (!getUser()) { window.location.href = '/index.html'; return null; }
  return getUser();
}

// ── Populate sidebar user info ────────────────────────────
function populateSidebarUser() {
  const user = getUser();
  if (!user) return;
  const initials = user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const av = document.getElementById('sidebar-avatar');
  const nm = document.getElementById('sidebar-name');
  const rl = document.getElementById('sidebar-roll');
  if (av) av.textContent = initials;
  if (nm) nm.textContent = user.name;
  if (rl) rl.textContent = user.rollNo;
}

// ── Mark active nav item ──────────────────────────────────
function markActiveNav() {
  const page = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item').forEach(el => {
    if (el.getAttribute('href') === page) el.classList.add('active');
  });
}
