// ─── Dashboard Page Logic (LocalStorage NO BACKEND) ───────
// Checks authentication, loads user profile from LocalStorage, and handles logout.

// ─── DOM References ────────────────────────────────────────────
const welcomeHeading = document.getElementById('welcome-heading');
const welcomeSubtext = document.getElementById('welcome-subtext');
const userName       = document.getElementById('user-name');
const userEmail      = document.getElementById('user-email');
const userId         = document.getElementById('user-id');
const userJoined     = document.getElementById('user-joined');
const btnLogout      = document.getElementById('btn-logout');

// ─── Authentication Check ──────────────────────────────────────
// If no token is found, redirect to the login page immediately.
const token = localStorage.getItem('authToken');
if (!token) {
    window.location.href = 'login.html';
}

// ─── Load User Profile ─────────────────────────────────────────
function loadProfile() {
    try {
        const currentUserEmail = localStorage.getItem('currentUserEmail');
        
        // Find user from local storage
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === currentUserEmail);

        if (!user) {
            // User not found — clear token and redirect to login
            localStorage.removeItem('authToken');
            localStorage.removeItem('userName');
            localStorage.removeItem('currentUserEmail');
            window.location.href = 'login.html';
            return;
        }

        // Populate the dashboard with user data
        welcomeHeading.textContent = `Welcome back, ${user.name}! 👋`;
        welcomeSubtext.textContent = 'You are securely logged in. Here\'s your account overview.';

        userName.textContent  = user.name;
        userEmail.textContent = user.email;
        userId.textContent    = user.id.substring(0, 18) + '...';

        // Format the join date nicely
        const joinDate = new Date(user.createdAt);
        userJoined.textContent = joinDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });

    } catch (error) {
        console.error('Profile Load Error:', error);
        // If an error occurs, show cached name if available
        const cachedName = localStorage.getItem('userName');
        if (cachedName) {
            welcomeHeading.textContent = `Welcome back, ${cachedName}! 👋`;
        }
    }
}

// ─── Logout Handler ────────────────────────────────────────────
// Clears all auth data and redirects to the login page.
btnLogout.addEventListener('click', () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userName');
    localStorage.removeItem('currentUserEmail');
    window.location.href = 'login.html';
});

// ─── Initialize ────────────────────────────────────────────────
loadProfile();
