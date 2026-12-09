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
class Demo{
    title:string="this is the 1st super class"
    display():void{
        console.log("display fuction in 1st class")
    }

}
class Test extends Demo{
    testMethod():void{
        console.log("this is the 2nd class of test method ")
    }

}
class Project extends Test{
    ProjectProperties():void{
        console.log("this is the 3rd class of project properties method")
       // this.display()
       // this.testMethod()
       t2.display()
       t2.testMethod()
    }
}
let t2 = new Project()
//t2.display()
t2.ProjectProperties()
//t2.testMethod()
console.log(t2.title)
