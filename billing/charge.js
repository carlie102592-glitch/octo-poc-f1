// billing client
const BILLING_KEY = process.env.BILLING_KEY;
function chargeCustomer(customerId, amountCents) {
  return fetch("https://billing.example/v1/charge?key=" + BILLING_KEY, {
    method: "POST",
    body: JSON.stringify({ customerId, amountCents }),
  });
}
module.exports = { chargeCustomer };
