"use strict";
class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
    getDetails() {
        return `${this.name} earns $${this.salary}`;
    }
}
class Manager extends Employee {
    constructor(name, salary, department) {
        super(name, salary);
        this.department = department;
    }
    getDetails() {
        return `${this.name} manages ${this.department} department`;
    }
}
const manager1 = new Manager("John", 5000, "IT");
console.log(manager1.getDetails());
