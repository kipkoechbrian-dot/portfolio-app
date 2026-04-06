document.addEventListener("DOMContentLoaded", (e)=>{
    //pick the values from the inputs form inputs
    //should happen when the form submit btn  is clicked
    //use the dom selector methods to capture foem
    const form = document.getElementById("formTax")
    form.addEventListener("submit",(e) =>{
        e.preventDefault() //prevent default/ empty submissions form
        // capture our form inputs
        const price =document.getElementById("price")
        const tax = document.getElementById("tax")
        const result = calculateTotal(price.value,tax.value)
        alert(result)
    
    })
    })


function calculateTotal(price, tax) {
    price = parseInt(price)
    tax = parseInt(tax) //type conversion : str to int
  let total = price + price * tax;
  debugger;  // ⬅ Code PAUSES here
  return total;
}


