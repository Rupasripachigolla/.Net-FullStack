"use strict";
class Person {
    names = "rupa sri";
    age = 21;
    displayPerson() {
        console.log(`Name:${this.names},age is ${this.age}`);
    }
}
class Student extends Person {
    rollNo = 23481405;
    course = "AI";
    attendClass() {
        console.log(`Student ${this.names} with RollNo:${this.rollNo} has enrolled to ${this.course}`);
    }
}
class GraduateStudent extends Student {
    researchTopic = "Gen AI";
    submitThesis() {
        console.log(`student with rollno ${this.rollNo} and course ${this.course} has completed thesis on ${this.researchTopic}`);
    }
    publishPaper() {
        console.log(`paper published on the topic ${this.researchTopic}`);
    }
}
let p1 = new GraduateStudent();
p1.displayPerson();
p1.attendClass();
p1.publishPaper();
p1.submitThesis();
