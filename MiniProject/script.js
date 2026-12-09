
class Student {

    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateTotal() {
        return this.marks.reduce((total, mark) => total + mark, 0);
    }

    calculatePercentage() {
        return this.calculateTotal() / this.marks.length;
    }

    calculateGrade(percentage) {
        if (percentage >= 90) {
            return "A Grade";
        } else if (percentage >= 80) {
            return "B Grade";
        } else if (percentage >= 70) {
            return "C Grade";
        } else if (percentage >= 60) {
            return "D Grade";
        } else if (percentage >= 50) {
            return "E Grade";
        } else {
            return "F Grade";
        }
    }

    checkResult() {
        return this.marks.every(mark => mark >= 35) ? "Pass" : "Fail";
    }

    displayResult() {
        let total = this.calculateTotal();
        let percentage = this.calculatePercentage();
        let grade = this.calculateGrade(percentage);
        let result = this.checkResult();

        let output = document.getElementById("output");

        output.textContent =
            "Student Name: " + this.name + "\n" +
            "Total Marks: " + total + " / 500\n" +
            "Percentage: " + percentage.toFixed(2) + "%\n" +
            "Grade: " + grade + "\n" +
            "Result: " + result;
    }
}

function calculateResult() {

    let name = document.getElementById("studentName").value.trim();

    let marks = [
        Number(document.getElementById("mark1").value),
        Number(document.getElementById("mark2").value),
        Number(document.getElementById("mark3").value),
        Number(document.getElementById("mark4").value),
        Number(document.getElementById("mark5").value)
    ];

    if (name === "") {
        alert("Please enter student name");
        return;
    }

    let inputs = [
        document.getElementById("mark1"),
        document.getElementById("mark2"),
        document.getElementById("mark3"),
        document.getElementById("mark4"),
        document.getElementById("mark5")
    ];

    if (inputs.some(input => input.value === "" || input.valueAsNumber < 0 || input.valueAsNumber > 100)) {
        alert("Please enter valid marks between 0 and 100 for all subjects");
        return;
    }

    let student = new Student(name, marks);
    student.displayResult();
}

// const student = {
//     calculateResult: calculateResult
// };
