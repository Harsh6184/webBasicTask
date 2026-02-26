class BankAccount {
  public accountHolder: string;
  private balance: number;
  protected accountType: string;

  constructor(holder: string, balance: number, type: string) {
    this.accountHolder = holder;
    this.balance = balance;
    this.accountType = type;
  }

  public deposit(amount: number): void {
    this.balance += amount;
  }

  public getBalance(): number {
    return this.balance;
  }
}

const account = new BankAccount("Ahmed", 1000, "Savings");
account.deposit(500);
console.log(account.getBalance());