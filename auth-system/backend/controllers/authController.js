const users = require('../utils/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validateRegisterInput, validateEmail } = require('../utils/validation');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        // 1. Validate Input
        const validationError = validateRegisterInput(username, email, password);
        if (validationError) {
            res.status(400);
            throw new Error(validationError);
        }

        // 2. Check for duplicate email
        const userExists = users.find(user => user.email === email);
        if (userExists) {
            res.status(409); // Conflict
            throw new Error('User with this email already exists');
        }

        // 3. Hash password
        // Using 10 salt rounds as requested
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 4. Create user
        const newUser = {
            id: Date.now().toString(), // Simple ID generation
            username,
            email,
            password: hashedPassword,
            createdAt: new Date()
        };

        // 5. Save to "database"
        users.push(newUser);

        // 6. Respond
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email
            }
        });

    } catch (error) {
        next(error);
    }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // 1. Check for empty fields
        if (!email || !password) {
            res.status(400);
            throw new Error('Please provide email and password');
        }

        // 2. Check if user exists
        const user = users.find(u => u.email === email);

        // 3. Check password
        if (user && (await bcrypt.compare(password, user.password))) {
            // 4. Generate JWT
            const token = jwt.sign(
                { id: user.id, email: user.email },
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );

            res.status(200).json({
                success: true,
                message: 'Login successful',
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email
                }
            });
        } else {
            res.status(401);
            throw new Error('Invalid email or password');
        }

    } catch (error) {
        next(error);
    }
};

module.exports = {
    registerUser,
    loginUser
};
