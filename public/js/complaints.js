const user = requireAuth();
initTheme(); updateThemeIcon(document.documentElement.getAttribute('data-theme'));
populateSidebarUser(); setTopbarDate();

let complaints = [];
const priorityColor = { Low:'info', Medium:'warning', High:'danger', Urgent:'danger' };
const statusColor   = { Open:'info', 'In Progress':'warning', Resolved:'success' };

async function loadComplaints() {
  try {
    complaints = await API.get(`/api/complaints/${user.id}`);
    complaints.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    renderComplaints();
  } catch { showToast('Failed to load complaints', 'error'); }
}

function renderComplaints() {
  const search = document.getElementById('search-input').value.toLowerCase();
  const status = document.getElementById('filter-status').value;
  const cat    = document.getElementById('filter-cat').value;

  let filtered = complaints.filter(c => {
    const matchSearch = !search || c.subject.toLowerCase().includes(search) || c.description.toLowerCase().includes(search);
    const matchStatus = !status || c.status === status;
    const matchCat    = !cat    || c.category === cat;
    return matchSearch && matchStatus && matchCat;
  });

  const el = document.getElementById('complaints-list');
  if (!filtered.length) {
    el.innerHTML = '<div class="empty-state"><i class="fa-solid fa-inbox"></i><p>No complaints found. Click "+ New Complaint" to file one.</p></div>';
    return;
  }

  el.innerHTML = filtered.map(c => `
    <div class="card" style="margin-bottom:14px;cursor:pointer" onclick="viewComplaint('${c.id}')">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div style="flex:1">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
            <span class="badge badge-muted">${c.ticketId}</span>
            <span class="badge badge-${statusColor[c.status]||'muted'}">${c.status}</span>
            <span class="badge badge-${priorityColor[c.priority]||'muted'}">${c.priority}</span>
            <span class="badge badge-gold">${c.category}</span>
            ${c.anonymous ? '<span class="badge badge-muted"><i class="fa-solid fa-user-secret"></i> Anonymous</span>' : ''}
          </div>
          <div style="font-weight:700;font-size:14.5px;margin-bottom:4px">${c.subject}</div>
          <div style="font-size:13px;color:var(--text-2);line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${c.description}</div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div class="text-sm text-muted">${fmtDate(c.createdAt)}</div>
          <div style="display:flex;gap:6px;margin-top:8px;justify-content:flex-end" onclick="event.stopPropagation()">
            ${c.status !== 'Resolved' ? `<button class="btn btn-sm btn-success" onclick="changeStatus('${c.id}','Resolved')"><i class="fa-solid fa-check"></i></button>` : ''}
            <button class="btn btn-sm btn-danger" onclick="deleteComplaint('${c.id}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function viewComplaint(id) {
  const c = complaints.find(x => x.id === id);
  if (!c) return;
  document.getElementById('view-content').innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px">
      <span class="badge badge-muted">${c.ticketId}</span>
      <span class="badge badge-${statusColor[c.status]||'muted'}">${c.status}</span>
      <span class="badge badge-${priorityColor[c.priority]||'muted'}">${c.priority} Priority</span>
      <span class="badge badge-gold">${c.category}</span>
    </div>
    <h3 style="font-size:16px;font-weight:700;margin-bottom:10px">${c.subject}</h3>
    <p style="font-size:13.5px;color:var(--text-2);line-height:1.7;margin-bottom:16px">${c.description}</p>
    <div class="divider"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12.5px;color:var(--text-2)">
      <div><strong>Filed:</strong> ${fmtDate(c.createdAt)}</div>
      <div><strong>Anonymous:</strong> ${c.anonymous ? 'Yes' : 'No'}</div>
      <div><strong>Status:</strong> ${c.status}</div>
    </div>
    <div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap">
      ${c.status === 'Open' ? `<button class="btn btn-outline btn-sm" onclick="changeStatus('${c.id}','In Progress');closeModal('view-modal')">Mark In Progress</button>` : ''}
      ${c.status !== 'Resolved' ? `<button class="btn btn-success btn-sm" onclick="changeStatus('${c.id}','Resolved');closeModal('view-modal')"><i class="fa-solid fa-check"></i> Resolve</button>` : ''}
      <button class="btn btn-danger btn-sm" onclick="deleteComplaint('${c.id}');closeModal('view-modal')"><i class="fa-solid fa-trash"></i> Delete</button>
    </div>`;
  openModal('view-modal');
}

function openNewModal() { document.getElementById('complaint-form').reset(); openModal('complaint-modal'); }
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

document.getElementById('complaint-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    userId: user.id,
    category: document.getElementById('c-category').value,
    priority: document.getElementById('c-priority').value,
    subject: document.getElementById('c-subject').value.trim(),
    description: document.getElementById('c-desc').value.trim(),
    anonymous: document.getElementById('c-anon').checked
  };
  try {
    const res = await API.post('/api/complaints', body);
    showToast(`Complaint filed! Ticket: ${res.record.ticketId}`, 'success');
    closeModal('complaint-modal');
    loadComplaints();
  } catch { showToast('Failed to submit', 'error'); }
});

async function changeStatus(id, status) {
  try {
    await API.put(`/api/complaints/${id}`, { status });
    showToast(`Status updated to "${status}"`, 'success');
    loadComplaints();
  } catch { showToast('Failed to update', 'error'); }
}

async function deleteComplaint(id) {
  if (!confirm('Delete this complaint permanently?')) return;
  try {
    await API.del(`/api/complaints/${id}`);
    showToast('Complaint deleted', 'info');
    loadComplaints();
  } catch { showToast('Failed to delete', 'error'); }
}

document.querySelectorAll('.modal-overlay').forEach(el => { el.addEventListener('click', e => { if (e.target === el) el.classList.remove('open'); }); });
loadComplaints();
