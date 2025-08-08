document.addEventListener('DOMContentLoaded', function () {
    // Reference to the right-side display section
    const right = document.querySelector('.right');

    // Reference to the student registration form
    const studentForm = document.getElementById('student_details_form');

    // Variable to track which record is being edited (-1 means adding new)
    let editIndex = -1;

    // Event listener for form submission (Add / Update student record)
    studentForm.addEventListener('submit', function (e) {
        e.preventDefault();// Prevent page reload on form submit

        // Get values from form input fields
        const studentName = document.getElementById('studentName').value;
        const studentId = document.getElementById('studentId').value;
        const email = document.getElementById('emailId').value;
        const contact = document.getElementById('contactNumber').value;
        // Validate the form data
        if (!validationData(studentName, studentId, email, contact)) {
            return; // Stop submission if validation fails
        }

        // Retrieve existing student records from localStorage
        const studentData = JSON.parse(localStorage.getItem('studentFormData')) || [];

        // Duplicate ID check (only when adding a new student)
        if (editIndex === -1 && studentData.some(student => student.studentId === studentId)) {
            alert("A student with this ID already exists. Please use a different ID.");
            return;
        }

        // If editing, update the existing record
        if (editIndex !== -1) {
            // Update existing record
            studentData[editIndex] = { studentName, studentId, email, contact };
            alert("Student details updated successfully ✅");
            editIndex = -1;// Reset edit mode
        } else {
            // Add new record
            studentData.push({ studentName, studentId, email, contact });
            alert("Student added successfully ✅");
        }

        // Save the updated array back to localStorage
        localStorage.setItem('studentFormData', JSON.stringify(studentData));
        // Clear the form fields after submission
        studentForm.reset();
        // Refresh the table display with updated data
        displayStudentData();
    });

    //Function to validate the form data
    function validationData(studentName, studentId, email, contact) {
        const nameRegex = /^[a-zA-Z\s]+$/;
        const idRegex = /^\d+$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const contactRegex = /^\d{10}$/;

        if (!nameRegex.test(studentName)) {
            alert("Invalid name. Please enter a valid name.");
            return false;
        }
        if (!idRegex.test(studentId)) {
            alert("Invalid ID. Please enter a valid ID.");
            return false;
        }
        if (!emailRegex.test(email)) {
            alert("Invalid email. Please enter a valid email.");
            return false;
        }
        if (!contactRegex.test(contact)) {
            alert("Invalid contact number. Please enter a valid contact number.");
            return false;
        }
        return true;
    }

    //Function to display student data
    function displayStudentData() {
        //Retrieve data from localStorage
        const studentData = JSON.parse(localStorage.getItem('studentFormData')) || [];

        // Generate table content for the right display area
        let tableContent = `<h2>Student Records</h2>`;
        if (studentData.length > 0) {
            tableContent += `<table>`;
            tableContent += `
                        <tr>
                            <th>Name</th>
                            <th>ID</th>
                            <th>Email</th>
                            <th>Contact</th>
                        </tr>
                `;
            //Iterate through student data and create table rows
            studentData.forEach((student, idx) => {
                tableContent += `
                        <tr>
                            <td>${student.studentName}</td>
                            <td>${student.studentId}</td>
                            <td>${student.email}</td>
                            <td>${student.contact}</td>
                            <td><button type="submit" class="delete-btn" data-index="${idx}">Delete</button>
                            <button type="submit" class="edit-btn" data-index="${idx}">Edit</button>
                            </td>
                        </tr>
                    `;
            });

            tableContent += `</table>`;
        }
        right.innerHTML = tableContent;
    }

    // Function to handle table button clicks (Edit/Delete actions)
    function handleTableClick(e) {
        e.preventDefault();
        console.log(e.target);
        const target = e.target;
        const index = target.getAttribute('data-index');// Get row index
        if (target.classList.contains('delete-btn')) {
        const studentData = JSON.parse(localStorage.getItem('studentFormData')) || [];
        const studentName = studentData[index].studentName; // For a nicer message

        if (confirm(`Are you sure you want to delete ${studentName}?`)) {
            studentData.splice(index, 1);// Remove student
            localStorage.setItem('studentFormData', JSON.stringify(studentData));
            displayStudentData();
            alert(`Student "${studentName}" deleted successfully ✅`);
        }
    } else if (target.classList.contains('edit-btn')) {
        const studentData = JSON.parse(localStorage.getItem('studentFormData')) || [];
        const student = studentData[index];

        // Fill form fields with existing data for editing
        document.getElementById('studentName').value = student.studentName;
        document.getElementById('studentId').value = student.studentId;
            document.getElementById('emailId').value = student.email;
            document.getElementById('contactNumber').value = student.contact;
            editIndex = index; // Set the edit index
        }
    }
    // Attach event listener to the right section for handling table button clicks
    right.addEventListener('click', handleTableClick);
});