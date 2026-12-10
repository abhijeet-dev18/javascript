let balance = 10000;
let choice;
let amount;

do {
    choice = Number(prompt(
        "1. Check Balance\n2. Deposit Money\n3. Withdraw Money\n4. Exit\nEnter your choice:"
    ));

    switch (choice) {
        case 1:
            console.log("Available Balance: ₹" + balance);
            break;

        case 2:
            amount = Number(prompt("Enter deposit amount:"));

            if (amount > 0) {
                balance = balance + amount;
                console.log("Amount deposited successfully");
                console.log("Current Balance: ₹" + balance);
            }
            else {
                console.log("Invalid deposit amount");
            }
            break;

        case 3:
            amount = Number(prompt("Enter withdrawal amount:"));

            if (amount <= 0) {
                console.log("Invalid withdrawal amount");
            }
            else if (amount > balance) {
                console.log("Insufficient Balance");
            }
            else if (amount % 100 != 0) {
                console.log("Amount must be a multiple of 100");
            }
            else {
                balance = balance - amount;
                console.log("Withdrawal successful");
                console.log("Remaining Balance: ₹" + balance);
            }
            break;

        case 4:
            console.log("Thank you for using ATM");
            break;

        default:
            console.log("Invalid choice");
    }

} while (choice != 4);