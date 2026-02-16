/**
 * Authentication Service for Placement Suite
 * Handles user session management using localStorage.
 */

const AUTH_KEY = 'placement_suite_user';
const USERS_KEY = 'placement_suite_users';

const Auth = {
    /**
     * Register a new user
     * @param {string} name 
     * @param {string} email 
     * @param {string} password 
     * @param {string} role 'user' | 'admin'
     * @returns {object} result { success: boolean, message: string }
     */
    signup: (name, email, password, role = 'user') => {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');

        if (users.find(u => u.email === email)) {
            return { success: false, message: 'User already exists with this email.' };
        }

        const newUser = { id: Date.now(), name, email, password, role };
        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        // Auto login after signup
        Auth.login(email, password);
        return { success: true, message: 'Account created successfully.' };
    },

    /**
     * Login a user
     * @param {string} email 
     * @param {string} password 
     * @returns {object} result { success: boolean, message: string }
     */
    login: (email, password) => {
        // Mock Admin Check
        if (email === 'admin@kodnest.com' && password === 'admin123') {
            const adminUser = { id: 1, name: 'Admin', email, role: 'admin' };
            localStorage.setItem(AUTH_KEY, JSON.stringify(adminUser));
            return { success: true, message: 'Welcome Admin!' };
        }

        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Store user without password
            const { password, ...safeUser } = user;
            localStorage.setItem(AUTH_KEY, JSON.stringify(safeUser));
            return { success: true, message: `Welcome back, ${user.name}!` };
        }

        return { success: false, message: 'Invalid email or password.' };
    },

    /**
     * Logout the current user
     */
    logout: () => {
        localStorage.removeItem(AUTH_KEY);
        window.location.href = 'login.html';
    },

    /**
     * Get current logged in user
     * @returns {object|null}
     */
    getUser: () => {
        return JSON.parse(localStorage.getItem(AUTH_KEY));
    },

    /**
     * Check if user is authenticated
     * @returns {boolean}
     */
    isAuthenticated: () => {
        return !!localStorage.getItem(AUTH_KEY);
    },

    /**
     * Enforce authentication on a page
     * Redirects to login if not authenticated
     */
    requireAuth: () => {
        if (!Auth.isAuthenticated()) {
            window.location.href = 'login.html';
        }
    }
};

// Expose Auth globally
window.Auth = Auth;
