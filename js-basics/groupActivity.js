const products = [
  { name: "Phone", price: 25000, category: "electronics", inStock: true },
  { name: "Shoes", price: 4000, category: "fashion", inStock: true },
  { name: "Laptop", price: 80000, category: "electronics", inStock: false },
  { name: "Watch", price: 7000, category: "fashion", inStock: true },
  { name: "Headphones", price: 3000, category: "electronics", inStock: true }
];
// ✅ Task 1: FILTER
// Get only products that are in stock
const inStockProducts = products.filter(product => {
  // Keep product ONLY if inStock is true
  return product.inStock === true;
});

console.log("1. In-stock products:");
console.log(inStockProducts);

// ✅ Task 2: MAP
// Transform each product into a string
const formattedProducts = products.map(product => {
  // Convert each product object into a string format
  return `${product.name} - KES ${product.price}`;
});

console.log("\n2. Formatted products:");
console.log(formattedProducts);


// ✅ Task 3: FILTER + MAP
// Get electronics that are in stock
const electronicsInStock = products
  .filter(product => {
    // First filter: must be electronics AND in stock
    return product.category === "electronics" && product.inStock === true;
  })
  .map(product => {
    // Then map: return only the product name
    return product.name;
  });

console.log("\n3. Electronics in stock:");
console.log(electronicsInStock);


// ✅ Task 4: REDUCE
// Calculate total price of in-stock products

const totalPrice = products
  .filter(product => product.inStock) // Step 1: get in-stock items
  .reduce((total, product) => {
    // Step 2: add each product price to total
    return total + product.price;
  }, 0); // Start total at 0

console.log("\n4. Total price of in-stock products:");
console.log(totalPrice);


// 🏆 BONUS: GROUP BY CATEGORY

const groupedProducts = products.reduce((accumulator, product) => {
  // If category does not exist yet, create it as an empty array
  if (!accumulator[product.category]) {
    accumulator[product.category] = [];
  }

  // Add current product to the correct category array
  accumulator[product.category].push(product);

  return accumulator; // Always return the accumulator
}, {}); // Start with an empty object

console.log("\n🏆 Grouped products:");
console.log(groupedProducts);
