let students = [
  { id: 1, name: "Ali", age: 18, marks: 85, isPresent: true },
  { id: 2, name: "Ahmad", age: 20, marks: 45, isPresent: false },
  { id: 3, name: "Zubair", age: 19, marks: 72, isPresent: true },
  { id: 4, name: "Sara", age: 21, marks: 95, isPresent: true },
  { id: 5, name: "Hina", age: 17, marks: 55, isPresent: false }
];


// Part 1: map() Questions

// ----------------------------------
// Q1: Get All Student Names
// -----------------------------------

let names = students.map((student) => student.name)
console.log(names);

// ----------------------------------
// Q2: Get All Student Marks
// -----------------------------------

let marks = students.map((student) => student.marks )
console.log(marks);
// -----------------------------------
// Q3: Add Pass/Fail Result
// -----------------------------------

let results = students.map((student ) =>{
    return{
        id: student.id,
        name: student.name,
        marks: student.marks,
        result: student.marks > 50 ? "pass" : "fail"  
    }
})
console.log(results);

// -----------------------------------
// Q4: Convert Names to Uppercase
// -----------------------------------

let upper = students.map((student) => student.name.toUpperCase())

console.log(upper);

// Part 2: filter() Questions

// ----------------------------------
// Q5: Get Only Present Students
// ----------------------------------

let present = students.filter((student) => student.isPresent === true )

console.log(present);

// ----------------------------------
// Q6: Get Only Passed Students
// ----------------------------------

let pass = students.filter((student => student.marks > 50))
console.log(pass);

// -----------------------------------
// Q7: Get Only Failed Students
// -----------------------------------

let fail = students.filter(student => student.marks < 50)
console.log(fail);

// -----------------------------------
// Q8: Students Older Than 18
// -----------------------------------

let older = students.filter((student) => student.age > 18)
console.log(older);

// Part 3: map() + filter() Combined


// -----------------------------------
// Q9: Get Names of Passed Students
// -----------------------------------

let NamesPass = students.filter((student) => student.marks > 50).map(student => student.name)

console.log(NamesPass);

// -----------------------------------
//Q10: Get Names of Absent Students in Uppercase
// -----------------------------------

let absentName = students.filter(student => student.isPresent !== true).map((student) => student.name.toLocaleUpperCase())
console.log(absentName);

// ------------------------------------------
// Q11: Get IDs of Present Students
// ------------------------------------------

let ids = students.filter(student => student.isPresent).map((student) => student.id)
console.log(ids);



// -----------------------------------
// Q12: Difference Between map() and filter()
// -----------------------------------

// filter return only bolean Value 
// map return all Value 

// Q13: Why does `map()` always return an array?

// Explain in your own words.

// kio k is kam hi ik copy array return karna hai ye original
//  array me loop chala k copy array return karta hai