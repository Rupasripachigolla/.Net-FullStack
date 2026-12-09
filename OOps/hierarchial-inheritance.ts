abstract class Person{
    name?:string;
    email?:string;
    age?:number;
    constructor(name:string,email:string,age:number){
    this.name=name;
    this.email=email;
    this.age=age;
    }
    abstract  displayDetails():void;
    }
class Student extends Person{
    constructor(name:string,email:string,age:number){
        super(name,email,age)
    }
    displayDetails(): void {
        console.log("Name:",this.name);
        console.log("email:",this.email);
        console.log("age:",this.age);
    }
    study():void{
        console.log(`${this.name}studied Well...`);
    }
    writeExam(){
        console.log(`${this.name}done there exam...`);
    }

}
class Staff extends Person{

    displayDetails(): void {
        console.log("Staff:", this.name, this.email, this.age);
    }
    
    teach():void{
        console.log(`${this.name} likes teaching`);
    }
    evaluate():void{
        console.log(`${this.age} age staff are eligible`);
    }
}
class Principal extends Person{
    displayDetails(): void {
        console.log("Principal:", this.name, this.email, this.age);
    }
    manageCollege():void{
        console.log(`${this.name} student is called`)
    }
}
 let std1=new Student("sai","sai@gmail.com",25);
 std1.displayDetails()
 std1.study()
 std1.writeExam()

 let std2=new Staff("Ravi","ravi@gmail.com",22);
 std2.displayDetails()
 std2.teach()
 std2.evaluate()

let std3=new Principal("ramu","ram@123",20);
 std3.displayDetails()
 std3.manageCollege()