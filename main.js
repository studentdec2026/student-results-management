
class Student {
    #seatNumber;
    #name;
    #grades;
    #attendance;

    constructor(seatNumber, name, grades, attendance) {
        this.seatNumber = seatNumber;
        this.name = name;
        this.grades = grades;
        this.attendance = attendance;
    }

    get seatNumber() {
        return this.#seatNumber;
    }

    set seatNumber(value) {
        if (value === "" || !Number.isInteger(Number(value)) || Number(value) <= 0) {
            throw new Error("Seat number must be a positive integer.");
        }
        this.#seatNumber = Number(value);
    }

    get name() {
        return this.#name;
    }

    set name(value) {
        if (!value || !value.trim()) {
            throw new Error("Student name cannot be empty.");
        }
        this.#name = value.trim();
    }

    get grades() {
        return [...this.#grades];
    }

    set grades(value) {
        if (!Array.isArray(value) || value.length !== 5) {
            throw new Error("Exactly 5 grades are required.");
        }

        if (value.some(grade =>
            grade === "" ||
            !Number.isFinite(Number(grade)) ||
            Number(grade) < 0 ||
            Number(grade) > 100
        )) {
            throw new Error("Each grade must be between 0 and 100.");
        }

        this.#grades = value.map(Number);
    }

    get attendance() {
        return this.#attendance;
    }

    set attendance(value) {
        if (
            value === "" ||
            !Number.isFinite(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("Attendance must be between 0 and 100.");
        }

        this.#attendance = Number(value);
    }

    getAverage() {
        return this.#grades.reduce((total, grade) => total + grade, 0) / 5;
    }

    getGrade() {
        const average = this.getAverage();

        if (average >= 90) return "A";
        else if (average >= 80) return "B";
        else if (average >= 70) return "C";
        else if (average >= 60) return "D";
        else if (average >= 50) return "E";
        else return "F";
    }

    getFinalResult() {
        return this.getAverage() >= 50 && this.#attendance >= 75
            ? "Passed"
            : "Failed";
    }
}

// Students Array
let studentsList = [];

// Save Students
function saveStudents() {
    const data = studentsList.map(student => ({
        seatNumber: student.seatNumber,
        name: student.name,
        grades: student.grades,
        attendance: student.attendance
    }));

    localStorage.setItem("studentsList", JSON.stringify(data));
}

// Load Students
function loadStudents() {
    try {
        const savedData = JSON.parse(
            localStorage.getItem("studentsList") || "[]"
        );

        studentsList = savedData.map(student =>
            new Student(
                student.seatNumber,
                student.name,
                student.grades,
                student.attendance
            )
        );
    } catch (error) {
        studentsList = [];
    }

    displayStudents();
}

// HTML Elements
const seatNumberInput = document.getElementById("seatNumber");
const studentNameInput = document.getElementById("studentName");
const attendanceInput = document.getElementById("attendance");
const addStudentButton = document.getElementById("addStudent");
const messageBox = document.getElementById("message");
const studentsTable = document.getElementById("studentsList");
const activateMercyButton = document.getElementById("activateMercy");
const mercyReport = document.getElementById("mercyReport");
const clearStudentsButton = document.getElementById("clearStudents");

// Add Student
addStudentButton.onclick = function () {
    try {
        const grades = [
            document.getElementById("grade1").value,
            document.getElementById("grade2").value,
            document.getElementById("grade3").value,
            document.getElementById("grade4").value,
            document.getElementById("grade5").value
        ];

        const seatNumber = seatNumberInput.value;
        const name = studentNameInput.value;
        const attendance = attendanceInput.value;

        if (
            seatNumber === "" ||
            name.trim() === "" ||
            attendance === "" ||
            grades.some(grade => grade === "")
        ) {
            throw new Error("Please fill in all fields.");
        }

        if (studentsList.some(student =>
            student.seatNumber === Number(seatNumber)
        )) {
            throw new Error("This seat number already exists.");
        }

        const student = new Student(
            seatNumber,
            name,
            grades,
            attendance
        );

        studentsList.push(student);

        saveStudents();
        displayStudents();

        messageBox.innerHTML = `
            <div class="alert alert-success">
                Student ${student.name} added successfully.
            </div>
        `;

        seatNumberInput.value = "";
        studentNameInput.value = "";
        attendanceInput.value = "";

        for (let i = 1; i <= 5; i++) {
            document.getElementById(`grade${i}`).value = "";
        }

    } catch (error) {
        messageBox.innerHTML = `
            <div class="alert alert-danger">
                ${error.message}
            </div>
        `;
    }
};

// Display Students
function displayStudents() {
    studentsTable.innerHTML = studentsList.map(student => `
        <tr>
            <td>${student.seatNumber}</td>
            <td>${student.name}</td>
            <td>${student.getAverage().toFixed(2)}</td>
            <td>${student.getGrade()}</td>
            <td>${student.attendance}%</td>
            <td>${student.getFinalResult()}</td>
        </tr>
    `).join("");
}

// Clear All Students
clearStudentsButton.onclick = function () {
    if (studentsList.length === 0) {
        messageBox.innerHTML = `
            <div class="alert alert-warning">
                There are no students to delete.
            </div>
        `;
        return;
    }

    const confirmation = confirm(
        "Are you sure you want to delete all students?"
    );

    if (confirmation) {
        studentsList = [];

        localStorage.removeItem("studentsList");

        displayStudents();

        mercyReport.innerHTML = "";

        messageBox.innerHTML = `
            <div class="alert alert-success">
                All students have been deleted successfully.
            </div>
        `;
    }
};

// Activate Committee of Mercy
activateMercyButton.onclick = function () {
    const mercyStudents = studentsList.filter(student =>
        student.getAverage() >= 40 &&
        student.getAverage() <= 49
    );

    const adjustedStudents = mercyStudents.map(student => {
        const newGrades = student.grades.map(grade =>
            Math.min(grade + 5, 100)
        );

        const newAverage = newGrades.reduce(
            (total, grade) => total + grade, 0
        ) / newGrades.length;

        return {
            name: student.name,
            newAverage: newAverage
        };
    });

    const totalAverage = adjustedStudents.reduce(
        (total, student) => total + student.newAverage, 0
    );

    const generalAverage = adjustedStudents.length > 0
        ? totalAverage / adjustedStudents.length
        : 0;

    const names = adjustedStudents.map(student => `
        <li>
            ${student.name} - New Average:
            ${student.newAverage.toFixed(2)}
        </li>
    `).join("");

    mercyReport.innerHTML = `
        <div class="alert alert-info">
            <h5>Committee of Mercy Report</h5>
            <p>
                <strong>Number of eligible students:</strong>
                ${adjustedStudents.length}
            </p>
            <p><strong>Students names and new averages:</strong></p>
            <ul>
                ${names || "<li>No eligible students.</li>"}
            </ul>
            <p>
                <strong>General average after mercy:</strong>
                ${generalAverage.toFixed(2)}
            </p>
        </div>
    `;
};

// Load Students on Page Opening
loadStudents();
// Clear All Students
clearStudentsButton.onclick = function () {
    if (studentsList.length === 0) {
        messageBox.innerHTML = `
            <div class="alert alert-warning">
                There are no students to delete.
            </div>
        `;
        return;
    }

    const confirmation = confirm(
        "Are you sure you want to delete all students?"
    );

    if (confirmation) {
        studentsList = [];

        localStorage.removeItem("studentsList");

        displayStudents();

        mercyReport.innerHTML = "";

        messageBox.innerHTML = `
            <div class="alert alert-success">
                All students have been deleted successfully.
            </div>
        `;
    }
};
