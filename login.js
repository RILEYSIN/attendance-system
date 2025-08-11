document.getElementById('login-form').addEventListener('submit', function(event) {
    // 1. Prevent the form from submitting normally
    event.preventDefault();
    const messageEl = document.getElementById('form-message');

    // Helper function to show messages
    function showMessage(message, isError = true) {
        messageEl.textContent = message;
        messageEl.className = isError ? 'form-message error' : 'form-message success'; // You can add a 'success' class if needed
    }

    // Hide message on new submission
    messageEl.style.display = 'none';

    // 2. Get form data
    const studentId = document.getElementById('studentId').value.trim();
    const password = document.getElementById('password').value.trim();

    // 3. Simple Front-end Validation
    if (studentId === "" || password === "") {
        showMessage("Please enter both Student ID and Password.");
        return;
    }

    // 4. Get students from localStorage
    const students = JSON.parse(localStorage.getItem('attendanceAppStudents')) || {};
    const student = students[studentId];

    // 5. Verify credentials
    if (student && student.password === password) {
        // Credentials are correct
        sessionStorage.setItem('loggedInStudentId', studentId);
        // No need for a success message, just redirect
        window.location.href = "student-dashboard.html";
    } else {
        // Invalid credentials
        showMessage("Invalid Student ID or Password. Please try again.");
    }
});