# 🎓 KU Student Portal
### Kaziranga University — Student Management Web Portal

A fully functional, modern student portal built for Kaziranga University students to manage attendance, raise complaints, find lost items, and more — all from one place.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the server
node server.js

# 3. Open in browser
http://localhost:3000
```

**Demo Login**
| Roll No | Password |
|---|---|
| `NU2024001` | `student123` |
| `NU2024002` | `student123` |

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| **Runtime** | Node.js |
| **Backend** | Express.js (REST API) |
| **Database** | JSON flat files (`data/*.json`) via `fs` module |
| **Frontend** | Vanilla HTML5 + CSS3 + JavaScript (ES6+) |
| **Icons** | Font Awesome 6 CDN |
| **Fonts** | Google Fonts — Inter + Poppins |
| **Styling** | Custom CSS with CSS Variables (no frameworks) |

---

## 🗂️ Project Structure

```
ThursdayProject/
│
├── server.js                   ← Express REST API server
├── package.json
│
├── data/                       ← JSON file database (persistent)
│   ├── users.json              ← Student accounts
│   ├── attendance.json         ← Subject-wise attendance records
│   ├── complaints.json         ← Complaint tickets
│   └── lostfound.json          ← Lost & found board items
│
└── public/                     ← Frontend (served statically)
    ├── index.html              ← Login page
    ├── dashboard.html          ← Main dashboard
    ├── attendance.html         ← Attendance manager
    ├── complaints.html         ← Complaints center
    ├── lostfound.html          ← Lost & found board
    ├── profile.html            ← Student profile
    │
    ├── css/
    │   └── global.css          ← Full design system (dark/light + responsive)
    │
    └── js/
        ├── api.js              ← Fetch wrapper, toasts, theme toggle, date helpers
        ├── auth.js             ← Session management (sessionStorage)
        ├── mobile.js           ← Mobile sidebar drawer toggle
        ├── dashboard.js        ← Dashboard stats & charts
        ├── attendance.js       ← Attendance CRUD + 75% calculator
        ├── complaints.js       ← Complaints CRUD + filters
        ├── lostfound.js        ← Lost & found CRUD + filters
        └── profile.js          ← Profile edit + password change
```

---

## ✨ Features

### 🔐 Login
- Secure login with Roll No + Password
- **Mobile:** Two-step flow — hero screen → form slides up
- **Desktop:** Split hero + form layout
- Dark/Light theme toggle
- Pre-seeded demo accounts

### 📊 Dashboard
- Live attendance percentage across all subjects
- Stats: subjects enrolled, active complaints, lost items posted
- Quick-action buttons to all modules
- Subject-wise colour-coded attendance progress bars
- Campus notices board
- Time-aware greeting (Morning / Afternoon / Evening)

### 📅 Attendance Manager
- Add, edit, delete subjects
- Mark **Present** or **Absent** per class with one click
- Colour-coded status badges: 🟢 Good (≥85%) · 🟡 Safe (75–84%) · 🔴 Low (<75%)
- **75% Calculator** — shows exactly how many classes to attend or how many you can skip
- Overall semester attendance summary bar

### 📣 Complaints Center
- File complaints with category, priority, and optional anonymity
- Categories: Academic, Hostel, Transport, Ragging, Faculty, Other
- Priority levels: Low, Medium, High, Urgent
- Auto-generated ticket IDs (e.g. `TKT-0001`)
- Status lifecycle: **Open → In Progress → Resolved**
- Search and filter by status/category
- Delete any complaint

### 🔍 Lost & Found Board
- Post **Lost** or **Found** items with location, date, description, contact
- Filter tabs: All / Lost / Found / My Posts
- Category filter: Books, Electronics, Accessories, Bags, ID Card, Clothing
- Mark items as **Claimed / Resolved**
- Delete your own postings

### 👤 Student Profile
- View full profile info (name, roll, branch, year, email, phone, hostel)
- Edit profile details
- Change password (with current password verification)
- Logout

---

## 🎨 Design System

- **Theme:** Dark (default) + Light mode with toggle, saved to `localStorage`
- **Primary colour:** `#8B1A1A` (Deep Maroon — KU inspired)
- **Accent colour:** `#D4AF37` (Gold)
- **Typography:** Inter (body) + Poppins (headings/display)
- **Components:** Cards, stat cards, badges, progress bars, modals (bottom-sheet on mobile), toasts, tabs, tables

### 📱 Responsive Breakpoints
| Breakpoint | Behaviour |
|---|---|
| `> 900px` | Full desktop layout with fixed sidebar |
| `≤ 900px` | Sidebar becomes hamburger ☰ slide-in drawer |
| `≤ 560px` | Single-column, bottom-sheet modals, compact padding |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/login` | Authenticate student |
| `GET` | `/api/users/:id` | Get student profile |
| `PUT` | `/api/users/:id` | Update profile / password |
| `GET` | `/api/attendance/:userId` | Get all subjects for student |
| `POST` | `/api/attendance` | Add new subject |
| `PUT` | `/api/attendance/:id` | Update subject (mark class / edit) |
| `DELETE` | `/api/attendance/:id` | Delete subject record |
| `GET` | `/api/complaints/:userId` | Get complaints for student |
| `POST` | `/api/complaints` | File new complaint |
| `PUT` | `/api/complaints/:id` | Update complaint status |
| `DELETE` | `/api/complaints/:id` | Delete complaint |
| `GET` | `/api/lostfound` | Get all lost & found items |
| `POST` | `/api/lostfound` | Post lost/found item |
| `PUT` | `/api/lostfound/:id` | Update item (mark claimed) |
| `DELETE` | `/api/lostfound/:id` | Delete item posting |

---

## 📝 Notes

- All data is stored permanently in `data/*.json` files on disk — data survives browser clears and restarts
- The server must be running (`node server.js`) for the app to function
- Sessions are stored in `sessionStorage` — logging out or closing the tab clears the session
- No external database required — runs completely standalone

---

*Built with ❤️ — KU Student Portal 2025–26*
