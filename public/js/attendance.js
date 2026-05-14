const user = requireAuth();
initTheme(); updateThemeIcon(document.documentElement.getAttribute('data-theme'));
populateSidebarUser(); setTopbarDate();

let records = [];

async function loadAttendance() {
  try {
    records = await API.get(`/api/attendance/${user.id}`);
    renderTable();
    updateSummary();
    populateCalcDropdown();
  } catch { showToast('Failed to load attendance', 'error'); }
}

function renderTable() {
  const tbody = document.getElementById('att-tbody');
  if (!records.length) {
    tbody.innerHTML = '<tr><td colspan="8"><div class="empty-state"><i class="fa-solid fa-calendar-xmark"></i><p>No subjects added yet. Click "Add Subject" to start.</p></div></td></tr>';
    return;
  }
  tbody.innerHTML = records.map(r => {
    const pct = r.totalClasses > 0 ? Math.round((r.presentClasses / r.totalClasses) * 100) : 0;
    const cls = pct >= 85 ? 'success' : pct >= 75 ? 'warning' : 'danger';
    const label = pct >= 85 ? 'Good' : pct >= 75 ? 'Safe' : 'Low';
    const fillCls = pct >= 85 ? 'fill-success' : pct >= 75 ? 'fill-warning' : 'fill-danger';
    // Classes needed for 75%
    let needed = '';
    if (pct < 75) {
      const x = Math.ceil((0.75 * r.totalClasses - r.presentClasses) / 0.25);
      needed = `<span class="text-danger fw-700">Attend ${x} more</span>`;
    } else {
      const canSkip = Math.floor((r.presentClasses - 0.75 * r.totalClasses) / 0.75);
      needed = `<span class="text-success">Can skip ${Math.max(0, canSkip)}</span>`;
    }
    return `<tr>
      <td><div style="font-weight:600">${r.subject}</div>
          <div class="progress-bar" style="margin-top:5px"><div class="progress-fill ${fillCls}" style="width:${pct}%"></div></div></td>
      <td><span class="badge badge-muted">${r.subjectCode || '—'}</span></td>
      <td class="text-success fw-700">${r.presentClasses}</td>
      <td>${r.totalClasses}</td>
      <td><span class="badge badge-${cls}">${pct}%</span></td>
      <td><span class="badge badge-${cls}">${label}</span></td>
      <td style="font-size:12.5px">${needed}</td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn btn-sm btn-success" onclick="openUpdateModal('${r.id}','${r.subject.replace(/'/g,"\\'")}')"><i class="fa-solid fa-plus"></i></button>
          <button class="btn btn-sm btn-outline" onclick="openEditModal('${r.id}')"><i class="fa-solid fa-pen"></i></button>
          <button class="btn btn-sm btn-danger" onclick="deleteRecord('${r.id}')"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function updateSummary() {
  const totalP = records.reduce((s, r) => s + r.presentClasses, 0);
  const totalC = records.reduce((s, r) => s + r.totalClasses, 0);
  const pct = totalC > 0 ? Math.round((totalP / totalC) * 100) : 0;
  document.getElementById('overall-pct').textContent = pct + '%';
  document.getElementById('overall-pct').className = 'att-overall ' + (pct >= 75 ? 'text-success' : 'text-danger');
  document.getElementById('sum-present').textContent = totalP;
  document.getElementById('sum-absent').textContent = totalC - totalP;
  document.getElementById('sum-total').textContent = totalC;
}

function populateCalcDropdown() {
  const sel = document.getElementById('calc-subject');
  sel.innerHTML = '<option value="">— Select —</option>' + records.map(r => `<option value="${r.id}">${r.subject}</option>`).join('');
}

// ── Modals ──────────────────────────────────────────────
function openAddModal() {
  document.getElementById('att-modal-title').textContent = 'Add Subject';
  document.getElementById('att-form').reset();
  document.getElementById('att-edit-id').value = '';
  openModal('att-modal');
}

function openEditModal(id) {
  const r = records.find(x => x.id === id);
  if (!r) return;
  document.getElementById('att-modal-title').textContent = 'Edit Subject';
  document.getElementById('att-edit-id').value = r.id;
  document.getElementById('att-subject').value = r.subject;
  document.getElementById('att-code').value = r.subjectCode || '';
  document.getElementById('att-present').value = r.presentClasses;
  document.getElementById('att-total').value = r.totalClasses;
  openModal('att-modal');
}

function openUpdateModal(id, name) {
  document.getElementById('update-subj-id').value = id;
  document.getElementById('update-subj-name').textContent = name;
  openModal('update-modal');
}

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// ── Mark class ───────────────────────────────────────────
async function markClass(status) {
  const id = document.getElementById('update-subj-id').value;
  const r = records.find(x => x.id === id);
  if (!r) return;
  const body = { totalClasses: r.totalClasses + 1, presentClasses: status === 'present' ? r.presentClasses + 1 : r.presentClasses };
  try {
    await API.put(`/api/attendance/${id}`, body);
    showToast(`Marked as ${status} for ${r.subject}`, 'success');
    closeModal('update-modal');
    loadAttendance();
  } catch { showToast('Failed to update', 'error'); }
}

// ── Form submit ──────────────────────────────────────────
document.getElementById('att-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('att-edit-id').value;
  const body = {
    userId: user.id,
    subject: document.getElementById('att-subject').value.trim(),
    subjectCode: document.getElementById('att-code').value.trim(),
    presentClasses: parseInt(document.getElementById('att-present').value) || 0,
    totalClasses: parseInt(document.getElementById('att-total').value) || 0
  };
  try {
    if (id) { await API.put(`/api/attendance/${id}`, body); showToast('Subject updated!', 'success'); }
    else { await API.post('/api/attendance', body); showToast('Subject added!', 'success'); }
    closeModal('att-modal');
    loadAttendance();
  } catch { showToast('Failed to save', 'error'); }
});

// ── Delete ────────────────────────────────────────────────
async function deleteRecord(id) {
  if (!confirm('Delete this subject record? This cannot be undone.')) return;
  try {
    await API.del(`/api/attendance/${id}`);
    showToast('Subject deleted', 'info');
    loadAttendance();
  } catch { showToast('Failed to delete', 'error'); }
}

// ── Calculator ────────────────────────────────────────────
function runCalculator() {
  const id = document.getElementById('calc-subject').value;
  const future = parseInt(document.getElementById('calc-future').value) || 0;
  const box = document.getElementById('calc-result');
  if (!id) { showToast('Please select a subject', 'info'); return; }
  const r = records.find(x => x.id === id);
  const currPct = r.totalClasses > 0 ? Math.round((r.presentClasses / r.totalClasses) * 100) : 0;
  let html = `<div>Current: <strong>${r.presentClasses}/${r.totalClasses} (${currPct}%)</strong></div>`;
  if (future > 0) {
    // if attend all future
    const allPct = Math.round(((r.presentClasses + future) / (r.totalClasses + future)) * 100);
    html += `<div style="margin-top:6px">If you attend ALL ${future} future classes → <strong class="text-success">${allPct}%</strong></div>`;
    const skipN = Math.floor(r.presentClasses / 0.75 - r.totalClasses);
    if (skipN > 0) html += `<div class="calc-result">You can safely skip up to <strong>${Math.min(skipN, future)}</strong> of the upcoming ${future} classes.</div>`;
  }
  if (currPct < 75) {
    const need = Math.ceil((0.75 * r.totalClasses - r.presentClasses) / 0.25);
    html += `<div class="calc-result">⚠️ You need to attend at least <strong>${need}</strong> consecutive classes to reach 75%.</div>`;
  } else {
    const canSkip = Math.floor((r.presentClasses - 0.75 * r.totalClasses) / 0.75);
    html += `<div class="calc-result" style="color:var(--success)">✅ You can currently skip up to <strong>${Math.max(0, canSkip)}</strong> more classes and still stay above 75%.</div>`;
  }
  box.innerHTML = html;
  box.style.display = 'block';
}

// ── Close modal on overlay click ─────────────────────────
document.querySelectorAll('.modal-overlay').forEach(el => { el.addEventListener('click', e => { if (e.target === el) el.classList.remove('open'); }); });

loadAttendance();
