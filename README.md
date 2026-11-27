# 🔗 VCONN — Community Task-Matching Platform

VCONN is a full-stack web application designed with a light neumorphic (soft UI) aesthetic where **Users** post local tasks and nearby **Volunteers** complete them.

---

## 🎨 Design Philosophy
- **Light Neumorphic Aesthetic**: Soft surface `#E0E8E6`, dual shadow layers (light highlight top-left, dark shadow bottom-right), teal `#1FA89A` accent.
- **Two Distinct Roles**:
  - `user`: Posts tasks, reviews applicants, selects one volunteer, marks completion, leaves review.
  - `volunteer`: Sets skills, availability & radius, browses nearby tasks, applies, completes work, leaves review.
- **Role Isolation**: Separate auth pages (`/login`, `/volunteer/login`, `/signup`, `/volunteer/signup`) and separate dashboards (`/user/...`, `/volunteer/...`) protected by role guards and server middleware.

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js**: v18+ or v20+
- **MongoDB**: Local MongoDB instance (`mongodb://localhost:27017`) or free MongoDB Atlas cluster.

### 2. Backend Setup
```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI & JWT Secret
npm install
npm run dev
```
Backend runs on: `http://localhost:5000`

### 3. Frontend Setup
```bash
# In the root project directory:
npm install
npm run dev
```
Frontend runs on: `http://localhost:5173` (Vite proxies `/api` requests to `http://localhost:5000`)

---

## 🔑 Google OAuth Setup (Free)

To enable "Continue with Google":

1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project named **VCONN**.
3. Under **APIs & Services** > **OAuth consent screen**:
   - Choose **External** user type.
   - Fill in App name ("VCONN") and developer email.
   - Save and continue through scopes (`.../auth/userinfo.email`, `.../auth/userinfo.profile`).
4. Under **APIs & Services** > **Credentials**:
   - Click **Create Credentials** > **OAuth client ID**.
   - Application type: **Web application**.
   - Authorized JavaScript origins: `http://localhost:5173`, `http://localhost:5000`
   - Authorized redirect URIs: `http://localhost:5000/api/auth/google/callback`
5. Copy your **Client ID** and **Client Secret** into `server/.env`:
   ```env
   GOOGLE_CLIENT_ID=your_client_id_here
   GOOGLE_CLIENT_SECRET=your_client_secret_here
   ```

---

## 📁 Project Architecture

```
VCONNWebsite/
├── server/
│   ├── src/
│   │   ├── config/          # MongoDB connection & Passport Google strategy
│   │   ├── models/          # User, Task, Application, Feedback (Mongoose)
│   │   ├── controllers/     # Auth, Tasks, Applications, Feedback, Users
│   │   ├── middleware/      # JWT auth, requireRole, Zod validation, rate limiter
│   │   ├── routes/          # Express route definitions
│   │   └── server.js        # Express app entry point
│   ├── .env.example
│   └── package.json
│
├── src/
│   ├── components/
│   │   ├── auth/            # RecoveryCodesModal, etc.
│   │   ├── layout/          # UserNavbar, VolunteerNavbar
│   │   └── ui/              # Neumorphic UI kit (NeuButton, NeuCard, NeuInput, etc.)
│   ├── context/             # AuthContext (JWT cookie session)
│   ├── lib/                 # Axios API client with interceptors
│   ├── pages/
│   │   ├── public/          # Landing, Login, VolunteerLogin, Signup, VolunteerSignup, ForgotPassword, CompleteProfile, 404
│   │   ├── user/            # Dashboard, CreateTask, MyTasks, TaskDetail, Profile
│   │   └── volunteer/       # Dashboard, BrowseTasks, TaskDetail, MyWork, Profile, ProfileSetup
│   ├── routes/              # RoleGuard (role-based redirects)
│   ├── styles/              # tokens.css (Neumorphic tokens & classes)
│   ├── App.jsx              # App routes & provider configuration
│   └── index.css            # Base stylesheet
└── vite.config.js
```

---

## 🔒 Recovery Codes System
- During signup, users and volunteers receive **10 single-use recovery codes**.
- If a user forgets their password, they navigate to `/forgot-password`, enter their email, one recovery code, and their new password.
- No OTP, SMS, or external email services are required.
