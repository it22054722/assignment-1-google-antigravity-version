# Debugging & System Updates Log

This document tracks bugs fixed and improvements made to the Authentication System.

## 1. Backend Validation Updates
**File:** `/backend/utils/validation.js`

### Issues Identified:
1.  **Weak Password Policy:** The previous validation only checked for a minimum length of 6 characters. This is insufficient for modern security standards.
2.  **Username Formatting:** Usernames allowed spaces (e.g., "John Doe"), which can cause issues with URL routing or mentions in future features.

### Fixes Applied:
-   **Password Complexity:** Added a regex check `/\d/` to enforce at least one numeric character in the password.
-   **Username Sanitization:** Added a regex check `/\s/` to reject usernames containing whitespace.

### Code Diff:
```javascript
// Before
if (password.length < 6) { ... }

// After
if (password.length < 6) { ... }
const hasNumber = /\d/.test(password);
if (!hasNumber) {
    return "Password must contain at least one number.";
}
```

---

## 2. Frontend Session Security (Auto-Logout)
**File:** `/frontend/script.js`

### Issues Identified:
-   **Passive Expiration:** The system only checked if the JWT token was expired *when the page loaded*. If a user kept the tab open past the 1-hour token lifetime, they would appear logged in but API requests would eventually fail (401 Unauthorized), leading to a confusing user experience.

### Fixes Applied:
-   **Active Session Monitoring:** Implemented a JavaScript timer (`setTimeout`) upon successful login/load.
-   **Auto-Logout:** The system now calculates the exact milliseconds remaining until the token expires (`exp - Date.now()`) and automatically triggers the `logout()` function when that time elapses.

### Code Diff:
```javascript
// Added to checkAuth()
const timeUntilExpiry = exp - Date.now();
setTimeout(() => {
    logout();
    showNotification('Session expired. You have been logged out.', 'info');
}, timeUntilExpiry);
```

---

## 3. General Stability (Previous Fixes)
**File:** `/frontend/script.js`

### Issues Debugged:
-   **Race Condition / ReferenceError:** The `script.js` previously attempted to access DOM elements (like `authCard`) before they were fully initialized or assigned, causing the script to crash on load.
-   **Fix:** Wrapped all variable initializations inside the `DOMContentLoaded` event listener and added null checks (`if (element) ...`) before adding event listeners.

## Summary
The system is now more robust against weak credentials and provides a proactive security lifecycle for user sessions.
