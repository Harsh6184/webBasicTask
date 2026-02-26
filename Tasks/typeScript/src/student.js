"use strict";
class Student {
    constructor(name, grade) {
        this.name = name;
        this.grade = grade;
    }
    getDetails() {
        return `${this.name} scored ${this.grade}`;
    }
}
const student1 = new Student("Sara", 90);
console.log(student1.name);
console.log(student1.getDetails());
