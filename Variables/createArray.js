/*Tasks 
Task 1: Create Arrays 
Create two separate arrays using array literals for the following: 
● An array of 5 grocery store items. 
● An array of 3 numbers representing prices. 
Task 2: Access and Log the Values 
Use console.log() to log the arrays. 
1. Log the entire array of grocery items. 
2. Log the entire array of prices. 
3. Log three individual items of your choice. 
4. Log two prices of your choice. */

//program
let groceryItems = ["Milk", "Eggs", "Bread", "Butter", "Apples"];
let prices = [10.99, 15.99, 22.99];
// Log the whole arrays
console.log("Grocery Items:", groceryItems);
console.log("Prices:", prices);

// Log three individual items of your choice
console.log("Item 1:", groceryItems[0]); // Milk
console.log("Item 2:", groceryItems[2]); // Bread
console.log("Item 3:", groceryItems[4]); // Apples

// Log two prices of your choice
console.log("Price 1:", prices[0]); // 10.99
console.log("Price 2:", prices[2]); // 22.99

/*output
Grocery Items: [ 'Milk', 'Eggs', 'Bread', 'Butter', 'Apples' ]
Prices: [ 10.99, 15.99, 22.99 ]
Item 1: Milk
Item 2: Bread
Item 3: Apples
Price 1: 10.99
Price 2: 22.99*/