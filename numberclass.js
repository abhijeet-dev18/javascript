let num = Number(prompt("Enter a number:"));

if (num > 0) {
    console.log("Positive");
}
else if (num < 0) {
    console.log("Negative");
}
else {
    console.log("Zero");
}

if (num !== 0) {
    if (num % 2 == 0) {
        console.log("Even");
    }
    else {
        console.log("Odd");
    }
}

if (num % 3 == 0 && num % 5 == 0) {
    console.log("Divisible by both 3 and 5");
}
else {
    console.log("Not divisible by both 3 and 5");
}

let n = Math.abs(num);

if (n >= 10 && n <= 99) {
    console.log("Two-digit number");
}
else if (n >= 100 && n <= 999) {
    console.log("Three-digit number");
}
else {
    console.log("Other number");
}