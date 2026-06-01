function analyzeString(str) {
    let vowels = 0;
    let consonants = 0;
    let digits = 0;

    let vowelList = "aeiouAEIOU";

    for (let i = 0; i < str.length; i++) {
        let char = str[i];

        if (vowelList.includes(char)) {
            vowels++;
        } 
        else if (char >= '0' && char <= '9') {
            digits++;
        } 
        else if (
            (char >= 'a' && char <= 'z') || 
            (char >= 'A' && char <= 'Z')
        ) {
            consonants++;
        }
    }

    return [vowels, consonants, digits];
}

//  user input (Node.js / browser prompt)
let input = prompt("Enter a string:");

let result = analyzeString(input);

console.log(`This string has ${result[0]} vowels, ${result[1]} consonants and ${result[2]} digits.`);