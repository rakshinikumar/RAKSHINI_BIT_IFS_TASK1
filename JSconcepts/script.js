
// 1. Variables
function variables() {

    let name = "Rakshini";
    const age = 21;

    document.getElementById("output1").innerText =
        "Name: " + name + "\nAge: " + age;
}


// 2. Data Types and Operators
function dataTypes() {

    let number = 10;
    let text = "Hello";
    let isStudent = true;

    let result =
        "Number: " + typeof number +
        "\nString: " + typeof text +
        "\nBoolean: " + typeof isStudent +
        "\nAddition: " + (10 + 5) +
        "\nSubtraction: " + (10 - 5) +
        "\nMultiplication: " + (10 * 5) +
        "\nDivision: " + (10 / 5);

    document.getElementById("output2").innerText = result;
}


// 3. Conditional Statements
function conditions() {

    let mark = 75;
    let result = "";

    if (mark >= 50) {
        result = "Pass";
    } else {
        result = "Fail";
    }

    let day = 1;

    switch (day) {
        case 1:
            result += "\nDay: Monday";
            break;

        case 2:
            result += "\nDay: Tuesday";
            break;

        default:
            result += "\nInvalid Day";
    }

    document.getElementById("output3").innerText = result;
}


// 4. Loops and Functions
function loops() {

    let result = "For Loop: ";

    for (let i = 1; i <= 5; i++) {
        result += i + " ";
    }

    result += "\nWhile Loop: ";

    let i = 1;

    while (i <= 5) {
        result += i + " ";
        i++;
    }

    function add(a, b) {
        return a + b;
    }

    result += "\nAddition: " + add(10, 5);

    document.getElementById("output4").innerText = result;
}


// 5. Arrays and Objects
function arraysObjects() {

    let fruits = ["Apple", "Mango", "Orange"];

    let student = {
        name: "Rakshini",
        age: 21
    };

    let result =
        "Fruits: " + fruits.join(", ") +
        "\nFirst Fruit: " + fruits[0] +
        "\nStudent Name: " + student.name +
        "\nStudent Age: " + student.age;

    document.getElementById("output5").innerText = result;
}


// 6. Array Methods
function arrayMethods() {

    let numbers = [10, 20, 30, 40];

    let doubled = numbers.map(num => num * 2);

    let even = numbers.filter(num => num % 20 === 0);

    let total = numbers.reduce((sum, num) => sum + num, 0);

    let result =
        "Original: " + numbers.join(", ") +
        "\nMap: " + doubled.join(", ") +
        "\nFilter: " + even.join(", ") +
        "\nReduce (Total): " + total;

    document.getElementById("output6").innerText = result;
}


// 7. ES6 Concepts
function es6Concepts() {

    const name = "Rakshini";

    // Arrow Function
    const greet = () => "Hello " + name;

    // Template Literal
    let message = `Welcome ${name}`;

    // Spread Operator
    let first = [1, 2, 3];
    let second = [...first, 4, 5];

    let result =
        "Arrow Function: " + greet() +
        "\nTemplate Literal: " + message +
        "\nSpread Operator: " + second.join(", ");

    document.getElementById("output7").innerText = result;
}
