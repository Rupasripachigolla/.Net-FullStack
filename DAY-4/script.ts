
console.log("==================================");
console.log("STUDENT INFORMATION MANAGEMENT");
console.log("==================================");

// ==========================================
// STEP 2: JAVASCRIPT INTRODUCTION & TOKENS
// ==========================================

console.log("\n--- 2. JAVASCRIPT TOKENS ---");

// 1. IDENTIFIERS
let studentName: string = "Rupa";
let studentAge: number = 21;

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);

// 2. KEYWORDS
let collegeName: string = "SRGEC";
const branch: string = "CSE";

console.log("College:", collegeName);
console.log("Branch:", branch);

// 3. LITERALS
let studentMarks: number = 95;
let isPassed: boolean = true;
let studentCity: string = "Vijayawada";

console.log("Marks:", studentMarks);
console.log("Passed:", isPassed);
console.log("City:", studentCity);

// 4. OPERATORS
let marks1: number = 90;
let marks2: number = 85;

console.log("Addition:", marks1 + marks2);
console.log("Subtraction:", marks1 - marks2);
console.log("Multiplication:", marks1 * marks2);

// 5. SEPARATORS
let student = {
    name: "Rupa",
    age: 21,
    branch: "CSE"
};

console.log("Student Object:", student);

// 6. COMMENTS
// This is a single-line comment

/*
This is a
multi-line comment
*/

console.log("Comments demonstrated successfully!");

// ==========================================
// STEP 3: VARIABLES - VAR, LET AND CONST
// ==========================================

console.log("\n--- 3. JAVASCRIPT VARIABLES ---");

// VAR
var studentNameVar: string = "Rupa";

console.log("Original Name:", studentNameVar);

studentNameVar = "Priya";
console.log("After Reassignment:", studentNameVar);

var studentNameVar: string = "Anu";
console.log("After Redeclaration:", studentNameVar);

// LET
let studentAgeLet: number = 21;

console.log("Original Age:", studentAgeLet);

studentAgeLet = 22;
console.log("After Reassignment:", studentAgeLet);

// let cannot be redeclared in the same scope
// let studentAgeLet: number = 23;

// CONST
const collegeConst: string = "SRGEC";

console.log("College Name:", collegeConst);

// const cannot be reassigned
// collegeConst = "JNTUK";

// const cannot be redeclared
// const collegeConst: string = "ABC";

// ==========================================
// STEP 4: HOISTING IN JAVASCRIPT
// ==========================================

console.log("\n--- 4. JAVASCRIPT HOISTING ---");

// 1. VAR HOISTING

// TypeScript-compatible demonstration
var hoistedVar: string | undefined;

console.log("Var before assignment:", hoistedVar);

hoistedVar = "Student Rupa";

console.log("Var after assignment:", hoistedVar);

// 2. LET HOISTING

// let is hoisted but remains in Temporal Dead Zone
// Accessing before initialization causes ReferenceError.

// console.log(hoistedLet);

let hoistedLet: string = "CSE Student";

console.log("Let after declaration:", hoistedLet);

// 3. CONST HOISTING

// const also remains in Temporal Dead Zone
// Accessing before initialization causes ReferenceError.

// console.log(hoistedConst);

const hoistedConst: string = "SRGEC College";

console.log("Const after declaration:", hoistedConst);

// ==========================================
// STEP 5: JAVASCRIPT DATA TYPES
// ==========================================

console.log("\n--- 5. JAVASCRIPT DATA TYPES ---");

// 1. NUMBER
let marks: number = 95;

// 2. STRING
let studentFullName: string = "Rupa";

// 3. BOOLEAN
let result: boolean = true;

// 4. UNDEFINED
let attendance: undefined = undefined;

// 5. NULL
let scholarship: null = null;

// 6. BIGINT
let bigNumber: bigint = 12345678901234567890n;

// 7. SYMBOL
let studentId: symbol = Symbol("ID");

// 8. OBJECT
let studentDetails = {
    name: "Rupa",
    age: 21,
    branch: "CSE"
};

// Display values and data types

console.log("Number:", marks, typeof marks);
console.log("String:", studentFullName, typeof studentFullName);
console.log("Boolean:", result, typeof result);
console.log("Undefined:", attendance, typeof attendance);
console.log("Null:", scholarship, typeof scholarship);
console.log("BigInt:", bigNumber, typeof bigNumber);
console.log("Symbol:", studentId, typeof studentId);
console.log("Object:", studentDetails, typeof studentDetails);

// ==========================================
// STEP 6: JAVASCRIPT ARRAYS
// ==========================================

console.log("\n--- 6. JAVASCRIPT ARRAY METHODS ---");

// Original array containing 10 student names

let students: string[] = [
    "Rupa",
    "Priya",
    "Anu",
    "Ravi",
    "Kiran",
    "Sita",
    "Arjun",
    "Rahul",
    "Sneha",
    "Meena"
];

console.log("Original Array:", students);

// 1. PUSH() - Adds element at the end

students.push("Kavya");

console.log("After Push:", students);

// 2. POP() - Removes last element

students.pop();

console.log("After Pop:", students);

// 3. SHIFT() - Removes first element

students.shift();

console.log("After Shift:", students);

// 4. UNSHIFT() - Adds element at beginning

students.unshift("Rupa");

console.log("After Unshift:", students);

// 5. SLICE() - Returns selected elements

let slicedStudents: string[] = students.slice(1, 4);

console.log("Slice Result:", slicedStudents);
console.log("Original After Slice:", students);

// 6. SPLICE() - Adds or removes elements

let removedStudents: string[] = students.splice(2, 1, "Divya");

console.log("Removed Student:", removedStudents);
console.log("After Splice:", students);

// 7. INDEXOF() - Finds element position

console.log("Index of Ravi:", students.indexOf("Ravi"));

// 8. INCLUDES() - Checks element availability

console.log("Includes Priya:", students.includes("Priya"));

// 9. JOIN() - Converts array into string

console.log("Joined Students:", students.join(", "));

// 10. CONCAT() - Combines two arrays

let newStudents: string[] = ["Varun", "Deepak"];

let allStudents: string[] = students.concat(newStudents);

console.log("Concatenated Array:", allStudents);

// 11. REVERSE() - Reverses array

let reverseStudents: string[] = [...students].reverse();

console.log("Reversed Array:", reverseStudents);

// 12. SORT() - Sorts array alphabetically

let sortedStudents: string[] = [...students].sort();

console.log("Sorted Array:", sortedStudents);

// 13. FOREACH() - Executes function for each element

console.log("ForEach Output:");

students.forEach(function(studentName: string) {
    console.log(studentName);
});

// 14. MAP() - Creates a new transformed array

let studentNames: string[] = students.map(function(studentName: string) {
    return "Student: " + studentName;
});

console.log("Map Result:", studentNames);

// 15. FILTER() - Selects elements based on condition

let filteredStudents: string[] = students.filter(function(studentName: string) {
    return studentName.length > 4;
});

console.log("Filter Result:", filteredStudents);

// 16. FIND() - Returns first matching element

let foundStudent: string | undefined = students.find(function(studentName: string) {
    return studentName.startsWith("S");
});

console.log("Find Result:", foundStudent);

console.log("\n==================================");
console.log("STUDENT INFORMATION TASK COMPLETED");
console.log("==================================");