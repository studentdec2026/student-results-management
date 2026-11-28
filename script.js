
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

        if (!Array.isArray(grades) || grades.length !== 5) {
            throw new Error("Student must have exactly 5 grades");
        }

        if (grades.some(grade =>
            !Number.isFinite(grade) || grade < 0 || grade > 100
        )) {
            throw new Error("Grades must be between 0 and 100");
        }

        if (!Number.isFinite(attendance) ||
            attendance < 0 || attendance > 100) {
            throw new Error("Attendance must be between 0 and 100");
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

        if (average >= 90) {
            return "A";
        } else if (average >= 80) {
            return "B";
        } else if (average >= 70) {
            return "C";
        } else if (average >= 60) {
            return "D";
        } else if (average >= 50) {
            return "E";
        } else {
            return "F";
        }
    }

    getFinalResult() {
        if (
            this.getAverage() >= 50 &&
            this.#attendance >= 75
        ) {
            return "Pass";
        } else {
            return "Fail";
        }
    }
}

const students = [
    new Student(101, "Ahmed", [80, 75, 90, 85, 70], 90),
    new Student(102, "Mohamed", [65, 70, 60, 75, 80], 80),
    new Student(103, "Ali", [40, 45, 42, 48, 44], 70),
    new Student(104, "Omar", [95, 90, 85, 92, 98], 95)
];

console.log("Students:", students);

const studentReports = students.map(student => {
    return {
        seatNumber: student.seatNumber,
        name: student.name,
        average: student.getAverage(),
        grade: student.getGrade(),
        result: student.getFinalResult(),
        attendance: student.attendance
    };
});

console.log("Student Reports:", studentReports);

const successfulStudents = students.filter(student => {
    return student.getFinalResult() === "Pass";
});

console.log("Successful Students:", successfulStudents);
