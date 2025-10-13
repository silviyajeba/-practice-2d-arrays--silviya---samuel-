const readline = require('readline-sync');
let name = readline.question("What is your name? ");
console.log(name);
let index = readline.questionInt("Type the index to get the character? ");
console.log(index);
console.log(name[index]);

