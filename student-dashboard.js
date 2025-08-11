// This state is now controlled by localStorage, set by the admin dashboard.
let isAttendanceOpen = false;

// --- DOM Element References ---
const welcomeMessageEl = document.getElementById('welcome-message');
const attendanceStatusEl = document.getElementById('attendance-status');
const markPresentBtn = document.getElementById('mark-present-btn');
const feedbackMessageEl = document.getElementById('feedback-message');
const historyTableBody = document.getElementById('history-table-body');
const logoutBtn = document.getElementById('logout-btn');

// --- Functions ---

// Function to get the current student's ID from session storage
function getLoggedInStudentId() {
    const studentId = sessionStorage.getItem('loggedInStudentId');
    // The security check that redirects non-logged-in users has been temporarily removed as requested.
    return studentId;
}

// Function to render the student's attendance history
function renderHistory(studentHistory) {
    historyTableBody.innerHTML = ''; // Clear previous entries
    if (!studentHistory || studentHistory.length === 0) {
        historyTableBody.innerHTML = '<tr><td colspan="3">No attendance history found.</td></tr>';
        return;
    }

    studentHistory.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${record.date}</td>
            <td class="status-${record.status.toLowerCase()}">${record.status}</td>
            <td>${record.timeIn || 'N/A'}</td>
        `;
        historyTableBody.appendChild(row);
    });
}

// Function to update the UI based on the global attendance status
function updateAttendanceStatusUI() {
    if (isAttendanceOpen) {
        attendanceStatusEl.textContent = 'Open';
        attendanceStatusEl.className = 'open';
        markPresentBtn.disabled = false;
    } else {
        attendanceStatusEl.textContent = 'Closed';
        attendanceStatusEl.className = 'closed';
        markPresentBtn.disabled = true;
    }
}

// Function to handle marking attendance
function markAttendance() {
    const studentId = getLoggedInStudentId();
    if (!studentId) return;

    // Get all students from storage
    const students = JSON.parse(localStorage.getItem('attendanceAppStudents')) || {};
    const student = students[studentId];
    
    if (!student) return;

    // Check if already marked present today
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD format
    const alreadyMarked = student.history.some(record => record.date === today && record.status === 'Present');

    if (alreadyMarked) {
        feedbackMessageEl.textContent = "You have already marked your attendance for today.";
        feedbackMessageEl.style.color = '#1e3a8a';
        markPresentBtn.disabled = true;
        return;
    }

    // Simulate marking present
    const timeIn = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    const newRecord = { date: today, status: 'Present', timeIn: timeIn };
    
    student.history.unshift(newRecord); // Add to the top of the history
    
    // IMPORTANT: Save the entire updated students object back to localStorage
    localStorage.setItem('attendanceAppStudents', JSON.stringify(students));
    
    // Update UI
    feedbackMessageEl.textContent = `Successfully marked present at ${timeIn}!`;
    feedbackMessageEl.style.color = '#16a34a';
    markPresentBtn.disabled = true;
    renderHistory(student.history);
}

// Function to handle logout
function logout() {
    sessionStorage.removeItem('loggedInStudentId');
    window.location.href = 'login.html';
}

// --- Initial Setup ---
document.addEventListener('DOMContentLoaded', () => {
    const studentId = getLoggedInStudentId();
    if (!studentId) return; // Stop execution if no one is logged in

    // Get all students and find the current one
    const students = JSON.parse(localStorage.getItem('attendanceAppStudents')) || {};
    const studentData = students[studentId];

    if (studentData) {
        welcomeMessageEl.textContent = `Welcome, ${studentData.name}!`;
        renderHistory(studentData.history);
    } else {
        // This case might happen if data is cleared, or an invalid ID is in sessionStorage
        welcomeMessageEl.textContent = `Welcome! (Could not find student data)`;
    }

    // Read the shared attendance status from localStorage.
    // It's stored as a string 'true' or 'false', so we must compare.
    const statusFromStorage = localStorage.getItem('attendanceStatus');
    isAttendanceOpen = statusFromStorage === 'true';

    updateAttendanceStatusUI();

    markPresentBtn.addEventListener('click', markAttendance);
    logoutBtn.addEventListener('click', logout);
});
