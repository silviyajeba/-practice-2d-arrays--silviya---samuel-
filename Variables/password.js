const readline = require('readline-sync');
let password=readline.question("Enter your password:");
console.log(password);


const hasUppercase = ["A","B","C"];
const hasNumber = [0,1,2,3,4,5,6,7,8,9];
const isLongEnough = password.length >= 8;
 
  if (hasUppercase && hasNumber && isLongEnough) {
    console.log("✅ Password accepted! Your password is valid.");
}else{
    console.log("password is not accepted");
}
    
    