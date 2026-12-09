"use strict";
class Person {
    name;
    email;
    age;
    constructor(name, email, age) {
        this.name = name;
        this.email = email;
        this.age = age;
    }
}
class Student extends Person {
    constructor(name, email, age) {
        super(name, email, age);
    }
    displayDetails() {
        console.log("Name:", this.name);
        console.log("email:", this.email);
        console.log("age:", this.age);
    }
    study() {
        console.log(`${this.name}studied Well...`);
    }
    writeExam() {
        console.log(`${this.name}done there exam...`);
    }
}
class Staff extends Person {
    displayDetails() {
        console.log("Staff:", this.name, this.email, this.age);
    }
    teach() {
        console.log(`${this.name} likes teaching`);
    }
    evaluate() {
        console.log(`${this.age} age staff are eligible`);
    }
}
class Principal extends Person {
    displayDetails() {
        console.log("Principal:", this.name, this.email, this.age);
    }
    manageCollege() {
        console.log(`${this.name} student is called`);
    }
}
let std1 = new Student("sai", "sai@gmail.com", 25);
std1.displayDetails();
std1.study();
std1.writeExam();
let std2 = new Staff("Ravi", "ravi@gmail.com", 22);
std2.displayDetails();
std2.teach();
std2.evaluate();
let std3 = new Principal("ramu", "ram@123", 20);
std3.displayDetails();
std3.manageCollege();
