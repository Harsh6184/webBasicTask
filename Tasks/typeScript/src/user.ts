export class User {
  constructor(public name: string, public email: string) {}

  getInfo(): string {
    return `${this.name} - ${this.email}`;
  }
}