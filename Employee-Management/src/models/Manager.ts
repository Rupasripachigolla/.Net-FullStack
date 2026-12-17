import { Mng } from "../service/EmployeeSerivce.js"
export class Manager{
    managerDetails:Mng;
        constructor(managerDetails:Mng){
            this.managerDetails=managerDetails
        }
        getDetails():Mng{
            return this.managerDetails
        }
}