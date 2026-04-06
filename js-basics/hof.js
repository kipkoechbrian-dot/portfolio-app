const products = [
    {id: 1, name:"Phone" , price: 25000, inStock: true},
    {id: 2, name:"Laptop" , price: 85000, inStock: false}
]
// .map(transforms the  data in the array  )
//array with the same length output)
//scenario : above products array references the ptoducts fetched from a dp querry
//and we need to present only the name and the formatted products
const formattedProducts = products.map((p) =>{
    return{
       name: p.name,
       price: `KES ${p.price.toLocaleString()}`
    }
})
console.log(formattedProducts)
// .filter(selecting data as per specified condition)
// returns a new array , length is manipulated
// via condition
//filtering only products tht are in stock
const available = products.filter(p => p.inStock)
console.log(available)
// .reduce :returns single value from a collection
// scenario :return total price from my shoppimg cart
const cart =[
    {name:"Phone", price:25000},
    {name:"Lptop", price:85000}
]
const total = cart.reduce((sum, item) => {
     return sum + item.price
},0)
console.log(total)

//chaining scenario
//given a cart return the total price for items in stock
const final_cart = [
    {id: 1, name:"Phone" , price: 25000, inStock: true},
    {id: 2, name:"Laptop" , price: 85000, inStock: false},
    {id: 3, name:"Mouse" , price: 500, inStock:true}
]
const totalprice = final_cart
.filter(item => item.inStock)
.map(item =>item.price)
.reduce((sum,price) => sum + price, 0)

console.log(totalprice)

