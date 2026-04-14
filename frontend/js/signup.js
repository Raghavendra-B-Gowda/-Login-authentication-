// ─── Signup Page Logic (LocalStorage NO BACKEND) ─────────────
// Handles form validation, user storage in LocalStorage, and redirection.

// ─── DOM References ────────────────────────────────────────────
const signupForm       = document.getElementById('signup-form');
const nameInput        = document.getElementById('name');
const emailInput       = document.getElementById('email');
const passwordInput    = document.getElementById('password');
const confirmInput     = document.getElementById('confirm-password');
const btnSignup        = document.getElementById('btn-signup');
const messageDiv       = document.getElementById('message');
const msgText          = document.getElementById('msg-text');
const toggleBtn        = document.getElementById('toggle-password');

// ─── Auto-redirect if already logged in ────────────────────────
window.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('authToken');
    if (token) {
        window.location.href = 'dashboard.html';
    }
});

// ─── Show Message Helper ───────────────────────────────────────
function showMessage(text, type = 'error') {
    msgText.textContent = text;
    messageDiv.className = `message show ${type}`;
}

function hideMessage() {
    messageDiv.className = 'message';
}

// ─── Password Toggle ───────────────────────────────────────────
toggleBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';

    toggleBtn.querySelector('.eye-open').style.display  = isPassword ? 'none' : 'block';
    toggleBtn.querySelector('.eye-closed').style.display = isPassword ? 'block' : 'none';
});

// ─── Form Submission Handler ───────────────────────────────────
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    hideMessage();

    const name     = nameInput.value.trim();
    const email    = emailInput.value.trim();
    const password = passwordInput.value;
    const confirm  = confirmInput.value;

    // ── Client-Side Validation ─────────────────────────────────

    // 1. All fields required
    if (!name || !email || !password || !confirm) {
        return showMessage('Please fill in all fields.');
    }

    // 2. Name length
    if (name.length < 2) {
        return showMessage('Name must be at least 2 characters.');
    }

    // 3. Email format
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
        return showMessage('Please enter a valid email address.');
    }

    // 4. Password minimum length
    if (password.length < 6) {
        return showMessage('Password must be at least 6 characters.');
    }

    // 5. Passwords must match
    if (password !== confirm) {
        return showMessage('Passwords do not match.');
    }

    // ── Show loading state ─────────────────────────────────────
    btnSignup.disabled = true;
    btnSignup.innerHTML = '<div class="spinner"></div><span>Creating account...</span>';

    setTimeout(() => {
        try {
            // 6. Check if user already exists
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const existingUser = users.find(u => u.email === email);

            if (existingUser) {
                showMessage('An account with this email already exists.');
                resetSignupButton();
                return;
            }

            // 7. Save new user
            const newUser = {
                id: 'user_' + Date.now().toString(36) + Math.random().toString(36).substr(2),
                name,
                email,
                password, // In a real app, never store plain text passwords in localStorage!
                createdAt: new Date().toISOString()
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));

            // 8. Registration successful — redirect to login with success message
            showMessage('Account created successfully! Redirecting to login...', 'success');

            // Store a temporary success message for the login page
            sessionStorage.setItem('signupSuccess', 'Account created! Please sign in with your credentials.');

            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);

        } catch (error) {
            console.error('Signup Error:', error);
            showMessage('An error occurred. Please try again.');
            resetSignupButton();
        }
    }, 800); // Simulate network delay
});

function resetSignupButton() {
    btnSignup.disabled = false;
    btnSignup.innerHTML = `
        <span>Create Account</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
        </svg>
    `;
}
