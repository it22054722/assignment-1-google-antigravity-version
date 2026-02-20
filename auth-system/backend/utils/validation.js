/**
 * Validates email format using regex
 * @param {string} email
 * @returns {boolean}
 */
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
};

/**
 * Validates registration input
 * @param {string} username
 * @param {string} email
 * @param {string} password
 * @returns {string|null} Error message or null if valid
 */
const validateRegisterInput = (username, email, password) => {
    if (!username || !email || !password) {
        return "All fields are required.";
    }

    // UPDATE: Check for spaces in username
    if (/\s/.test(username)) {
        return "Username cannot contain spaces.";
    }

    if (username.length < 3) {
        return "Username must be at least 3 characters long.";
    }

    if (!validateEmail(email)) {
        return "Please provide a valid email address.";
    }

    if (password.length < 6) {
        return "Password must be at least 6 characters long.";
    }

    // UPDATE: Password complexity (at least one number)
    const hasNumber = /\d/.test(password);
    if (!hasNumber) {
        return "Password must contain at least one number.";
    }

    return null;
};

module.exports = {
    validateRegisterInput,
    validateEmail
};
