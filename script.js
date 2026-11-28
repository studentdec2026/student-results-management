
class Student {
    #seatNumber;
    #name;
    #grades;
    #attendance;

    constructor(seatNumber, name, grades, attendance) {

        if (!Number.isInteger(seatNumber) || seatNumber <= 0) {
            throw new Error("Invalid seat number");
        }

        if (!name || name.trim() === "") {
            throw new Error("Student name is required");
        }

        if (!Array.isArray(grades) || grades.length !== 3) {
            throw new Error("Student must have exactly 3 grades");
        }

        if (grades.some(grade =>
            !Number.isFinite(grade) || grade < 0 || grade > 100
        )) {
            throw new Error("Grades must be between 0 and 100");
        }

        if (!Number.isFinite(attendance) ||
            attendance < 0 || attendance > 100) {
            throw new Error("Invalid attendance percentage");
        }

        this.#seatNumber = seatNumber;
        this.#name = name.trim();
        this.#grades = [...grades];
        this.#attendance = attendance;
    }

    get seatNumber() {
        return this.#seatNumber;
    }

    get name() {
        return this.#name;
    }

    get grades() {
        return [...this.#grades];
    }

    get attendance() {
        return this.#attendance;
    }

    getAverage() {
        return this.#grades.reduce(
            (sum, grade) => sum + grade, 0
        ) / this.#grades.length;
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
        return this.getAverage() >= 50 &&
            this.#attendance >= 75 ? "Pass" : "Fail";
    }
}


// Create Four Students

let students = [
    new Student(101, "Ahmed", [80, 75, 90], 90),
    new Student(102, "Mohamed", [45, 40, 48], 80),
    new Student(103, "Ali", [40, 45, 42], 70),
    new Student(104, "Omar", [95, 90, 85], 95)
];


// Display Message

function showMessage(message, type) {
    const messageBox = document.getElementById("message");

    messageBox.textContent = message;
    messageBox.className = `alert alert-${type} mb-3`;
}


// Render Students Results Using DOM

function displayStudents() {

    const studentsList = document.getElementById("studentsList");

    studentsList.innerHTML = "";

    // Map
    const studentReports = students.map(student => ({
        seatNumber: student.seatNumber,
        name: student.name,
        average: student.getAverage(),
        grade: student.getGrade(),
        attendance: student.attendance,
        result: student.getFinalResult()
    }));

    studentReports.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.seatNumber,
            student.name,
            student.average.toFixed(2),
            student.grade,
            student.attendance + "%",
            student.result
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        studentsList.appendChild(row);
    });


    // Filter Successful Students

    const successfulStudents = students.filter(student =>
        student.getFinalResult() === "Pass"
    );

    const failedStudents = students.filter(student =>
        student.getFinalResult() === "Fail"
    );


    // Update Statistics

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("passedStudents").textContent =
        successfulStudents.length;

    document.getElementById("failedStudents").textContent =
        failedStudents.length;


    // Committee of Mercy

    const mercyStudents = students.filter(student => {
        const average = student.getAverage();

        return average >= 40 && average < 50;
    });


    const mercyResults = mercyStudents.map(student => ({
        name: student.name,
        averageBefore: student.getAverage(),
        averageAfter: Math.min(student.getAverage() + 5, 100)
    }));


    // Display Mercy Results

    const mercyList = document.getElementById("mercyList");

    mercyList.innerHTML = "";

    mercyResults.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.name,
            student.averageBefore.toFixed(2),
            student.averageAfter.toFixed(2)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        mercyList.appendChild(row);
    });


    // Reduce

    const overallAverage = students.length > 0
        ? students.reduce(
            (total, student) => total + student.getAverage(), 0
        ) / students.length
        : 0;

    console.log("Student Reports:", studentReports);
    console.log("Successful Students:", successfulStudents);
    console.log("Failed Students:", failedStudents);
    console.log("Mercy Results:", mercyResults);
    console.log("Overall Average:", overallAverage);
}


// Add New Student Using DOM and Try-Catch

document.getElementById("addStudent").addEventListener("click", function () {

    try {

        const seatNumber = Number(
            document.getElementById("seatNumber").value
        );

        const name = document.getElementById("studentName").value;

        const grade1 = Number(
            document.getElementById("grade1").value
        );

        const grade2 = Number(
            document.getElementById("grade2").value
        );

        const grade3 = Number(
            document.getElementById("grade3").value
        );

        const attendance = Number(
            document.getElementById("attendance").value
        );

        const fields = [
            "seatNumber",
            "studentName",
            "grade1",
            "grade2",
            "grade3",
            "attendance"
        ];

        const hasEmptyField = fields.some(id =>
            document.getElementById(id).value.trim() === ""
        );

        if (hasEmptyField) {
            throw new Error("Please fill in all fields");
        }

        const duplicate = students.some(student =>
            student.seatNumber === seatNumber
        );

        if (duplicate) {
            throw new Error("Seat number already exists");
        }

        const newStudent = new Student(
            seatNumber,
            name,
            [grade1, grade2, grade3],
            attendance
        );

        students.push(newStudent);

        displayStudents();

        showMessage("Student added successfully!", "success");

        fields.forEach(id => {
            document.getElementById(id).value = "";
        });

    } catch (error) {

        showMessage(error.message, "danger");

    }

});


// Display Initial Students

displayStudents();
