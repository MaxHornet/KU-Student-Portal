<div align="center">

# 🎓 KU Student Portal

### Kaziranga University — Full-Stack Student Management Web Portal

A modern, responsive, zero-database-setup student portal built for **Kaziranga University** students to track attendance with a smart 75% calculator, file and monitor campus complaints, browse and post on the Lost & Found board, and manage their student profile — all from one unified interface.

<p>
  <img src="https://img.shields.io/badge/Node.js-Runtime-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-4.18.2-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/Frontend-Vanilla%20JS%20%2B%20CSS3-D4AF37?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JS" />
  <img src="https://img.shields.io/badge/Storage-JSON%20Flat%20Files-8B1A1A?style=for-the-badge&logo=json&logoColor=white" alt="JSON Storage" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache%202.0-blue?style=for-the-badge" alt="Apache 2.0 License" /></a>
</p>

<p>
  <a href="#-overview">Overview</a> •
  <a href="#-features">Features</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-rest-api-reference">API Reference</a> •
  <a href="#-design-system">Design System</a> •
  <a href="#-license">License</a>
</p>

</div>

---

## 📖 Overview

**KU Student Portal** is a lightweight, standalone full-stack web application designed around the day-to-day campus needs of Kaziranga University students. Built on a clean **Node.js + Express** REST backend and a **framework-free Vanilla HTML/CSS/JS** frontend, it runs out of the box with no external database installation required.

### Why KU Student Portal?

| Highlight | Details |
|---|---|
| ⚡ **Zero External DB Setup** | Persists student accounts, attendance, complaints, and lost & found items directly to `data/*.json` via Node's `fs` module |
| 📊 **Smart 75% Attendance Engine** | Instantly calculates catch-up classes required or safe classes you can skip, plus future-class attendance projections |
| 🎨 **Dual-Theme Design System** | Deep Maroon (`#8B1A1A`) & Gold (`#D4AF37`) Kaziranga-inspired UI with persistent **Dark** (default) and **Light** modes |
| 📱 **Responsive Mobile Experience** | Two-step mobile login flow, slide-in navigation drawer, and bottom-sheet modals for smaller screens |
| 🔌 **Clean REST Architecture** | 15 modular JSON API endpoints backed by a centralized frontend fetch wrapper (`API`) and toast notifications |

---

