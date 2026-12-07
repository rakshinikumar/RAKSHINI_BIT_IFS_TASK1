
class ProgrammingExercises {

    constructor() {
        this.output = document.getElementById("output");
    }

    // Display Menu
    showMenu() {

        let choice = Number(prompt(
            " PROGRAMMING EXERCISES \n\n" +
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
                this.evenOrOdd();
                break;

            case 2:
                this.largestNumber();
                break;

            case 3:
                this.reverseString();
                break;

            case 4:
                this.factorial();
                break;

            case 5:
                this.primeNumber();
                break;

            case 6:
                this.fibonacci();
                break;

            case 7:
                this.largestSmallest();
                break;

            case 8:
                this.removeDuplicates();
                break;

            case 9:
                this.countVowels();
                break;

            case 10:
                this.sumArray();
                break;

            default:
                this.output.textContent = "Invalid Choice! Please enter a number from 1 to 10.";
        }
    }

    // 1. Check Even or Odd
    evenOrOdd() {

        let number = Number(prompt("Enter a number:"));

        if (number % 2 === 0) {
            this.output.textContent = number + " is Even";
        } else {
            this.output.textContent = number + " is Odd";
        }
    }

    // 2. Find Largest of Three Numbers
    largestNumber() {

        let a = Number(prompt("Enter first number:"));
        let b = Number(prompt("Enter second number:"));
        let c = Number(prompt("Enter third number:"));

        if (a >= b && a >= c) {
            this.output.textContent = "Largest Number: " + a;
        } else if (b >= c) {
            this.output.textContent = "Largest Number: " + b;
        } else {
            this.output.textContent = "Largest Number: " + c;
        }
    }

    // 3. Reverse a String
    reverseString() {

        let text = prompt("Enter a string:");

        if (text === null) return;

        let reverse = "";

        for (let i = text.length - 1; i >= 0; i--) {
            reverse = reverse + text[i];
        }

        this.output.textContent = "Reversed String: " + reverse;
    }

    // 4. Find Factorial
    factorial() {

        let number = Number(prompt("Enter a number:"));
        let result = 1;

        if (!Number.isInteger(number) || number < 0) {
            this.output.textContent = "Please enter a non-negative integer.";
            return;
        }

        for (let i = 1; i <= number; i++) {
            result = result * i;
        }

        this.output.textContent = "Factorial: " + result;
    }

    // 5. Check Prime Number
    primeNumber() {

        let number = Number(prompt("Enter a number:"));
        let count = 0;

        for (let i = 1; i <= number; i++) {

            if (number % i === 0) {
                count++;
            }
        }

        if (number > 1 && count === 2) {
            this.output.textContent = number + " is a Prime Number";
        } else {
            this.output.textContent = number + " is Not a Prime Number";
        }
    }

    // 6. Fibonacci Series
    fibonacci() {

        let terms = Number(prompt("Enter number of terms:"));

        if (!Number.isInteger(terms) || terms < 1) {
            this.output.textContent = "Please enter a positive integer.";
            return;
        }

        let a = 0;
        let b = 1;
        let series = "";

        for (let i = 1; i <= terms; i++) {

            series = series + a + " ";

            let next = a + b;
            a = b;
            b = next;
        }

        this.output.textContent = "Fibonacci Series: " + series;
    }

    // 7. Find Largest and Smallest in Array
    largestSmallest() {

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

        this.output.textContent =
            "Array: " + numbers +
            "\nLargest Number: " + largest +
            "\nSmallest Number: " + smallest;
    }

    // 8. Remove Duplicate Values
    removeDuplicates() {

        let numbers = [10, 20, 10, 30, 20, 40];
        let uniqueNumbers = [];

        for (let i = 0; i < numbers.length; i++) {

            if (!uniqueNumbers.includes(numbers[i])) {
                uniqueNumbers.push(numbers[i]);
            }
        }

        this.output.textContent =
            "Original Array: " + numbers +
            "\nWithout Duplicates: " + uniqueNumbers;
    }

    // 9. Count Vowels in a String
    countVowels() {

        let text = prompt("Enter a string:");

        if (text === null) return;

        let count = 0;

        for (let i = 0; i < text.length; i++) {

            let letter = text[i].toLowerCase();

            if (
                letter === "a" ||
                letter === "e" ||
                letter === "i" ||
                letter === "o" ||
                letter === "u"
            ) {
                count++;
            }
        }

        this.output.textContent = "Number of Vowels: " + count;
    }

    // 10. Find Sum of Array
    sumArray() {

        let numbers = [10, 20, 30, 40, 50];
        let sum = 0;

        for (let i = 0; i < numbers.length; i++) {

            sum = sum + numbers[i];
        }

        this.output.textContent =
            "Array: " + numbers +
            "\nSum of Array: " + sum;
    }
}


let program = new ProgrammingExercises();
program.showMenu();
