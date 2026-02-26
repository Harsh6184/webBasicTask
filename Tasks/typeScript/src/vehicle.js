"use strict";
class Vehicle {
    constructor(brand) {
        this.brand = brand;
    }
}
class Car extends Vehicle {
    start() {
        console.log(`${this.brand} car started`);
    }
}
const car1 = new Car("Toyota");
car1.start();
