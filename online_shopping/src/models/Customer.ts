import { User } from "./User.js";

export class Customer extends User {

    userId = "R424";
    name = "Rupaaaa";
    email = "rupaa@gmail.com";

    displayRole(): void {
        console.log("Role: Customer");
    }

}