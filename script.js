document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Element References ---
    const statusSpan = document.getElementById('attendance-status');
    const toggleBtn = document.getElementById('toggle-attendance-btn');
    const tableBody = document.getElementById('attendance-table-body');
    const searchInput = document.getElementById('student-search');
    const logoutBtn = document.getElementById('admin-logout-btn');

    // --- State Management ---
    // Read the initial state from localStorage, defaulting to false (closed).
    // localStorage stores strings, so we compare with 'true'.
    let isAttendanceOpen = localStorage.getItem('attendanceStatus') === 'true';

    // --- Functions ---

    // Updates the UI based on the current attendance state
    function updateUI() {
        if (isAttendanceOpen) {
            statusSpan.textContent = 'Open';
            statusSpan.style.color = '#16a34a'; // Green
            toggleBtn.textContent = 'Close Attendance';
            toggleBtn.style.backgroundColor = '#dc2626'; // Red
        } else {
            statusSpan.textContent = 'Closed';
            statusSpan.style.color = '#dc2626'; // Red
            toggleBtn.textContent = 'Open Attendance';
            toggleBtn.style.backgroundColor = '#16a34a'; // Green
        }
    }

    // Toggles the attendance state and updates localStorage
    function toggleAttendance() {
        isAttendanceOpen = !isAttendanceOpen; // Flip the state
        localStorage.setItem('attendanceStatus', isAttendanceOpen); // Save to localStorage
        updateUI(); // Update the display
        console.log(`Attendance is now ${isAttendanceOpen ? 'Open' : 'Closed'}`);
    }

    // Handles admin logout
    function adminLogout() {
        sessionStorage.removeItem('isAdminLoggedIn');
        window.location.href = 'admin-login.html';
    }
    
    // Renders the student data into the table from localStorage
    function renderStudentData(filter = '') {
        const students = JSON.parse(localStorage.getItem('attendanceAppStudents')) || {};
        const studentIds = Object.keys(students);
        tableBody.innerHTML = ''; // Clear existing rows

        if (studentIds.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="5">No students have signed up yet.</td></tr>';
            return;
        }

        const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
        let renderedCount = 0;

        studentIds.forEach(studentId => {
            const student = students[studentId];
            const filterValue = filter.toLowerCase();

            // Apply search filter
            if (filter && !student.name.toLowerCase().includes(filterValue) && !studentId.toLowerCase().includes(filterValue)) {
                return; // Skip this student if they don't match the filter
            }

            // Check today's attendance status from the student's history
            const todaysRecord = student.history.find(record => record.date === today);
            const status = todaysRecord ? todaysRecord.status : 'Absent';
            const timeIn = todaysRecord ? todaysRecord.timeIn : '-';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.name} (${studentId})</td>
                <td>${status}</td>
                <td>${timeIn}</td>
                <td>-</td>
                <td><button disabled>Actions</button></td>
            `;
            tableBody.appendChild(row);
            renderedCount++;
        });

        if (renderedCount === 0 && filter) {
            tableBody.innerHTML = '<tr><td colspan="5">No students match your search criteria.</td></tr>';
        }
    }

    // --- Initial Setup & Event Listeners ---
    searchInput.addEventListener('input', (e) => renderStudentData(e.target.value));
    toggleBtn.addEventListener('click', toggleAttendance);
    logoutBtn.addEventListener('click', adminLogout);

    // Initialize the UI and data on page load
    updateUI();
    renderStudentData(); // Initial render
});