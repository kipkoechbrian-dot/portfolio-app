
let username = "kipforce"
console.log(username)
// global scope: can be accessed anywhere
let appName = "MyApp"
function showApp() {
    // variables defined inside functions
    // are locally scoped
    let message = "kipforce"
    console.log(appName)
    console.log(message)
    
}
showApp()
 console.log(message) // error : message is not defined
if(appName === "MyApp") {
    //block scoped - variable is only accessible within this block
    let x = 10
    console.log(x)
    console.log(appName)
 } 
 console.log(x) // error : x is not defined
 console.log(y) //this will work 
 



