function greetCustomer(name) {
  let message = "Welcome, " + name + "!";
  return message;
}

function isEligibleForDiscount(age) {
  if (age >= 60) {
    return true;
  }
  return false;
}
console.log("Discount eligible:", isEligibleForDiscount(25));
console.log("Discount eligible:", isEligibleForDiscount(65));

function calculateTotal(price, quantity, taxRate) {
  let subtotal = price * quantity;
  let tax = subtotal * taxRate;
  let total = subtotal + tax;
  return total;
}

function applyDiscount(price, discountPercent) {
price = parseInt(price)
  let discount = (discountPercent / 100) * price;
  let finalPrice = price - discount;
  return finalPrice.toFixed(2);
}

function printReceipt(items) {
  console.log("--- Your Receipt ---");
  for (let i = 0; i < items.length; i++) {
    console.log(items[i].name + " - $" + items[i].price);
  }
  console.log("--------------------");
}

let cartItems = [
  { name: "Apples",  price: 1.50 },
  { name: "Bread",   price: 2.00 },
  { name: "Milk",    price: 0.99 },
];

console.log(greetCustomer("Alice"));
console.log("Discount eligible:", isEligibleForDiscount(25));
console.log("Discount eligible:", isEligibleForDiscount(65));
console.log("Total:", calculateTotal(10, 3, 0.15));
console.log("After discount:", applyDiscount("50", 10));
printReceipt(cartItems);