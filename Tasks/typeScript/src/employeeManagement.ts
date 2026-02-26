class Employee {
  name: string;
  salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }

  getDetails(): string {
    return `${this.name} earns $${this.salary}`;
  }
}

class Manager extends Employee {
  department: string;

  constructor(name: string, salary: number, department: string) {
    super(name, salary);
    this.department = department;
  }

  getDetails(): string {
    return `${this.name} manages ${this.department} department`;
  }
}

const manager1 = new Manager("John", 5000, "IT");
console.log(manager1.getDetails());