## 📑 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Design System](#-design-system)
- [REST API Reference](#-rest-api-reference)
- [Data Store Schemas](#-data-store-schemas)
- [Operational & Security Notes](#-operational--security-notes)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🔐 Authentication & Responsive Onboarding (`index.html`)
- **Roll No + Password Sign-In** backed by `POST /api/login`.
- **Adaptive Layouts:** Split hero + form card on desktop (`> 700px`), and an animated two-step onboarding screen on mobile (`≤ 700px`) where the login form slides up smoothly from the hero view.
- **Instant Theme Toggle** synced across desktop and mobile toggles via `localStorage` (`nu-theme`).
- **Pre-Seeded Demo Accounts** displayed right on the login card for immediate testing.

### 📊 Student Dashboard (`dashboard.html`)
- **Time-Aware Greeting** (`Good Morning`, `Afternoon`, or `Evening`) alongside live formatted date display.
- **Welcome Banner** highlighting student name, branch, year, and current semester badge.
- **Live Stat Cards** summarizing:
  - Overall attendance percentage & `present / total` ratio
  - Subjects enrolled this semester
  - Active complaints (`Open` / `In Progress`)
  - Lost items posted by the logged-in student
- **Quick Actions Grid** for 1-click navigation to Mark Attendance, File Complaint, Report Lost Item, and Edit Profile.
- **Subject-Wise Progress Bars** colour-coded by attendance standing plus a **Campus Notices** panel.

### 📅 Attendance Manager & 75% Calculator (`attendance.html`)
- **Full Subject CRUD:** Add, edit, and delete subjects with optional subject codes (e.g., `CS301`).
- **One-Click Class Marking:** Update any subject as **Present** or **Absent** directly from a dedicated quick-update modal.
- **Overall Semester Summary Bar:** Live total present, total absent, total classes held, and aggregate attendance percentage.
- **Colour-Coded Status Badges:**
  - 🟢 **Good** (`≥ 85%`)
  - 🟡 **Safe** (`75% – 84%`)
  - 🔴 **Low** (`< 75%`)
- **Built-In 75% Calculator:**
  - Shows how many consecutive classes you must attend to reach `75%` when below the threshold.
  - Shows how many upcoming classes you can safely skip while staying at or above `75%` when safe.
  - Simulates your updated percentage if you attend a planned number of future classes.

### 📣 Complaints Center (`complaints.html`)
- **Categorized Filing:** Submit complaints under `Academic`, `Hostel`, `Transport`, `Ragging`, `Faculty`, or `Other`.
- **Priority Levels:** `Low`, `Medium`, `High`, and `Urgent`.
- **Anonymous Reporting:** Optional checkbox to mark a complaint as anonymous.
- **Auto-Generated Ticket IDs:** Sequentially formatted tickets (`TKT-0001`, `TKT-0002`, etc.).
- **Lifecycle Tracking:** Transition tickets across `Open` → `In Progress` → `Resolved`, inspect full details in a modal, search by keyword, filter by status/category, or delete records.

### 🔍 Lost & Found Board (`lostfound.html`)
- **Campus-Wide Feed:** View all campus postings sorted newest-first across 7 categories (`Books`, `Electronics`, `Accessories`, `Bags`, `ID Card`, `Clothing`, `Other`).
- **Dedicated Reporting Modals:** Separate **Report Lost** and **Report Found** workflows capturing item name, category, description, location, date, and contact phone.
- **Smart Filtering:** Switch between `All Items`, `Lost`, `Found`, and `My Posts` tabs, combined with live keyword search (name, location, description) and category filtering.
- **Direct Contact & Resolution:** One-tap `tel:` phone links on every card, plus owner controls to mark postings as **Claimed** or delete them.

### 👤 Student Profile (`profile.html`)
- **Profile Overview Hero:** Displays avatar initials, name, branch, year, semester, and roll number badges.
- **Personal Details & Editing:** View and update full name, email, phone number, date of birth, and hostel/room info.
- **Password Update Flow:** Verifies your current password against `/api/login` and validates confirmation + minimum 6-character length before updating.
- **Session Control:** Clear session state and log out safely at any time.

---

## 🧩 Architecture

```mermaid
flowchart LR
    subgraph Client["Browser Client (public/)"]
        UI["HTML Views (6 Pages)"]
        JS["JS Controllers & API Wrapper"]
        BS["sessionStorage & localStorage"]
        UI <--> JS
        JS <--> BS
    end

    subgraph Server["Express Server (server.js :3000)"]
        Static["Static Asset Middleware"]
        API["REST API (/api/*)"]
    end

    subgraph Store["JSON File Store (data/)"]
        U["users.json"]
        A["attendance.json"]
        C["complaints.json"]
        L["lostfound.json"]
    end

    UI -- "GET / HTML, CSS, JS" --> Static
    JS -- "HTTP JSON (fetch)" --> API
    API -- "fs.readFileSync / writeFileSync" --> U
    API -- "fs.readFileSync / writeFileSync" --> A
    API -- "fs.readFileSync / writeFileSync" --> C
    API -- "fs.readFileSync / writeFileSync" --> L
```

---

## 📦 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Runtime** | Node.js | Server-side JavaScript execution |
| **Backend** | Express.js (`^4.18.2`) + `cors` (`^2.8.5`) | Static file hosting & JSON REST API |
| **Persistence** | Node `fs` + JSON flat files (`data/*.json`) | Standalone disk-persisted storage |
| **Frontend** | Vanilla HTML5, CSS3, ES6+ JavaScript | Multi-page SPA-like experience with zero build step |
| **Typography** | Google Fonts (`Inter` + `Poppins`) | Clean body copy and bold display headings |
| **Icons** | Font Awesome `6.5.0` (CDN) | Consistent UI iconography across modules |
| **Styling** | Custom CSS Variables (`global.css`) | Dark/Light theming, animations, and responsive grids |

---

## 📁 Project Structure

```text
ku-student-portal/
├── LICENSE                     # Apache License 2.0
├── package.json                # Project metadata, scripts, and dependencies
├── package-lock.json           # Locked dependency tree
├── README.md                   # Project documentation
├── server.js                   # Express server & REST API endpoints (port 3000)
│
├── data/                       # Persistent JSON flat-file database
│   ├── attendance.json         # Subject-wise student attendance records
│   ├── complaints.json         # Student complaint tickets & statuses
│   ├── lostfound.json          # Campus lost & found board postings
│   └── users.json              # Pre-seeded student accounts & profiles
│
└── public/                     # Static frontend served by Express
    ├── index.html              # Responsive desktop & 2-step mobile login page
    ├── dashboard.html          # Main student overview & campus notices
    ├── attendance.html         # Subject table, quick-mark modal & 75% calculator
    ├── complaints.html         # Complaint filing, filtering & ticket detail modal
    ├── lostfound.html          # Lost & found card grid, tabs & posting modal
    ├── profile.html            # Profile viewer/editor & password manager
    │
    ├── css/
    │   └── global.css          # Theme tokens, components & responsive breakpoints
    │
    └── js/
        ├── api.js              # Fetch wrapper (API), toast alerts, theme & date helpers
        ├── auth.js             # sessionStorage auth guard & sidebar user hydration
        ├── mobile.js           # Mobile off-canvas sidebar drawer controller
        ├── dashboard.js        # Dashboard KPI aggregation & attendance bars
        ├── attendance.js       # Attendance CRUD, marking & 75% calculator logic
        ├── complaints.js       # Complaint submission, search/filter & status updates
        ├── lostfound.js        # Lost & found CRUD, tabs & search/category filtering
        └── profile.js          # Profile updates & password verification flow
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 LTS or newer recommended)
- **npm** (included with Node.js)

### Installation & Launch

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/ku-student-portal.git
cd ku-student-portal

# 2. Install dependencies
npm install

# 3. Start the server (any of the following)
npm start
# or
npm run dev
# or
node server.js
```

Once running, the terminal will display:

```text
🎓  KU Student Portal — Kaziranga University
    Running at → http://localhost:3000
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Demo Login Credentials

Two student accounts are pre-seeded in `data/users.json` for immediate testing:

| Roll Number | Password | Branch | Year / Semester |
|---|---|---|---|
| `NU2024001` | `student123` | Computer Science & Engineering | 3rd Year · 6th Semester |
| `NU2024002` | `student123` | Electronics & Communication | 2nd Year · 4th Semester |

---

## 🎨 Design System

Built in `public/css/global.css` with CSS custom properties for instant theme switching (`[data-theme="dark"]` default and `[data-theme="light"]`).

### Colour Palette

| Token | Hex Value | Usage |
|---|---|---|
| `--clr-primary` | `#8B1A1A` | Primary brand maroon (buttons, banners, active nav) |
| `--clr-gold` | `#D4AF37` | Accent gold (highlights, icons, badges, subtle borders) |
| `--bg-primary` (Dark) | `#0F0F1E` | Default dark canvas background |
| `--bg-primary` (Light) | `#F4F4FA` | Light mode canvas background |
| `--success` | `#22C55E` | Attendance `≥ 85%`, present marks, resolved items |
| `--warning` | `#F59E0B` | Attendance `75–84%`, in-progress/medium states |
| `--danger` | `#EF4444` | Attendance `< 75%`, lost badges, destructive actions |
| `--info` | `#3B82F6` | Open tickets, informational indicators |

### Responsive Breakpoints

| Breakpoint | Layout Behaviour |
|---|---|
| `> 900px` | Full desktop layout with fixed `255px` sidebar & multi-column card grids |
| `≤ 900px` | Sidebar collapses into a hamburger (`☰`) slide-in drawer; 4-column grids collapse to 2 columns |
| `≤ 700px` | Login page switches to the two-step mobile onboarding hero + slide-up form flow |
| `≤ 560px` | Single-column layout, stacked search bars, full-width toasts, and mobile bottom-sheet modals |

---

## 🔌 REST API Reference

All endpoints are served from `http://localhost:3000` and return `application/json`.

| Module | Method | Endpoint | Description |
|---|---|---|---|
| **Auth** | `POST` | `/api/login` | Authenticate student with `rollNo` & `password` |
| **Users** | `GET` | `/api/users/:id` | Fetch student profile (password omitted) |
| **Users** | `PUT` | `/api/users/:id` | Update profile fields or password |
| **Attendance** | `GET` | `/api/attendance/:userId` | List all subject records for a student |
| **Attendance** | `POST` | `/api/attendance` | Add a new subject record |
| **Attendance** | `PUT` | `/api/attendance/:id` | Update subject details or class counts |
| **Attendance** | `DELETE` | `/api/attendance/:id` | Delete a subject record |
| **Complaints** | `GET` | `/api/complaints/:userId` | List complaints filed by a student |
| **Complaints** | `POST` | `/api/complaints` | File a new complaint (auto-generates `ticketId` & `status: "Open"`) |
| **Complaints** | `PUT` | `/api/complaints/:id` | Update complaint status or fields |
| **Complaints** | `DELETE` | `/api/complaints/:id` | Delete a complaint record |
| **Lost & Found** | `GET` | `/api/lostfound` | Fetch all campus lost & found postings |
| **Lost & Found** | `POST` | `/api/lostfound` | Create a lost/found item posting (`status: "active"`) |
| **Lost & Found** | `PUT` | `/api/lostfound/:id` | Update an item (e.g., mark `status: "claimed"`) |
| **Lost & Found** | `DELETE` | `/api/lostfound/:id` | Delete an item posting |

<details>
<summary><strong>📬 View Sample API Requests & Responses</strong></summary>

#### `POST /api/login`

**Request**
```json
{
  "rollNo": "NU2024001",
  "password": "student123"
}
```

**Response (`200 OK`)**
```json
{
  "success": true,
  "user": {
    "id": "u1",
    "rollNo": "NU2024001",
    "name": "Student Name",
    "branch": "Computer Science & Engineering",
    "year": "3rd Year",
    "semester": "6th Semester"
  }
}
```

#### `POST /api/attendance`

**Request**
```json
{
  "userId": "u1",
  "subject": "Data Structures & Algorithms",
  "subjectCode": "CS301",
  "presentClasses": 39,
  "totalClasses": 45
}
```

**Response (`200 OK`)**
```json
{
  "success": true,
  "record": {
    "id": "m5x8k2ab12cd",
    "userId": "u1",
    "subject": "Data Structures & Algorithms",
    "subjectCode": "CS301",
    "presentClasses": 39,
    "totalClasses": 45,
    "createdAt": "2025-05-10T12:00:00.000Z"
  }
}
```

#### `POST /api/complaints`

**Request**
```json
{
  "userId": "u1",
  "category": "Hostel",
  "priority": "Medium",
  "subject": "Water Supply Issue in Block-A",
  "description": "Hot water supply interruption in Block-A.",
  "anonymous": false
}
```

**Response (`200 OK`)**
```json
{
  "success": true,
  "record": {
    "id": "m5x8k9ef34gh",
    "ticketId": "TKT-0005",
    "userId": "u1",
    "category": "Hostel",
    "priority": "Medium",
    "subject": "Water Supply Issue in Block-A",
    "description": "Hot water supply interruption in Block-A.",
    "anonymous": false,
    "status": "Open",
    "createdAt": "2025-05-10T12:05:00.000Z"
  }
}
```

#### `POST /api/lostfound`

**Request**
```json
{
  "userId": "u1",
  "type": "lost",
  "itemName": "Black Leather Wallet",
  "category": "Accessories",
  "description": "Bi-fold wallet lost near the main canteen.",
  "location": "Main Canteen Area",
  "date": "2025-05-08",
  "contact": "9876543210",
  "reportedBy": "Student Name"
}
```

**Response (`200 OK`)**
```json
{
  "success": true,
  "record": {
    "id": "m5x8l2ij56kl",
    "userId": "u1",
    "type": "lost",
    "itemName": "Black Leather Wallet",
    "category": "Accessories",
    "description": "Bi-fold wallet lost near the main canteen.",
    "location": "Main Canteen Area",
    "date": "2025-05-08",
    "contact": "9876543210",
    "reportedBy": "Student Name",
    "status": "active",
    "createdAt": "2025-05-10T12:10:00.000Z"
  }
}
```

</details>

---

## 💾 Data Store Schemas

<details>
<summary><strong>🗂️ Inspect JSON File Structures (<code>data/*.json</code>)</strong></summary>

| File | Fields |
|---|---|
| `data/users.json` | `id`, `rollNo`, `password`, `name`, `branch`, `year`, `semester`, `email`, `phone`, `dob`, `hostel`, `avatar` |
| `data/attendance.json` | `id`, `userId`, `subject`, `subjectCode`, `totalClasses`, `presentClasses`, `createdAt` |
| `data/complaints.json` | `id`, `userId`, `ticketId`, `category`, `subject`, `description`, `priority`, `anonymous`, `status`, `createdAt` |
| `data/lostfound.json` | `id`, `userId`, `type` (`"lost"` \| `"found"`), `itemName`, `category`, `description`, `location`, `date`, `contact`, `reportedBy`, `status` (`"active"` \| `"claimed"`), `createdAt` |

</details>

---

## 📝 Operational & Security Notes

- **Disk Persistence:** All changes are written synchronously to `data/*.json` on disk, so records survive server restarts and browser cache clears.
- **Session & Theme Storage:** Active sessions live in browser `sessionStorage` (`nu-user`) and clear when logging out or closing the tab; theme preference (`dark` / `light`) persists in `localStorage` (`nu-theme`).
- **Prototype Scope:** This portal is built for local/academic demonstration. Passwords in `data/users.json` are stored in plaintext and REST endpoints do not enforce server-side session tokens or ownership middleware — before deploying publicly, add password hashing (e.g., `bcrypt`), signed HTTP-only session/JWT auth, input validation, and a transactional database (SQLite/PostgreSQL).

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the UI, add new campus modules, or harden the backend:

1. **Fork** the repository
2. **Create a feature branch:** `git checkout -b feature/your-feature`
3. **Commit your changes:** `git commit -m "Add your feature"`
4. **Push to the branch:** `git push origin feature/your-feature`
5. **Open a Pull Request** describing your changes

---

## 📄 License

This project is licensed under the **Apache License 2.0** — see the [LICENSE](LICENSE) file for full details.

---

<div align="center">

**Built with ❤️ for Kaziranga University — KU Student Portal**

</div>
