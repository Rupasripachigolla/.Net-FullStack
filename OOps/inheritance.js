"use strict";
//single inheritance
/*class demo{
    title:string="demo super class"
    display():void{
        console.log("this is the parent class")
    }

}
class test extends demo{
    testMethod():void{
        console.log("this is the child class")
    }

}
let t1=new test()
t1.display()
t1.testMethod()
console.log(t1.title);*/
//multi level inheritance
class demo {
    title = "this is the 1st super class";
    display() {
        console.log("display fuction in 1st class");
    }
}
class test extends demo {
    testMethod() {
        console.log("this is the 2nd class of test method ");
    }
}
class project extends test {
    ProjectProperties() {
        console.log("this is the 3rd class of project properties method");
        // this.display()
        // this.testMethod()
        p1.display();
        p1.testMethod();
    }
}
let p1 = new project();
//p1.display()
p1.ProjectProperties();
//p1.testMethod()
console.log(p1.title);
