// API Base URL - Update if backend runs on different port
const API_URL = 'http://localhost:5000/api/auth';

document.addEventListener('DOMContentLoaded', () => {

    // DOM Elements - Initialize these FIRST
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    // authCard is the wrapper div "form-wrapper"
    const authCard = document.getElementById('auth-card');
    const dashboard = document.getElementById('dashboard');
    const notification = document.getElementById('notification');

    // Toggle Links
    const showRegisterLink = document.getElementById('show-register');
    const showLoginLink = document.getElementById('show-login');

    // Toggle Password Icons
    const toggleLoginPass = document.getElementById('toggle-login-password');
    const toggleRegPass = document.getElementById('toggle-register-password');

    // Check if user is already logged in - called AFTER variables are defined
    checkAuth();

    // --- Event Listeners ---

    // Switch to Register
    if (showRegisterLink) {
        showRegisterLink.addEventListener('click', (e) => {
            e.preventDefault();
            switchForm('register');
        });
    }

    // Switch to Login
    if (showLoginLink) {
        showLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            switchForm('login');
        });
    }

    // Show/Hide Password
    if (toggleLoginPass) {
        toggleLoginPass.addEventListener('click', () => togglePasswordVisibility('login-password', toggleLoginPass));
    }
    if (toggleRegPass) {
        toggleRegPass.addEventListener('click', () => togglePasswordVisibility('register-password', toggleRegPass));
    }

    // Validations & Submissions
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (registerForm) registerForm.addEventListener('submit', handleRegister);

    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);


    // --- Functions ---

    function switchForm(formType) {
        // Clear notifications when switching
        hideNotification();

        if (formType === 'register') {
            loginForm.classList.remove('active');
            loginForm.classList.add('hidden');
            setTimeout(() => {
                registerForm.classList.remove('hidden');
                registerForm.classList.add('active');
            }, 300); // Wait for fade out
        } else {
            registerForm.classList.remove('active');
            registerForm.classList.add('hidden');
            setTimeout(() => {
                loginForm.classList.remove('hidden');
                loginForm.classList.add('active');
            }, 300);
        }
    }

    function togglePasswordVisibility(inputId, iconElement) {
        const input = document.getElementById(inputId);
        const icon = iconElement.querySelector('i') || iconElement; // Handle if button wraps icon or IS icon

        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }

    async function handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const btn = document.getElementById('login-btn');

        setLoading(btn, true);
        hideNotification();

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }

            // Success
            loginSuccess(data);

        } catch (error) {
            showNotification(error.message, 'error');
        } finally {
            setLoading(btn, false);
        }
    }

    async function handleRegister(e) {
        e.preventDefault();
        const username = document.getElementById('register-username').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const btn = document.getElementById('register-btn');

        // Client-side simple validation
        if (password.length < 6) {
            showNotification("Password must be at least 6 characters", 'error');
            return;
        }

        setLoading(btn, true);
        hideNotification();

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed');
            }

            // Success - automatically log in or ask to log in?
            // Usually, we redirect to login, but let's just show success
            showNotification('Registration successful! Please sign in.', 'success');
            setTimeout(() => switchForm('login'), 1500);

        } catch (error) {
            showNotification(error.message, 'error');
        } finally {
            setLoading(btn, false);
        }
    }

    function loginSuccess(data) {
        // Store token and user
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        showNotification('Login successful!', 'success');

        setTimeout(() => {
            showDashboard(data.user, data.token);
        }, 500);
    }

    function checkAuth() {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user'));

        if (token && user) {
            // Check if token is expired
            // JWT structure: header.payload.signature
            try {
                const base64Url = token.split('.')[1];
                const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                const payload = JSON.parse(window.atob(base64));
                const exp = payload.exp * 1000;

                if (Date.now() >= exp) {
                    logout();
                    showNotification('Session expired. Please login again.', 'error');
                } else {
                    showDashboard(user, token);

                    // UPDATE: Auto-logout when token expires
                    const timeUntilExpiry = exp - Date.now();
                    setTimeout(() => {
                        logout();
                        showNotification('Session expired. You have been logged out.', 'info');
                    }, timeUntilExpiry);
                }
            } catch (e) {
                console.error("Invalid token format", e);
                logout();
            }
        }
    }

    function showDashboard(user, token) {
        // Hide forms
        if (loginForm) {
            loginForm.classList.add('hidden');
            loginForm.classList.remove('active');
        }
        if (registerForm) {
            registerForm.classList.add('hidden');
            registerForm.classList.remove('active');
        }

        // Show dashboard
        if (dashboard) dashboard.classList.remove('hidden');

        // Populate user details
        const displayUsername = document.getElementById('display-username');
        const displayEmail = document.getElementById('display-email');
        const displayId = document.getElementById('display-id');
        const tokenCode = document.getElementById('token-code');

        if (displayUsername) displayUsername.textContent = user.username;
        if (displayEmail) displayEmail.textContent = user.email;
        if (displayId) displayId.textContent = user.id;
        if (tokenCode) tokenCode.textContent = token;
    }

    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        // Hide dashboard
        if (dashboard) dashboard.classList.add('hidden');

        // Reset forms
        if (loginForm) loginForm.reset();
        if (registerForm) registerForm.reset();

        // Show login form (ensure register is hidden)
        if (registerForm) {
            registerForm.classList.add('hidden');
            registerForm.classList.remove('active');
        }
        if (loginForm) {
            loginForm.classList.remove('hidden');
            loginForm.classList.add('active');
        }
    }

    // UI Helpers
    function setLoading(btn, isLoading) {
        const btnText = btn.querySelector('.btn-text');
        const loader = btn.querySelector('.loader');

        if (isLoading) {
            if (btnText) btnText.style.display = 'none';
            if (loader) loader.classList.remove('hidden');
            btn.disabled = true;
        } else {
            if (btnText) btnText.style.display = 'block';
            if (loader) loader.classList.add('hidden');
            btn.disabled = false;
        }
    }

    function showNotification(message, type) {
        const notifEl = document.getElementById('notification');
        const msgEl = document.getElementById('notif-message');

        if (notifEl && msgEl) {
            msgEl.textContent = message;
            notifEl.className = `notification ${type}`; // 'error' or 'success'
            notifEl.classList.remove('hidden');

            // Auto hide after 5 seconds
            setTimeout(hideNotification, 5000);
        }
    }

    function hideNotification() {
        if (notification) notification.classList.add('hidden');
    }
});
