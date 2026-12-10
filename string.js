let username = prompt("Enter username:");
let valid = true;
let reason = "";
if (username.length < 5) {
    valid = false;
    reason += "Username must contain at least 5 characters.\n";
}
if (username.includes(" ")) {
    valid = false;
    reason += "Username must not contain spaces.\n";
}
let first = username[0];
if (!((first >= 'A' && first <= 'Z') || (first >= 'a' && first <= 'z'))) {
    valid = false;
    reason += "Username must start with an alphabet.\n";
}
let hasNumber = false;
for (let i = 0; i < username.length; i++) {
    if (username[i] >= '0' && username[i] <= '9') {
        hasNumber = true;
    }
}
if (!hasNumber) {
    valid = false;
    reason += "Username must contain at least one number.\n";
}
let last = username[username.length - 1];
if (last >= '0' && last <= '9') {
    valid = false;
    reason += "Username must not end with a number.\n";
}
if (valid) {
    console.log("Valid Username");
} else {
    console.log("Invalid Username");
    console.log(reason);
}