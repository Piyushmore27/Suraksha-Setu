# 🛡️ Suraksha Setu — Guardian Intelligence Platform

A full-stack MERN-style application for senior safety monitoring, built with **React + Vite + Tailwind CSS** (frontend) and **Node.js + Express** (backend), using **JSON file-based storage** (no MongoDB required).

---

## 📁 Project Structure

```
suraksha-setu/
├── backend/               # Node.js + Express API
│   ├── database/          # JSON file storage
│   │   ├── db.js          # Database helper functions
│   │   ├── seed.js        # Initial data seeder
│   │   └── *.json         # Auto-generated data files
│   ├── routes/            # API route handlers
│   │   ├── auth.js
│   │   ├── overview.js
│   │   ├── contacts.js
│   │   ├── insights.js
│   │   ├── activity.js
│   │   └── settings.js
│   ├── server.js          # Express app entry point
│   └── package.json
│
└── frontend/              # React + Vite + Tailwind
    ├── src/
    │   ├── context/       # Auth context
    │   ├── components/    # Layout, Sidebar
    │   ├── pages/         # All page components
    │   │   ├── Login.jsx
    │   │   ├── SystemOverview.jsx
    │   │   ├── ActivityFeed.jsx
    │   │   ├── AIInsights.jsx
    │   │   ├── TrustedContacts.jsx
    │   │   └── Settings.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+ installed
- **npm** v8+

---

### 1. Start the Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at: `http://localhost:5000`

The database files are auto-created in `backend/database/` on first run.

---

### 2. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🔐 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Senior / Protected User | `senior@suraksha.com` | `senior123` |
| Guardian / Family Member | `guardian@suraksha.com` | `guardian123` |

> Tip: Click a role card on the login page to auto-fill credentials.

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Login | `/login` | Role-based login with two user types |
| System Overview | `/overview` | Main dashboard — safety index, geofence, live activity |
| Activity Feed | `/activity` | Real-time call/SMS/event monitoring with risk levels |
| AI Insights | `/insights` | Behavioral analysis, risk charts, communication health |
| Trusted Contacts | `/contacts` | Circle of Trust — add, manage, alert guardians |
| Settings | `/settings` | AI sensitivity, geofence radius, alert channels, safe word |

---

## 🗄️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login with email & password |
| GET | `/api/overview` | Get system overview data |
| GET/PATCH | `/api/settings` | Get or update settings |
| GET/POST | `/api/contacts` | List or add trusted contacts |
| PATCH/DELETE | `/api/contacts/:id` | Update or remove a contact |
| GET | `/api/insights` | Get AI insights data |
| GET/POST | `/api/activity` | Get or add activity events |
| GET | `/api/health` | API health check |

---

## 🛠️ Tech Stack

**Frontend**
- React 18 + Vite 5
- React Router v6
- Tailwind CSS v3
- Recharts (charts)
- Lucide React (icons)
- Axios (HTTP client)

**Backend**
- Node.js + Express 4
- JSON file-based storage (no MongoDB)
- UUID for unique IDs
- CORS enabled for local dev

---

## 📦 Build for Production

```bash
# Frontend
cd frontend && npm run build

# Backend
cd backend && npm start
```
