function greetUsers(users) {
  for (let i = 0; i < users.length; i++) {
    let user = users[i];

let name = user.name.toUpperCase();

if (user.age >= 18) {
  console.log("HELLO " + name + ", YOU ARE AN ADULT");
} else {
  console.log("HELLO " + name + ", YOU ARE A MINOR");
}
  }
}

const users = [
  { name: "alice", age: 20 },
  { name: "bob", age: 16 }
];

greetUsers(users);

//NOW THE SRP WAY
// entry function
function greet_Users(users){
    // first job pick user for processing
    for (let i = 0; i < users.length; i++){
        greetUser(users[i])
    }
}

function greetUser(users){
    const name = formatName(user.name)
    const message = getAgeMessage(user.age)
    console.log("HELLO " + name + " " + message) 
}

function formatName(name){
    return name.toUpperCase()
}

function getAgeMessage(age){
    if (age >= 18) {
        return "You are an adult"
    } else {
        return "You are a minor"
    }
}

const users2 = [
    {name: "Kipforce", age: "20" },
    {name: "Wangui", age: "16" }
]
greet_Users(users2)

   



 