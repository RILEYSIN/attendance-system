document.getElementById('admin-login-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // --- Hardcoded Admin Credentials ---
    // In a real application, these would be verified by a server.
    const ADMIN_USERNAME = 'admin';
    const ADMIN_PASSWORD = 'password123';

    // Get form data
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // Simple validation
    if (username === "" || password === "") {
        alert("Please enter both username and password.");
        return;
    }

    // Verify credentials
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        // Set a flag in session storage to indicate admin is logged in
        sessionStorage.setItem('isAdminLoggedIn', 'true');
        alert("Admin login successful! Redirecting to the dashboard.");
        window.location.href = "index.html";
    } else {
        alert("Invalid username or password.");
    }
});