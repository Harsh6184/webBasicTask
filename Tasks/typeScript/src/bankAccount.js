"use strict";
class BankAccount {
    constructor(holder, balance, type) {
        this.accountHolder = holder;
        this.balance = balance;
        this.accountType = type;
    }
    deposit(amount) {
        this.balance += amount;
    }
    getBalance() {
        return this.balance;
    }
}
const account = new BankAccount("Ahmed", 1000, "Savings");
account.deposit(500);
console.log(account.getBalance());
