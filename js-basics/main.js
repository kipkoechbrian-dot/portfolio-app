//utilize the exports using the import keyword
// variables : import name should be the same as 
// the defined variable name
import {PI,add} from`./math`
// to import a named function  
import myLogger from `./math`
console.log(PI)
console.log(add(5,5))
console.log(myLogger("called from math.js"))