class Student {
  name: string;
  grade: number;

  constructor(name: string, grade: number) {
    this.name = name;
    this.grade = grade;
  }

  getDetails(): string {
    return `${this.name} scored ${this.grade}`;
  }
}

const student1 = new Student("Sara", 90);

console.log(student1.name);
console.log(student1.getDetails());