/*Complete the following tasks in order to create the program: 
Tasks 
Task 1: Create the Profile. Write code to create a profile array containing the 
required elements. Fill the array with data for one fictional user profile. Remember 
to include all the elements (user name, age, subscription status, user’s location, 
user’s hobbies). 
Task 2: Access and Log Profile Details. Use console.log() to access and display 
the following: 
● The user’s name. 
● The second hobby from the hobbies array. 
Task 3: Modify the Profile. Make the following updates: 
● Update the user’s age to a new value. 
● Add a new hobby to the hobbies array. 
Task 4: Display the Updated Profile. Log the entire updated profile to verify the 
changes.*/

//  Task 1: Create the Profile
let profile = [
  "Alex Johnson",          // User name
  25,                      // Age
  "Premium",               // Subscription status
  "Chennai, India",        // User's location
  ["Reading", "Gaming", "Traveling"] // User's hobbies (array)
];

//  Task 2: Access and Log Profile Details
console.log("User Name:", profile[0]);              // Logs user's name
console.log("Second Hobby:", profile[4][1]);        // Logs second hobby ("Gaming")

// Task 3: Modify the Profile
profile[1] = 26;                                    // Update user's age
profile[4].push("Cooking");                         // Add a new hobby to hobbies array

//  Task 4: Display the Updated Profile
console.log("Updated Profile:", profile);