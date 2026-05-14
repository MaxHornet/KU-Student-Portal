const user = requireAuth();
initTheme(); updateThemeIcon(document.documentElement.getAttribute('data-theme'));
populateSidebarUser(); setTopbarDate();

function populateProfile(u) {
  const initials = u.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  document.getElementById('profile-avatar').textContent = initials;
  document.getElementById('p-name').textContent = u.name;
  document.getElementById('p-branch').textContent = u.branch;
  document.getElementById('p-year').textContent = u.year;
  document.getElementById('p-sem').textContent = u.semester;
  document.getElementById('p-roll').textContent = u.rollNo;
  document.getElementById('view-name').textContent = u.name;
  document.getElementById('view-roll').textContent = u.rollNo;
  document.getElementById('view-email').textContent = u.email || '—';
  document.getElementById('view-phone').textContent = u.phone || '—';
  document.getElementById('view-dob').textContent = u.dob ? fmtDate(u.dob + 'T00:00:00') : '—';
  document.getElementById('view-hostel').textContent = u.hostel || '—';
  document.getElementById('dz-name').textContent = u.name;
}

async function loadProfile() {
  try {
    const u = await API.get(`/api/users/${user.id}`);
    populateProfile(u);
    setUser(u); // update session
  } catch { populateProfile(user); }
}

function openEditModal() {
  const u = getUser();
  document.getElementById('e-name').value    = u.name || '';
  document.getElementById('e-email').value   = u.email || '';
  document.getElementById('e-phone').value   = u.phone || '';
  document.getElementById('e-dob').value     = u.dob || '';
  document.getElementById('e-hostel').value  = u.hostel || '';
  openModal('edit-modal');
}

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

document.getElementById('edit-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    name:    document.getElementById('e-name').value.trim(),
    email:   document.getElementById('e-email').value.trim(),
    phone:   document.getElementById('e-phone').value.trim(),
    dob:     document.getElementById('e-dob').value,
    hostel:  document.getElementById('e-hostel').value.trim()
  };
  try {
    const res = await API.put(`/api/users/${user.id}`, body);
    setUser({ ...user, ...res.user });
    populateProfile(res.user);
    populateSidebarUser();
    showToast('Profile updated successfully!', 'success');
    closeModal('edit-modal');
  } catch { showToast('Failed to update profile', 'error'); }
});

document.getElementById('pwd-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const curr    = document.getElementById('pwd-current').value;
  const newPwd  = document.getElementById('pwd-new').value;
  const confirm = document.getElementById('pwd-confirm').value;

  if (newPwd !== confirm) { showToast('New passwords do not match!', 'error'); return; }
  if (newPwd.length < 6)  { showToast('Password must be at least 6 characters', 'error'); return; }

  // Verify current password via login endpoint
  try {
    const check = await API.post('/api/login', { rollNo: user.rollNo, password: curr });
    if (!check.success) { showToast('Current password is incorrect', 'error'); return; }
    await API.put(`/api/users/${user.id}`, { password: newPwd });
    showToast('Password changed successfully!', 'success');
    document.getElementById('pwd-form').reset();
  } catch { showToast('Current password is incorrect', 'error'); }
});

document.querySelectorAll('.modal-overlay').forEach(el => { el.addEventListener('click', e => { if (e.target === el) el.classList.remove('open'); }); });
loadProfile();
