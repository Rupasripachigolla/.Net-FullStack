import { Emp } from "../service/EmployeeSerivce.js"

export class Employee{
    empDetails:Emp;
    constructor(empDetails:Emp){
        this.empDetails=empDetails
    }
    getDetails():Emp{
        return this.empDetails
    }
}