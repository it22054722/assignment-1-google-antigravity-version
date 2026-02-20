# Lumina Auth System - Project Documentation

## 1. Project Overview
**Lumina Auth** is a production-ready, full-stack authentication system designed with security and modern aesthetics in mind. It features a robust Node.js/Express backend handling secure user registration and login via JWT (JSON Web Tokens), paired with a polished, responsive Vanilla JavaScript frontend.

The project demonstrates best practices in:
-   **Security**: Password hashing, input sanitization, and secure token management.
-   **Architecture**: MVC (Model-View-Controller) pattern for backend scalability.
-   **UX/UI**: Glassmorphism design, micro-interactions, and responsive layouts.

---

## 2. Technology Stack

### Backend
-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **Authentication**: JSON Web Token (JWT)
-   **Security**: bcryptjs (Password Hashing), cors (Cross-Origin Resource Sharing)
-   **Utilities**: dotenv (Environment Variables)

### Frontend
-   **Structure**: HTML5 (Semantic)
-   **Styling**: CSS3 (Variables, Flexbox, Animations, Glassmorphism)
-   **Logic**: Vanilla JavaScript (ES6+, Fetch API, Async/Await)
-   **Fonts**: Google Fonts (Outfit & Inter)
-   **Icons**: FontAwesome 6

---

## 3. Architecture & File Structure

The project follows a clean separation of concerns:

```
/auth-system
├── /backend                    # Server-side Logic
│   ├── /controllers            # Handles business logic (Register/Login)
│   │   └── authController.js
│   ├── /middleware             # Request processing
│   │   └── errorMiddleware.js  # Centralized error handling
│   ├── /routes                 # API Endpoint definitions
│   │   └── authRoutes.js
│   ├── /utils                  # Helper functions
│   │   ├── db.js               # In-memory user storage
│   │   └── validation.js       # Input validation logic
│   ├── server.js               # App entry point
│   ├── .env                    # Secrets (Port, JWT Secret)
│   └── package.json            # Dependencies
│
└── /frontend                   # Client-side Logic
    ├── index.html              # Main UI structure
    ├── style.css               # Modern styling & animations
    └── script.js               # DOM manipulation & API calls
```

---

## 4. Key Features

### Backend
1.  **Secure Hashing**: Passwords are never stored in plain text. We use `bcryptjs` with a salt round of 10.
2.  **JWT Authentication**: Upon login, a signed JWT is issued with a 1-hour expiration time.
3.  **Input Validation**:
    -   **Email**: Regex validation for correct format.
    -   **Password**: Must be >6 chars and contain at least one number.
    -   **Username**: No spaces allowed, min 3 chars.
4.  **Error Handling**: A centralized middleware intercepts errors and sends standardized JSON responses.

### Frontend
1.  **Modern Split-Screen UI**: 
    -   **Left**: Dynamic visual area with floating abstract shapes and glassmorphism cards.
    -   **Right**: Clean, focus-driven form area.
2.  **Interactive Forms**:
    -   Toggle between Login and Register with smooth fade/slide animations.
    -   Password visibility toggle (Eye icon).
    -   Live loading states (spinners) on buttons during API calls.
3.  **Session Management**:
    -   Tokens are stored in `localStorage`.
    -   **Auto-Logout**: The app calculates token validity and automatically logs the user out when the session expires.
4.  **Dashboard**: Displays user details (ID, Email, Username) and raw token upon successful login.

---

## 5. API Documentation

### Base URL: `http://localhost:5000/api/auth`

#### 1. Register User
-   **Endpoint**: `POST /register`
-   **Body**:
    ```json
    {
      "username": "johndoe",
      "email": "john@example.com",
      "password": "secret123"
    }
    ```
-   **Responses**:
    -   `201 Created`: User created successfully.
    -   `400 Bad Request`: Validation failed (e.g., weak password).
    -   `409 Conflict`: Email already exists.

#### 2. Login User
-   **Endpoint**: `POST /login`
-   **Body**:
    ```json
    {
      "email": "john@example.com",
      "password": "secret123"
    }
    ```
-   **Responses**:
    -   `200 OK`: Returns JWT token and user info.
    -   `401 Unauthorized`: Invalid credentials.

---

## 6. Setup & Installation

### Prerequisites
-   Node.js installed on your machine.

### Instructions

1.  **Backend Setup**:
    ```bash
    cd backend
    npm install
    # Create .env file with PORT=5000 and JWT_SECRET=your_secret_key
    npm run dev
    ```

2.  **Frontend Setup**:
    -   Simply open `frontend/index.html` in any modern browser.
    -   No build step required.

---

## 7. Recent Updates & Debugging

The following improvements were recently applied to enhance stability and security:

1.  **Fixed Race Conditions**: `script.js` was refactored to ensure DOM elements exist before event listeners are attached, preventing "ReferenceError" crashes.
2.  **Enhanced Validation**:
    -   Updates to `validation.js` now enforce stricter password rules (must contain numbers).
    -   Usernames are sanitizer to prevent spaces.
3.  **Proactive Security**:
    -   Added client-side logic to strictly respect the JWT `exp` (expiration) claim.
    -   Users are automatically logged out when their token expires, ensuring no stale sessions persist.

---

**Generated by Google Antigravity Agent**
*Date: 2026-02-20*
