let user_name = "Brian"
console.log(user_name)
user_name= "kelvin"
console.log(user_name)
const workplace ="moringaSchool"
console.log(workplace)


// data types reference the format / nature of data in use 
// string : sequence of characters (A,B,C |1 2 3 | / *) : " "
// number : 1,2, 3, numerics 
// bigInt : > 1000000
// float / doubles = -1.21, 36.90 : decimal notations 
// boolean : true , false 
// collections (Objects / Arrays)
// function : code block doing a specific task returning a single value 
let str = "Hello"
let num = 42 
let num2 = 43.34
let bool = true 
let undef; // undefined 
let empty = null  //null empty 
// ================= primitive data types 
let obj = {
    "name" : "Joseph",
    "occupation" : "Technical Mentor",
    "Staff-Number" : 746463
}
console.log(obj["name"])
console.log(obj.occupation) // ACCESSING VALUES IN OBJECTS
let arr = ["Joseph",7,true,90.00] // ordered collection of elements // index positioning
// to access items from an array we use index positioning 
console.log(arr[0])
// primitive data types : holds a single reference/value
// non primitive data types : objects . arrays . func 

// OPPERATORS
//ARITHMETIC OPERATORS : + - * / % **
let a = 5
let b = 11
console.log(a / b)
console.log(a % b)
console.log(a + b)
//mentors / decrementors
let x = 5

    x++ // post increment 6
console.log(x)

    ++x //pre increment7
console.log(x)

    x-- // post decrement 6
console.log(x)

    --x // pre decrement 7 
console.log(x)

// Assignment operators : = , += , -= , *= , /= , %=
let y = 10
y += 5 // y = y + 5
console.log(y)

y -= 3 // y = y - 3
console.log(y)

y %= 4 // y = y % 4
console.log(y)

// comparison operators : > , < , >= , <= , == , === , != , !==
console.log(5 == "5") // true
console.log(5 === "5") // false
console .log(5 > 10 ) // false
console.log(5 < 10) // true
console.log(5 >= 10) // false
console.log(5 <= 4) // false

// logical operators : && , || , !
// statement )
// && : AND : both conditions must be true for the statement to be true
// || : OR : is one side of the condition true
// ! : NOT : reverse of current result 
let isLoggedIn = true
let isAdmin = false
if (isLoggedIn && isAdmin) {
    // if conditon is true
    condole.log("Access granted") }
     else {    
            //false condition
            console.log("Access denied")
        }
       // conditional statements
       // if/ else -> if / else if / else
        let age =18
        if (age > 18) {
            console.log("You are an adult")
        } else if (age === 18) {
            console.log("Just got the ID")
        } else {
            console.log("You are a minor")
        }
        // teernary operator : short cut for if / else statement
        let result = age >= 18 ? "You are an adult" : "You are a minor"
        console.log(result)
        //switch statement
        //campares variables and matches it to a case to 
        //run output
        let role = "admin"
        switch (role) {
            case "admin":
                console.log("admin")
                break;
            case "user":
                console.log("user")
                break;
            case "guest":
                console.log("guest")
                break;
            default:
                console.log("no role")
        }
        //LOOPS : repetition statements
        // for loop : traditional :
        // used when we know  the number  of times to repeat statement
        for (let i = 1; i < 5; i++) {
            console.log(i)
        }
        // while loop
        //loop continues as long as condition is true
        let i = 0
        while (i < 3) {
            console.log(i)
            i++
        }
        //break and continue statements
        
