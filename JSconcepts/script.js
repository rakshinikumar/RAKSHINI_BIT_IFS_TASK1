
class JavaScriptConcepts {

    constructor() {
        this.output = document.getElementById("output");
    }

    display(message) {
        this.output.textContent += message + "\n";
    }

    variables() {
        this.display("1. VARIABLES");

        let name = "Rakshini";
        const age = 21;

        this.display("Name: " + name);
        this.display("Age: " + age);
    }

    dataTypesAndOperators() {
        this.display("\n2. DATA TYPES AND OPERATORS");

        let number = 10;
        let text = "JavaScript";
        let isStudent = true;

        this.display("Number: " + number);
        this.display("Text: " + text);
        this.display("Boolean: " + isStudent);
        this.display("Addition: " + (10 + 5));
        this.display("Multiplication: " + (10 * 5));
    }

    conditionals() {
        this.display("\n3. CONDITIONAL STATEMENTS");

        let marks = 75;

        if (marks >= 50) {
            this.display("Result: Pass");
        } else {
            this.display("Result: Fail");
        }

        let day = 2;

        switch (day) {
            case 1:
                this.display("Monday");
                break;
            case 2:
                this.display("Tuesday");
                break;
            default:
                this.display("Invalid day");
        }
    }

    loopsAndFunctions() {
        this.display("\n4. LOOPS AND FUNCTIONS");

        for (let i = 1; i <= 5; i++) {
            this.display("Number: " + i);
        }

        function add(a, b) {
            return a + b;
        }

        this.display("Sum: " + add(10, 20));
    }

    arraysAndObjects() {
        this.display("\n5. ARRAYS AND OBJECTS");

        let fruits = ["Apple", "Mango", "Orange"];

        this.display("Fruits: " + fruits.join(", "));

        let student = {
            name: "Rakshini",
            age: 21,
            department: "IT"
        };

        this.display("Student Name: " + student.name);
        this.display("Department: " + student.department);
    }

    arrayMethods() {
        this.display("\n6. ARRAY METHODS");

        let numbers = [1, 2, 3, 4, 5];

        let doubled = numbers.map(num => num * 2);
        let evenNumbers = numbers.filter(num => num % 2 === 0);
        let total = numbers.reduce((sum, num) => sum + num, 0);

        this.display("Original: " + numbers);
        this.display("Map: " + doubled);
        this.display("Filter: " + evenNumbers);
        this.display("Reduce: " + total);
    }

    es6Features() {
        this.display("\n7. ES6 FEATURES");

        const name = "Rakshini";

        const greet = (person) => `Hello, ${person}!`;

        this.display(greet(name));

        let [first, second] = ["HTML", "JavaScript"];

        this.display("First: " + first);
        this.display("Second: " + second);
    }

    run() {
        this.variables();
        this.dataTypesAndOperators();
        this.conditionals();
        this.loopsAndFunctions();
        this.arraysAndObjects();
        this.arrayMethods();
        this.es6Features();
    }
}

const concepts = new JavaScriptConcepts();
concepts.run();
