// ─── Login Page Logic (LocalStorage NO BACKEND) ─────────────
// Handles form submission, LocalStorage validation, and redirection.

// ─── DOM References ────────────────────────────────────────────
const loginForm     = document.getElementById('login-form');
const emailInput    = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberMe    = document.getElementById('remember-me');
const btnLogin      = document.getElementById('btn-login');
const messageDiv    = document.getElementById('message');
const msgText       = document.getElementById('msg-text');
const toggleBtn     = document.getElementById('toggle-password');

// ─── Auto-redirect if already logged in ────────────────────────
// If a valid token exists, skip the login page and go to dashboard.
window.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('authToken');
    if (token) {
        window.location.href = 'dashboard.html';
    }

    // Check if there's a signup success message to display
    const signupSuccess = sessionStorage.getItem('signupSuccess');
    if (signupSuccess) {
        showMessage(signupSuccess, 'success');
        sessionStorage.removeItem('signupSuccess');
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

    // Toggle eye icons
    toggleBtn.querySelector('.eye-open').style.display  = isPassword ? 'none' : 'block';
    toggleBtn.querySelector('.eye-closed').style.display = isPassword ? 'block' : 'none';
});

// ─── Form Submission Handler ───────────────────────────────────
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    hideMessage();

    const email    = emailInput.value.trim();
    const password = passwordInput.value;

    // 1. Basic client-side validation
    if (!email || !password) {
        return showMessage('Please fill in all fields.');
    }

    // 2. Show loading state
    btnLogin.disabled = true;
    btnLogin.innerHTML = '<div class="spinner"></div><span>Signing in...</span>';

    setTimeout(() => {
        try {
            // 3. Find user in LocalStorage
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);

            if (!user) {
                // Login failed
                showMessage('Invalid email or password.');
                resetLoginButton();
                return;
            }

            // 4. Login successful — store the dummy token and user info
            localStorage.setItem('authToken', 'dummy_token_' + Date.now().toString(36));
            localStorage.setItem('userName', user.name);
            localStorage.setItem('currentUserEmail', user.email);

            // 5. If "Remember Me" is checked, also store email for convenience
            if (rememberMe.checked) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }

            // 6. Show success and redirect
            showMessage('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 800);

        } catch (error) {
            console.error('Login Error:', error);
            showMessage('An error occurred. Please try again.');
            resetLoginButton();
        }
    }, 800); // Simulate network delay
});

function resetLoginButton() {
    // Reset button state
    btnLogin.disabled = false;
    btnLogin.innerHTML = `
        <span>Sign In</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
        </svg>
    `;
}

// ─── Pre-fill Remembered Email ─────────────────────────────────
const rememberedEmail = localStorage.getItem('rememberedEmail');
if (rememberedEmail) {
    emailInput.value = rememberedEmail;
    rememberMe.checked = true;
}
