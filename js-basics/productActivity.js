const products = [
  { name: "Phone", price: 500 },
  { name: "Laptop", price: 1500 }
];

function getExpensiveProducts(products) {
  let result = [];
  let index = 0;

  for (let i = 0; i < products.length; i++) {
    if (products[i].price > 1000) {
      result[index] = products[i].name;
      index++;
    }
  }

  return result;
}

console.log(getExpensiveProducts(products));