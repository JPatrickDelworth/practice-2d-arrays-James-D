/*
Instructions
    In this excerise, you'll create 2D arrays, completing all of the tasks below.

Tasks

Challenge 1: Student Scores
    You'll need to organize scores for three students, each of whom has taken three tests. 
    Create a 2D array named allScores where each inner array contains three test scores for 
    a single student.

        1. Write the code to create the allSCores array with three inner arrays.
        2. Each inner array should contain three numeric scores of your choice.

Challenge 2: Build a Seating Grid
    You want to model three rows of seats in a theater with four seats per row. Create a 2D 
    array called theaterSeating that has an outer array of three inner arrays, each inner 
    array representing a row of four seat labels. (For instance, seat labels could be "A1", "A2", etc.)

        1. Use nested array literals to define the structure.
        2. Ensure each inner array has exactly four seat labels.

Chellenge 3: Form a Multi-Dimensional Contact List
    Create a 2D array named contactList where each inner array represents one contact's info. For now, 
    store three pieces of information in each inner array, such as ["Name", "Email", "Phone"]. Create 
    two of these inner arrays in contactList.

        1. Define the outer array contactList.
        2. Insert two inner arrays, each with three strings representing a contact's details.
*/

// Challenge 1

let nateScores = [76, 82, 87];
let jessicaScores = [88, 91, 97];
let christieScores = [78, 89, 94];

let allScores = [
    nateScores,
    jessicaScores, 
    christieScores
];

// Challenge 2

let theaterSeating = [
    ["A1", "A2", "A3", "A4"],
    ["B1", "B2", "B3", "B4"],
    ["C1", "C2", "C3", "C4"]
];

// Challenge 3

let contactList = [
    ["Geraldine Freidrickson", "gfreidy@aol.com", "(556) 555-3419"],
    ["Eustace Bagg", "stupidDog@napster.com", "(110) 555-2633"]
];