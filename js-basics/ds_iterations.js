//looping over arrays
//if you are not using the hof , then the options are
// 1. for loop
const fruits = ["apple","banna","orange"]
for(let i =0; i < fruits. length; i++){
    console.log(i)

}
//2. for.. loop
for(const fruit of fruits){
    //loop job
    console.log(fruit)
}
// 3.in built for each method for array data types
fruits.forEach((fruit) => {
    //loop job
    console.log(fruit)
})

//Loop objects
//for... in or objects.entries()
const person = {
    name: "Brian" , age: "2" , city:"Nairobi"
}
//looping with for  .... in
for(const key in person){
    console.log(key,personal[key])
}
//loop to get keys
Object.keys(person).Each(key => {
    console.log(`${key} : ${person[key]}`)
})
  for(const [key,value] of Object.entries(person)){
    console.log(`${key} : ${value}`)
  }