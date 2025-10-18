/*Tasks 
Challenge 1: Student Scores 
You need to organize scores for three students, each of whom has taken three 
tests. Create a 2D array named allScores where each inner array contains three 
test scores for a single student. 
1. Write the code to create the allScores array with three inner arrays. 
2. Each inner array should contain three numeric scores of your choice. 
/ Step 1: Create a 2D array with three students, each having three test scores*/
let allScores = [
  [85, 90, 78],   // Scores for Student 1
  [92, 88, 95],   // Scores for Student 2
  [76, 81, 89]    // Scores for Student 3
];

// Step 2: Log the array to verify
console.log(allScores);

/*output
[ [ 85, 90, 78 ], [ 92, 88, 95 ], [ 76, 81, 89 ] ]*/

/*Challenge 2: Build a Seating Grid 
You want to model three rows of seats in a theater with four seats per row. Create 
a 2D array called theaterSeating that has an outer array of three inner arrays, 
each inner array representing a row of four seat labels. (For instance, seat labels 
could be "A1", "A2", etc.) 
1. Use nested array literals to define the structure. 
2. Ensure each inner array has exactly four seat labels. */
// Step 1: Create a 2D array for theater seating
let theaterSeating = [
  ["A1", "A2", "A3", "A4"], // Row 1
  ["B1", "B2", "B3", "B4"], // Row 2
  ["C1", "C2", "C3", "C4"]  // Row 3
];

// Step 2: Log the array to verify
console.log(theaterSeating);

/*output
[
  [ 'A1', 'A2', 'A3', 'A4' ],
  [ 'B1', 'B2', 'B3', 'B4' ],
  [ 'C1', 'C2', 'C3', 'C4' ]
]*/

/*Challenge 3: Form a Multi-Dimensional Contact List 
Create a 2D array named contactsList where each inner array represents one 
contact’s info. For now, store three pieces of information in each inner array, such 
as ["Name", "Email", "Phone"]. Create two of these inner arrays in 
contactsList. 
1. Define the outer array contactsList. 
2. Insert two inner arrays, each with three strings representing a contact’s 
details.*/

// Step 1: Create a 2D array for contacts
let contactsList = [
  ["jason", "alice@example.com", "123-456-7890"],  // Contact 1
  ["jeffrey", "bob@example.com", "987-654-3210"]     // Contact 2
];

// Step 2: Log the array to verify
console.log(contactsList);

output
[
  [ 'jason', 'alice@example.com', '123-456-7890' ],
  [ 'jeffrey', 'bob@example.com', '987-654-3210' ]
]
