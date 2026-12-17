/*import { Department } from "./models/Department.js";
import { Employee } from "./models/Employee.js";
import { Manager } from "./models/Manager.js";
let e1=new Employee({empId:"A4274",empStatus:true,empname:"ravi",empsalary:10000})
console.log(e1.getDetails());
let d1=new Department({deptId:["S72","I74","H99"],deptname:["Sales","IT","HR"]})
console.log(d1.getDetails());
let m1=new Manager({managerId:"ID678",managername:"Ram",managersalary:50000})
console.log(m1.getDetails());*/
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { LogClass } from './decorators/LogClass.js';
import { LogMethod } from './decorators/LogMethod.js';
import { Required } from './decorators/Requried.js';
let Employee = class Employee {
    constructor(id, name, email, salary) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.salary = salary;
    }
    getDetails() {
        return `${this.id} | ${this.name} | ${this.email} | ${this.salary}`;
    }
};
__decorate([
    Required,
    __metadata("design:type", Number)
], Employee.prototype, "id", void 0);
__decorate([
    Required,
    __metadata("design:type", String)
], Employee.prototype, "name", void 0);
__decorate([
    Required,
    __metadata("design:type", String)
], Employee.prototype, "email", void 0);
Employee = __decorate([
    LogClass,
    __metadata("design:paramtypes", [Number, String, String, Number])
], Employee);
class EmployeeManager {
    constructor() {
        this.employees = [];
    }
    addEmployee(emp) {
        this.employees.push(emp);
    }
    updateSalary(id, salary) {
        const emp = this.employees.find(e => e.id === id);
        if (emp)
            emp.salary = salary;
    }
}
__decorate([
    LogMethod,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Employee]),
    __metadata("design:returntype", void 0)
], EmployeeManager.prototype, "addEmployee", null);
__decorate([
    LogMethod,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], EmployeeManager.prototype, "updateSalary", null);
const mgr = new EmployeeManager();
const e1 = new Employee(101, "Navya", "navya@mail.com", 50000);
mgr.addEmployee(e1);
mgr.updateSalary(101, 65000);
console.log(e1.getDetails());
const e2 = new Employee(102, "", "", 40000);
//# sourceMappingURL=main.js.map