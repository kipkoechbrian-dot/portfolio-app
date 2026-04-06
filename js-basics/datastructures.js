// Data stuctures : a way of organizing and storing data
// 1. Array 2. objects 3. stacks 4. queues 5. linked lists 6. trees 7. graphs   
// 1. Array : a collection of items stored at contiguous memory locations
// 2. Objects : a collection of key-value pairs
// 3. Stacks : a collection of items that follows the Last In First Out (LIFO) principle
const fruits = ['apple', 'banana', 'orange'];
console.log(fruits[0]) // accses via index position
console,log(fruits.length) // length of the array
// common array operations
fruits.push("Grapes") // .push adds an item to the end //of array
console.log(fruits)
fruits.pop() // removes the last item in array and // that item
console.log(fruits)
fruits.shift() //removes the first item in the array
fruits.unshift("Pear") //add the item to the satr of array


// .forEach() .map() .filter() .find() .reduce()

// objects: key value pairs for a single ref.
const user = {
    "name" : "Kpforce",
     "hobbies" : ["Cycling" ,"Programing"],
     "isStudent" :false,
     "systemid" : 2323
}
console.log(user.name) //access via dot notation
console.log(user["hobbies"]) //access via the key
// bracket []
//add keys on the go
user.fav_meal ="Beff"
console.log(user)
// modify values on the go
user.isStudent = true
console.log(user.isStudent)

//1.for... in -loop technique for objects
//2.objects.key() ,objects.values() objects.entries()


