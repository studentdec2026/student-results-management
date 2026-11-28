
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
        return this.#grades.reduce((sum, grade) => sum + grade, 0) / 3;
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
const students = [
    new Student(101, "Ahmed", [80, 75, 90], 90),
    new Student(102, "Mohamed", [45, 40, 48], 80),
    new Student(103, "Ali", [40, 45, 42], 70),
    new Student(104, "Omar", [95, 90, 85], 95)
];

// Generate Student Reports Using Map
const studentReports = students.map(student => ({
    seatNumber: student.seatNumber,
    name: student.name,
    average: student.getAverage(),
    grade: student.getGrade(),
    result: student.getFinalResult(),
    attendance: student.attendance
}));

// Filter Successful Students
const successfulStudents = students.filter(student =>
    student.getFinalResult() === "Pass"
);

// Committee of Mercy Using Filter
const mercyStudents = students.filter(student => {
    const average = student.getAverage();
    return average >= 40 && average < 50;
});

// Add 5 Marks Using Map
const mercyResults = mercyStudents.map(student => ({
    name: student.name,
    averageBefore: student.getAverage(),
    averageAfter: student.getAverage() + 5
}));

// Calculate Overall Average Using Reduce
const overallMercyAverage = mercyResults.length > 0
    ? mercyResults.reduce(
        (total, student) => total + student.averageAfter, 0
    ) / mercyResults.length
    : 0;

// Display Results
console.log("Student Reports:", studentReports);
console.log("Successful Students:", successfulStudents);
console.log("Mercy Students:", mercyResults);
console.log("Number of Mercy Students:", mercyResults.length);
console.log("Overall Mercy Average:", overallMercyAverage);
