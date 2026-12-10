let rawInput = prompt("Enter a positive number:");

if (rawInput !== null && rawInput.trim() !== "") {
    let n = Number(rawInput);

    if (Number.isInteger(n) && n > 0) {
        for (let i = 1; i <= n; i++) {
            let pattern = "";
            for (let j = 1; j <= i; j++) {
                pattern += j;
            }
            console.log(pattern);
        }

        for (let i = n - 1; i >= 1; i--) {
            let pattern = "";
            for (let j = 1; j <= i; j++) {
                pattern += j;
            }
            console.log(pattern);
        }
    } else {
        console.log("Please enter a valid positive integer.");
    }
} else {
    console.log("Input canceled or empty.");
}