# Login Authentication Web App (Local Only)

A simple, secure, purely frontend-based authentication system built with **Vanilla HTML, CSS, and JavaScript**. This app uses the browser's native `localStorage` API to simulate user registration, login states, and a protected dashboard route completely without a server. 

## ✨ Features

- 🔐 User Registration & Login
- 🔑 Simulated Session Auth (`localStorage`)
- 👁️ Password Show/Hide Toggle
- 💾 "Remember Me" functionality
- 📱 Responsive Design
- 🚪 Protected Dashboard Route
- 🚀 Clean, Modern UI
- ❌ No Backend or External Database Needed

## 📁 Project Structure

```
login-auth-app/
├── README.md
└── frontend/
    ├── css/
    │   └── style.css          # All styling rules
    ├── js/
    │   ├── login.js           # Login validation logic
    │   ├── signup.js          # User registration logic
    │   └── dashboard.js       # Protected logic for user data display
    ├── login.html             # The Login page UI
    ├── signup.html            # The Registration page UI
    └── dashboard.html         # The Dashboard page UI
```

## 🚀 Setup Instructions

Because this app works entirely locally inside your browser, there is **zero installation required**. 

### Step 1: Open the App
Navigate into the `frontend` folder and double click on `login.html` (or `signup.html`) to open the app inside your native browser (e.g. Chrome, Edge, Firefox, Safari).

### Step 2: Test the Flow
1. **Sign up**: Go to the Create Account page and provide a generic Name, Email, and Password.
2. **Login**: You will be redirected to the sign-in page. Enter the email and password you just made.
3. **Dashboard**: Observe your credentials securely displayed on the protected dashboard route.

## ⚠️ Note on Security
This app was built purely for layout testing and demonstration. Saving user credentials in plaintext within browser `localStorage` should **never** be done in an actual production environment. An actual production app would store a hashed password on a server.
