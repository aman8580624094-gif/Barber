// const user = {
//   name: "Nishtha",
//   address: { city: "Delhi", zip: 110001 },
// };

// const userProfile = {
//     ...user.address ,
//     mobile:98327489,
//     Name : "Aman"
// }

// console.log(userProfile)




// let config = {
//   host: "localhost",
//   port: undefined,
//   credentials: { user: "admin" }
// };
// // let defaults = { port: 3000, credentials: { user: "guest", pass: "123" } };
// const {host} = config
// console.log(config)

// const arr1 = [1, 2, 3];
// const arr2 = {...arr1}
// console.log(arr2)

// const a = [1,2,3,1,3,1]
// const b = [ 22,44,22,44,22]
// console.log([...a ,...b])

// const a = [1,2,3,1,3,1]
// const b = [ 22,44,22,44,22]
// console.log([...a,"Aman", "arya" ,...b])


// const sum = ((a,b,c)=>
//   { 
//   return a + b + c
//   }
// )

// console.log(sum ( -22,44,88))


// const a = {c : "Aman", d : 21}
// const b ={ w : "wwww" , u : "uuuuu"}
// const jj = {...a , ...b}
// console.log(jj) 

const a = [t = 423 , b = 33 , c = 33]
const add = {...a}
console.log(a)



const number = parseInt(prompt("Enter a positive number: "));
let isPrime = true;

// check if number is equal to 1
if (number === 1) {
    console.log("1 is neither prime nor composite number.");
}

// check if number is greater than 1
else if (number > 1) {

    // looping through 2 to number/2
    for (let i = 2; i <= number/2; i++) {
        if (number % i == 0) {
            isPrime = false;
            break;
        }
    }
}