// ── Mobile sidebar drawer ─────────────────────────────────
function initMobileNav() {
  const sidebar   = document.querySelector('.sidebar');
  const overlay   = document.getElementById('sidebar-overlay');
  const hamburger = document.getElementById('hamburger');
  if (!sidebar || !overlay) return;

  function open()  { sidebar.classList.add('mobile-open');    overlay.classList.add('show'); document.body.style.overflow = 'hidden'; }
  function close() { sidebar.classList.remove('mobile-open'); overlay.classList.remove('show'); document.body.style.overflow = ''; }

  hamburger?.addEventListener('click', () => sidebar.classList.contains('mobile-open') ? close() : open());
  overlay.addEventListener('click', close);

  // Auto-close when a nav link is tapped
  document.querySelectorAll('.nav-item').forEach(item => item.addEventListener('click', () => { if (window.innerWidth <= 820) close(); }));
}

document.addEventListener('DOMContentLoaded', initMobileNav);
