
import { Dept } from "../service/EmployeeSerivce.js"

export class Department{
    deptDetails:Dept;
    constructor(deptDetails:Dept){
        this.deptDetails=deptDetails
    }
    getDetails():Dept{
        return this.deptDetails
    }
}