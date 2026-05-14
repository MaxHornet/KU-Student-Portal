const user = requireAuth();
initTheme(); updateThemeIcon(document.documentElement.getAttribute('data-theme'));
populateSidebarUser(); setTopbarDate();

let items = [];
let currentFilter = 'all';

const catIcons = { Books:'fa-book', Electronics:'fa-microchip', Accessories:'fa-wallet', Bags:'fa-bag-shopping', 'ID Card':'fa-id-card', Clothing:'fa-shirt', Other:'fa-box' };
const catColors = { Books:'info', Electronics:'warning', Accessories:'gold', Bags:'success', 'ID Card':'danger', Clothing:'muted', Other:'muted' };

async function loadItems() {
  try {
    items = await API.get('/api/lostfound');
    items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    renderItems();
  } catch { showToast('Failed to load items', 'error'); }
}

function setFilter(f, el) {
  currentFilter = f;
  document.querySelectorAll('.lf-tab').forEach(t => t.className = 'lf-tab');
  el.classList.add(f === 'lost' ? 'active-lost' : f === 'found' ? 'active-found' : 'active-lost');
  renderItems();
}

function renderItems() {
  const search = document.getElementById('lf-search').value.toLowerCase();
  const cat    = document.getElementById('lf-cat').value;

  let filtered = items.filter(i => {
    if (currentFilter === 'lost')  return i.type === 'lost';
    if (currentFilter === 'found') return i.type === 'found';
    if (currentFilter === 'mine')  return i.userId === user.id;
    return true;
  }).filter(i => {
    const matchSearch = !search || i.itemName.toLowerCase().includes(search) || i.location.toLowerCase().includes(search) || i.description.toLowerCase().includes(search);
    const matchCat    = !cat || i.category === cat;
    return matchSearch && matchCat;
  });

  const grid = document.getElementById('items-grid');
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><i class="fa-solid fa-inbox"></i><p>No items found. Be the first to report!</p></div>';
    return;
  }

  grid.innerHTML = filtered.map(i => {
    const isLost   = i.type === 'lost';
    const isMine   = i.userId === user.id;
    const isClaimed = i.status === 'claimed';
    const icon    = catIcons[i.category] || 'fa-box';
    const bgColor = isLost ? 'rgba(239,68,68,.12)' : 'rgba(34,197,94,.12)';
    const color   = isLost ? 'var(--danger)' : 'var(--success)';
    return `<div class="item-card ${isClaimed ? 'opacity:0.6' : ''}">
      <div class="item-card-top">
        <div class="item-icon" style="background:${bgColor};color:${color}"><i class="fa-solid ${icon}"></i></div>
        <div style="flex:1">
          <div class="item-name">${i.itemName}</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <span class="badge ${isLost ? 'badge-danger' : 'badge-success'}">${isLost ? '🔴 Lost' : '🟢 Found'}</span>
            <span class="badge badge-muted">${i.category}</span>
            ${isClaimed ? '<span class="badge badge-success">Claimed</span>' : ''}
          </div>
        </div>
      </div>
      <div class="item-desc">${i.description}</div>
      <div class="item-meta">
        <span><i class="fa-solid fa-location-dot"></i> ${i.location}</span>
        <span><i class="fa-solid fa-calendar"></i> ${i.date || fmtDate(i.createdAt)}</span>
        <span><i class="fa-solid fa-user"></i> ${i.reportedBy || 'Anonymous'}</span>
      </div>
      <div class="item-actions">
        <a class="btn btn-sm btn-outline" href="tel:${i.contact}"><i class="fa-solid fa-phone"></i> ${i.contact}</a>
        ${isMine && !isClaimed ? `<button class="btn btn-sm btn-success" onclick="markClaimed('${i.id}')"><i class="fa-solid fa-check"></i> Mark Claimed</button>` : ''}
        ${isMine ? `<button class="btn btn-sm btn-danger" onclick="deleteItem('${i.id}')"><i class="fa-solid fa-trash"></i></button>` : ''}
      </div>
    </div>`;
  }).join('');
}

function openItemModal(type) {
  document.getElementById('item-type').value = type;
  document.getElementById('item-modal-title').textContent = type === 'lost' ? 'Report Lost Item' : 'Report Found Item';
  document.getElementById('item-submit-btn').className = `btn ${type === 'lost' ? 'btn-danger' : 'btn-success'}`;
  document.getElementById('item-submit-btn').innerHTML = `<i class="fa-solid fa-paper-plane"></i> Post ${type === 'lost' ? 'Lost' : 'Found'}`;
  document.getElementById('item-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('item-form').reset();
  document.getElementById('item-type').value = type;
  document.getElementById('item-date').value = new Date().toISOString().split('T')[0];
  openModal('item-modal');
}

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

document.getElementById('item-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    userId: user.id,
    type: document.getElementById('item-type').value,
    itemName: document.getElementById('item-name').value.trim(),
    category: document.getElementById('item-cat').value,
    description: document.getElementById('item-desc').value.trim(),
    location: document.getElementById('item-location').value.trim(),
    date: document.getElementById('item-date').value,
    contact: document.getElementById('item-contact').value.trim(),
    reportedBy: user.name
  };
  try {
    await API.post('/api/lostfound', body);
    showToast('Item posted successfully!', 'success');
    closeModal('item-modal');
    loadItems();
  } catch { showToast('Failed to post', 'error'); }
});

async function markClaimed(id) {
  if (!confirm('Mark this item as claimed/resolved?')) return;
  try {
    await API.put(`/api/lostfound/${id}`, { status: 'claimed' });
    showToast('Marked as claimed!', 'success');
    loadItems();
  } catch { showToast('Failed to update', 'error'); }
}

async function deleteItem(id) {
  if (!confirm('Delete this posting?')) return;
  try {
    await API.del(`/api/lostfound/${id}`);
    showToast('Posting deleted', 'info');
    loadItems();
  } catch { showToast('Failed to delete', 'error'); }
}

document.querySelectorAll('.modal-overlay').forEach(el => { el.addEventListener('click', e => { if (e.target === el) el.classList.remove('open'); }); });
loadItems();
