 document.getElementById('signup-form').addEventListener('submit', async function(event) { // Make the function async
    // 1. Prevent the form from submitting normally
    event.preventDefault();

    // 2. Get form data
    const name = document.getElementById('name').value.trim();
    const studentId = document.getElementById('studentId').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirm-password').value.trim();

    // 3. Simple Front-end Validation
    if (name === "" || studentId === "" || password === "" || confirmPassword === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match. Please try again.");
        return;
    }

    // 4. Create a data object to send to the server
    const userData = {
        name: name,
        studentId: studentId,
        password: password
    };

    // 5. Send the data to the backend API using async/await
    try {
        const response = await fetch('/api/signup', { // This is the new part
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        const result = await response.json();

        if (!response.ok) {
            // Server returned an error (e.g., 409 Conflict for duplicate ID)
            throw new Error(result.message || 'An error occurred during sign up.');
        }

        // Handle success
        alert(result.message || "Sign up successful! You can now log in.");
        window.location.href = 'login.html';

    } catch (error) {
        // Handle network errors or errors thrown from the try block
        console.error('Sign-up Error:', error);
        // You would use your improved feedback system here instead of alert
        alert(error.message);
    }
});