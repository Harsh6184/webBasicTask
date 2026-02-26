interface Payment {
  amount: number;
  method: "creditCard" | "paypal" | "bankTransfer";
}

function processPayment(payment: Payment): void {
  console.log(`Processing ${payment.method} payment of $${payment.amount}`);
}

const payment1: Payment = {
  amount: 200,
  method: "paypal",
};

processPayment(payment1);