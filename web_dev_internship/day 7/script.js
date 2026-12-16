
// DAY 7 - JAVASCRIPT BASICS
// Variables, Operators, Conditions and Loops

// Assignment 1 & 2: Age Classification

function checkAge() {
    let input = prompt("Enter your age:");

    if (input === null || input.trim() === "") {
        alert("Please enter your age.");
        return;
    }

    let age = Number(input);

    if (!Number.isInteger(age) || age < 0) {
        alert("Please enter a valid age.");
    }
    else if (age < 18) {
        alert("You are a Minor.");
    }
    else if (age < 60) {
        alert("You are an Adult.");
    }
    else {
        alert("You are a Senior Citizen.");
    }
}


// Assignment 3: Multiplication Table

function multiplicationTable() {
    let input = prompt("Enter a number:");

    if (input === null || input.trim() === "") {
        alert("Please enter a number.");
        return;
    }

    let num = Number(input);

    if (!Number.isFinite(num)) {
        alert("Invalid number.");
        return;
    }

    let result = "";

    for (let i = 1; i <= 10; i++) {
        result += num + " x " + i + " = " + (num * i) + "\n";
    }

    alert(result);
    console.log(result);
}


// Assignment 4: Sum of Numbers from 1 to 100

function calculateSum() {
    let sum = 0;

    for (let i = 1; i <= 100; i++) {
        sum = sum + i;
    }

    document.getElementById("output").textContent =
        "Sum of numbers from 1 to 100 = " + sum;

    console.log("Total Sum: " + sum);
}
