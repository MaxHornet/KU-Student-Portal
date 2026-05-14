const user = requireAuth();
initTheme(); updateThemeIcon(document.documentElement.getAttribute('data-theme'));
populateSidebarUser(); setTopbarDate();

// Greeting
const hr = new Date().getHours();
document.getElementById('greeting-word').textContent = hr < 12 ? 'Morning' : hr < 17 ? 'Afternoon' : 'Evening';

// Welcome banner
document.getElementById('user-name').textContent = user.name.split(' ')[0];
document.getElementById('user-info-line').textContent = `${user.branch} • ${user.year}`;
document.getElementById('semester-badge').textContent = user.semester;

async function loadDashboard() {
  try {
    // Attendance stats
    const att = await API.get(`/api/attendance/${user.id}`);
    if (att.length) {
      const totalP = att.reduce((s, a) => s + a.presentClasses, 0);
      const totalC = att.reduce((s, a) => s + a.totalClasses, 0);
      const pct = Math.round((totalP / totalC) * 100);
      document.getElementById('stat-attendance').textContent = pct + '%';
      document.getElementById('stat-att-sub').textContent = `${totalP} present / ${totalC} total`;
      document.getElementById('stat-subjects').textContent = att.length;

      // Attendance summary cards
      const html = att.map(a => {
        const p = Math.round((a.presentClasses / a.totalClasses) * 100);
        const cls = p >= 85 ? 'success' : p >= 75 ? 'warning' : 'danger';
        const fillCls = p >= 85 ? 'fill-success' : p >= 75 ? 'fill-warning' : 'fill-danger';
        return `<div style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;margin-bottom:5px">
            <span style="font-size:13px;font-weight:600">${a.subject}</span>
            <span class="badge badge-${cls}">${p}%</span>
          </div>
          <div class="progress-bar"><div class="progress-fill ${fillCls}" style="width:${p}%"></div></div>
          <div style="font-size:11px;color:var(--text-3);margin-top:3px">${a.presentClasses}/${a.totalClasses} classes</div>
        </div>`;
      }).join('');
      document.getElementById('att-summary').innerHTML = html;
    } else {
      document.getElementById('stat-attendance').textContent = 'N/A';
      document.getElementById('att-summary').innerHTML = '<div class="empty-state"><i class="fa-solid fa-calendar-xmark"></i><p>No attendance data yet.</p></div>';
    }

    // Complaints
    const comp = await API.get(`/api/complaints/${user.id}`);
    const active = comp.filter(c => c.status !== 'Resolved').length;
    document.getElementById('stat-complaints').textContent = active;

    // Lost & Found
    const lf = await API.get('/api/lostfound');
    const myLost = lf.filter(i => i.userId === user.id && i.type === 'lost').length;
    document.getElementById('stat-lost').textContent = myLost;
  } catch (e) {
    showToast('Failed to load dashboard data', 'error');
  }
}

loadDashboard();
