# Modern Authentication System

A production-ready authentication system featuring a specialized Node.js backend and a polished Vanilla JS frontend.

## 📁 Project Structure

```
/auth-system
├── /backend            # Node.js API
│   ├── /controllers    # Request handlers
│   ├── /middleware     # Error handling
│   ├── /routes         # Route definitions
│   ├── /utils          # Validation & DB
│   ├── server.js       # Entry point
│   └── ...
└── /frontend           # Client-side
    ├── index.html
    ├── style.css
    └── script.js
```

## 🚀 Getting Started

### 1. Setup Backend

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (Development mode):
   ```bash
   npm run dev
   ```
   Server will start on `http://localhost:5000`.

### 2. Setup Frontend

1. Navigate to the frontend folder:
   ```bash
   cd ../frontend
   ```
2. Open `index.html` in your browser.
   - You can use a simple server like Live Server (VS Code extension) or just double-click the file (CORS is enabled on backend).

## 🔑 Features

- **Backend:**
  - Secure Password Hashing (bcrypt)
  - JWT Authentication (1h expiration)
  - Input Validation (Email format, length checks)
  - Centralized Error Handling
  - In-memory data store (resets on server restart)

- **Frontend:**
  - Responsive, modern UI with Glassmorphism
  - Login / Register toggle
  - Password visibility toggle
  - Loading states & Error notifications
  - Auto-logout on token expiration
