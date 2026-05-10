# React Firebase CRUD SPA

A Single Page Application built with **React + Vite**, **React Router DOM**, and **Firebase Firestore**. It demonstrates full CRUD operations (Create, Read, Update, Delete) with dynamic routing.

> **Assignment 03** — Web Engineering, BSCS Spring 2026, The University of Lahore

---

## 🔗 Live Demo

**Live URL:** _REPLACE_WITH_YOUR_DEPLOYED_URL_

**GitHub Repo:** _REPLACE_WITH_YOUR_GITHUB_URL_

---

## ✨ Features

- 🚀 **SPA Routing** using React Router DOM (no page reloads)
- ☁️ **Firebase Firestore** for cloud data storage
- 📝 **Create** — add new items via form
- 📋 **Read All** — fetch and display all items in a card grid
- 🔗 **Read One (Dynamic Route)** — `/items/:id` fetches a single document
- ✏️ **Update** — pre-filled edit form syncs with Firestore
- 🗑️ **Delete** — instant UI update after deletion
- 🎨 Clean responsive UI with a consistent Navbar across all routes
- 🔔 Toast notifications for feedback

---

## 📂 Routes

| Route              | Description                                   |
| ------------------ | --------------------------------------------- |
| `/`                | Home page                                     |
| `/create`          | Create new item form                          |
| `/items`           | View all items (card layout)                  |
| `/items/:id`       | View single item (**dynamic route**)          |
| `/items/:id/edit`  | Edit existing item (**dynamic route**)        |
| `*`                | 404 Not Found                                 |

---

## 🛠️ Tech Stack

- React 18 + Vite
- React Router DOM v6
- Firebase v10 (Firestore)
- react-toastify for notifications

---

## 📦 Project Structure

```
fiza_web/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Loader.jsx
│   ├── firebase/
│   │   └── config.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── CreateItem.jsx
│   │   ├── ViewAllItems.jsx
│   │   ├── ViewSingleItem.jsx
│   │   ├── EditItem.jsx
│   │   └── NotFound.jsx
│   ├── services/
│   │   └── itemsService.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env                 # Firebase credentials (DO NOT COMMIT)
├── .env.example         # Sample env variables
├── .gitignore
├── firebase.json        # Firebase hosting config
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone & install dependencies

```bash
git clone <your-repo-url>
cd fiza_web
npm install
```

### 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/) → create a project.
2. Click the **web icon** (`</>`) to register a web app — copy the config.
3. In the left sidebar, go to **Build → Firestore Database** and click **Create database** (start in **test mode** for development).
4. Open the `.env` file in project root and replace the placeholder values:

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:abc123
```

> ⚠️ The `.env` file is git-ignored. Use `.env.example` as a reference.

### 3. Run locally

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### 4. Build for production

```bash
npm run build
```

Output is written to `dist/`.

---

## 🔥 Deploy to Firebase Hosting

```bash
# One-time global install
npm install -g firebase-tools

# Login
firebase login

# Initialize (select 'Hosting', use existing project, public dir = 'dist', SPA = Yes, skip overwrite of index.html)
firebase init hosting

# Build + deploy
npm run build
firebase deploy
```

Firebase will print your live URL (e.g. `https://your-project.web.app`).

### Alternative: Deploy to Vercel

1. Push the repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import repo.
3. Add the `VITE_FIREBASE_*` env variables in the Vercel dashboard (Settings → Environment Variables).
4. Deploy — Vercel auto-detects Vite and builds.

---

## 🔒 Firestore Security Rules (Dev)

For quick testing, use open rules (development only):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

> ⚠️ Lock these down before going to production.

---

## 📸 Screenshots

_Add screenshots of:_
- Home page
- Create Item page
- View All Items page
- Single Item view (dynamic route)
- Edit Item page
- VS Code project structure

---

## 👤 Author

Submitted by: **Fiza** — BSCS, The University of Lahore
