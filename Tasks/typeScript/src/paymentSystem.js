"use strict";
function processPayment(payment) {
    console.log(`Processing ${payment.method} payment of $${payment.amount}`);
}
const payment1 = {
    amount: 200,
    method: "paypal",
};
processPayment(payment1);
