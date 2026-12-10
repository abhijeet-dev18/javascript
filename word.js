let str = prompt("Enter a sentence:");

let characters = 0;
let vowels = 0;
let consonants = 0;
let spaces = 0;
let reverse = "";
let longest = "";

for (let i = 0; i < str.length; i++) {
    let ch = str[i].toLowerCase();

    if (ch == " ") {
        spaces++;
    }
    else {
        characters++;
    }

    if ("aeiou".includes(ch)) {
        vowels++;
    }
    else if (ch >= "a" && ch <= "z") {
        consonants++;
    }

    reverse = str[i] + reverse;
}

let words = str.split(" ");

for (let i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
        longest = words[i];
    }
}

console.log("Total Characters (excluding spaces):", characters);
console.log("Total Vowels:", vowels);
console.log("Total Consonants:", consonants);
console.log("Total Spaces:", spaces);
console.log("Reverse Sentence:", reverse);
console.log("Longest Word:", longest);