let customer = prompt("Enter customer name:");
let n = Number(prompt("Enter number of products:"));

let total = 0;
let totalQuantity = 0;

for (let i = 1; i <= n; i++) {
    let name = prompt("Enter product name:");
    let price = Number(prompt("Enter product price:"));
    let qty = Number(prompt("Enter quantity:"));

    total = total + (price * qty);
    totalQuantity = totalQuantity + qty;
}

let discount = 0;

if (total >= 10000) {
    discount = total * 15 / 100;
}
else if (total >= 5000) {
    discount = total * 10 / 100;
}
else if (total >= 1000) {
    discount = total * 5 / 100;
}

let finalAmount = total - discount;
let additionalDiscount = 0;

if (totalQuantity > 5) {
    additionalDiscount = 100;
    finalAmount = finalAmount - additionalDiscount;
}

console.log("Customer Name:", customer);
console.log("Total Products:", totalQuantity);
console.log("Total Amount: ₹" + total);
console.log("Discount: ₹" + discount);
console.log("Additional Discount: ₹" + additionalDiscount);
console.log("Final Amount: ₹" + finalAmount);

if (finalAmount > 10000) {
    console.log("Customer Category: Premium Customer");
}
else {
    console.log("Customer Category: Regular Customer");
}