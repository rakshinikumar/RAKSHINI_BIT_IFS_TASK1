
// Display Menu
function showMenu() {

    let choice = Number(prompt(
        "PROGRAMMING EXERCISES\n\n" +
        "1. Even or Odd\n" +
        "2. Largest of Three Numbers\n" +
        "3. Reverse a String\n" +
        "4. Factorial of a Number\n" +
        "5. Prime Number\n" +
        "6. Fibonacci Series\n" +
        "7. Largest and Smallest in Array\n" +
        "8. Remove Duplicates\n" +
        "9. Count Vowels\n" +
        "10. Sum of Array\n\n" +
        "Enter your choice (1-10):"
    ));

    switch (choice) {

        case 1:
            evenOrOdd();
            break;

        case 2:
            largestNumber();
            break;

        case 3:
            reverseString();
            break;

        case 4:
            factorial();
            break;

        case 5:
            primeNumber();
            break;

        case 6:
            fibonacci();
            break;

        case 7:
            largestSmallest();
            break;

        case 8:
            removeDuplicates();
            break;

        case 9:
            countVowels();
            break;

        case 10:
            sumArray();
            break;

        default:
            display("Invalid Choice! Enter a number from 1 to 10.");
    }
}


// Display Output
function display(result) {
    document.getElementById("output").textContent = result;
}


// 1. Even or Odd
function evenOrOdd() {

    let number = Number(prompt("Enter a number:"));

    if (number % 2 === 0) {
        display(number + " is Even");
    } else {
        display(number + " is Odd");
    }
}


// 2. Largest of Three Numbers
function largestNumber() {

    let a = Number(prompt("Enter first number:"));
    let b = Number(prompt("Enter second number:"));
    let c = Number(prompt("Enter third number:"));

    if (a >= b && a >= c) {
        display("Largest Number: " + a);
    } else if (b >= c) {
        display("Largest Number: " + b);
    } else {
        display("Largest Number: " + c);
    }
}


// 3. Reverse a String
function reverseString() {

    let text = prompt("Enter a string:");

    if (text === null) return;

    let reverse = "";

    for (let i = text.length - 1; i >= 0; i--) {
        reverse += text[i];
    }

    display("Reversed String: " + reverse);
}


// 4. Factorial of a Number
function factorial() {

    let number = Number(prompt("Enter a number:"));
    let result = 1;

    if (!Number.isInteger(number) || number < 0) {
        display("Enter a non-negative integer.");
        return;
    }

    for (let i = 1; i <= number; i++) {
        result *= i;
    }

    display("Factorial: " + result);
}


// 5. Prime Number
function primeNumber() {

    let number = Number(prompt("Enter a number:"));
    let count = 0;

    if (!Number.isInteger(number)) {
        display("Enter a valid integer.");
        return;
    }

    for (let i = 1; i <= number; i++) {

        if (number % i === 0) {
            count++;
        }
    }

    if (number > 1 && count === 2) {
        display(number + " is a Prime Number");
    } else {
        display(number + " is Not a Prime Number");
    }
}


// 6. Fibonacci Series
function fibonacci() {

    let terms = Number(prompt("Enter number of terms:"));

    if (!Number.isInteger(terms) || terms < 1) {
        display("Enter a positive integer.");
        return;
    }

    let a = 0;
    let b = 1;
    let series = "";

    for (let i = 1; i <= terms; i++) {

        series += a + " ";

        let next = a + b;
        a = b;
        b = next;
    }

    display("Fibonacci Series: " + series);
}


// 7. Largest and Smallest in Array
function largestSmallest() {

    let numbers = [10, 50, 20, 5, 40];

    let largest = numbers[0];
    let smallest = numbers[0];

    for (let i = 1; i < numbers.length; i++) {

        if (numbers[i] > largest) {
            largest = numbers[i];
        }

        if (numbers[i] < smallest) {
            smallest = numbers[i];
        }
    }

    display(
        "Array: " + numbers +
        "\nLargest: " + largest +
        "\nSmallest: " + smallest
    );
}


// 8. Remove Duplicates
function removeDuplicates() {

    let numbers = [10, 20, 10, 30, 20, 40];
    let unique = [];

    for (let i = 0; i < numbers.length; i++) {

        if (!unique.includes(numbers[i])) {
            unique.push(numbers[i]);
        }
    }

    display(
        "Original Array: " + numbers +
        "\nWithout Duplicates: " + unique
    );
}


// 9. Count Vowels
function countVowels() {

    let text = prompt("Enter a string:");

    if (text === null) return;

    let count = 0;

    for (let i = 0; i < text.length; i++) {

        let letter = text[i].toLowerCase();

        if ("aeiou".includes(letter)) {
            count++;
        }
    }

    display("Number of Vowels: " + count);
}


// 10. Sum of Array
function sumArray() {

    let numbers = [10, 20, 30, 40, 50];
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }

    display(
        "Array: " + numbers +
        "\nSum of Array: " + sum
    );
}
