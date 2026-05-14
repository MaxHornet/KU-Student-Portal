const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const DATA_DIR = path.join(__dirname, 'data');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Helpers ──────────────────────────────────────────────
function readJSON(file) {
  const fp = path.join(DATA_DIR, file);
  if (!fs.existsSync(fp)) return [];
  return JSON.parse(fs.readFileSync(fp, 'utf8'));
}
function writeJSON(file, data) {
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2));
}
function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

// ── AUTH ─────────────────────────────────────────────────
app.post('/api/login', (req, res) => {
  const { rollNo, password } = req.body;
  const users = readJSON('users.json');
  const user = users.find(u => u.rollNo === rollNo && u.password === password);
  if (!user) return res.status(401).json({ success: false, message: 'Invalid Roll No or Password' });
  const { password: _, ...safe } = user;
  res.json({ success: true, user: safe });
});

// ── USERS ────────────────────────────────────────────────
app.get('/api/users/:id', (req, res) => {
  const users = readJSON('users.json');
  const user = users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ message: 'Not found' });
  const { password: _, ...safe } = user;
  res.json(safe);
});

app.put('/api/users/:id', (req, res) => {
  const users = readJSON('users.json');
  const idx = users.findIndex(u => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Not found' });
  users[idx] = { ...users[idx], ...req.body };
  writeJSON('users.json', users);
  const { password: _, ...safe } = users[idx];
  res.json({ success: true, user: safe });
});

// ── ATTENDANCE ───────────────────────────────────────────
app.get('/api/attendance/:userId', (req, res) => {
  const data = readJSON('attendance.json');
  res.json(data.filter(a => a.userId === req.params.userId));
});

app.post('/api/attendance', (req, res) => {
  const data = readJSON('attendance.json');
  const record = { id: genId(), ...req.body, createdAt: new Date().toISOString() };
  data.push(record);
  writeJSON('attendance.json', data);
  res.json({ success: true, record });
});

app.put('/api/attendance/:id', (req, res) => {
  const data = readJSON('attendance.json');
  const idx = data.findIndex(a => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Not found' });
  data[idx] = { ...data[idx], ...req.body };
  writeJSON('attendance.json', data);
  res.json({ success: true, record: data[idx] });
});

app.delete('/api/attendance/:id', (req, res) => {
  let data = readJSON('attendance.json');
  data = data.filter(a => a.id !== req.params.id);
  writeJSON('attendance.json', data);
  res.json({ success: true });
});

// ── COMPLAINTS ───────────────────────────────────────────
app.get('/api/complaints/:userId', (req, res) => {
  const data = readJSON('complaints.json');
  res.json(data.filter(c => c.userId === req.params.userId));
});

app.post('/api/complaints', (req, res) => {
  const data = readJSON('complaints.json');
  const ticketId = 'TKT-' + String(data.length + 1).padStart(4, '0');
  const record = { id: genId(), ticketId, ...req.body, status: 'Open', createdAt: new Date().toISOString() };
  data.push(record);
  writeJSON('complaints.json', data);
  res.json({ success: true, record });
});

app.put('/api/complaints/:id', (req, res) => {
  const data = readJSON('complaints.json');
  const idx = data.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Not found' });
  data[idx] = { ...data[idx], ...req.body };
  writeJSON('complaints.json', data);
  res.json({ success: true, record: data[idx] });
});

app.delete('/api/complaints/:id', (req, res) => {
  let data = readJSON('complaints.json');
  data = data.filter(c => c.id !== req.params.id);
  writeJSON('complaints.json', data);
  res.json({ success: true });
});

// ── LOST & FOUND ─────────────────────────────────────────
app.get('/api/lostfound', (req, res) => {
  res.json(readJSON('lostfound.json'));
});

app.post('/api/lostfound', (req, res) => {
  const data = readJSON('lostfound.json');
  const record = { id: genId(), ...req.body, status: 'active', createdAt: new Date().toISOString() };
  data.push(record);
  writeJSON('lostfound.json', data);
  res.json({ success: true, record });
});

app.put('/api/lostfound/:id', (req, res) => {
  const data = readJSON('lostfound.json');
  const idx = data.findIndex(i => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Not found' });
  data[idx] = { ...data[idx], ...req.body };
  writeJSON('lostfound.json', data);
  res.json({ success: true, record: data[idx] });
});

app.delete('/api/lostfound/:id', (req, res) => {
  let data = readJSON('lostfound.json');
  data = data.filter(i => i.id !== req.params.id);
  writeJSON('lostfound.json', data);
  res.json({ success: true });
});

// ── START ────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🎓  KU Student Portal — Kaziranga University`);
  console.log(`    Running at → http://localhost:${PORT}\n`);
});
