import { User } from "./User.js";
export class Customer extends User {
    constructor() {
        super(...arguments);
        this.userId = "R424";
        this.name = "Rupaaaa";
        this.email = "rupaa@gmail.com";
    }
    displayRole() {
        console.log("Role: Customer");
    }
}
//# sourceMappingURL=Customer.js.map