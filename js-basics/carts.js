function getSummaryCart(cart){
    let totalItems= 0
    let tottalPrice= 0
    let products= []

    totalItems= cart.reduce((sum,item)=>{
        return sum + item.price
    },0)
    totalPrice = cart.reduce((sum,item) =>{
        return sum + item.price
} ,0)
   products = cart.map(item => item.name)
   return {
      totalitems,
      totalPrice,
      products
    }
    
}

    console.log(getSummaryCart(cart))
