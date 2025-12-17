// // Write a program that checks if a number is positive, negative, or zero using an if-else statement.

// let a = 0
// if (a > 0){
//     console.log("postive")
// }
// else if(a<0){
//     console.log("negtive")
// }
// else{
//     console.log("zero")
// }

// // Write a function called isEven(num) that returns "Even" if the number is even and "Odd" if it’s odd.

// function iseven(num){
//    if(num%2 == 0){
//     console.log("even")
//    }
//    else{
//     console.log("odd")
//    }
// }
// iseven(45)

// // Declare a variable x = 10 and y = "10".

// let x = 10
// let y = "10"
// console.log(x == y)
// console.log(x===y)

// // Write a program that takes a number and prints "Pass" if it’s greater than or equal to 40, otherwise prints "Fail".

// let pasfail = 40
// if(pasfail >=40){
//     console.log("pass")
// }
// else{
// console.log("fail")}


// // Write a function greetUser(name) that returns "Hello, <name>!".

//  const nam=(Am)=>{
//    if(Am){
//     console.log(`"hello",${Am}`)
//    }else{
//     console.log("hello guest")
//    }
// }
// nam()


//  If no name is provided, it should return "Hello, Guest!".
//  nam=(Am)=>{
//     if(Am === ""){
//    console.log(`"hello", ${Am}`)
//     }
//     else{
//    console.log(`"hello",Guest`)
//     }
// }
// nam()


// // Create an array of 5 numbers and use a for loop to print each number multiplied by 3.

// let numfive = [1,2,3,4,5]
// for(let mult of numfive ){
//     console.log(mult*3)
// }


// // Using a for...in loop, print all the keys of the following object:

// const user = { name: "Nishtha",
//      age: 21, 
//      role: "Developer" };
// for(let ky in user){
//     console.log(ky)
// }


// // Using a for...of loop, print each element from the array ["React", "Node", "MongoDB"].

// let language = ["React", "Node", "MongoDB"]
// for(let rnm of language){
//     console.log(rnm)
// }


// // Create an array [2, 4, 6, 8] and use the forEach method to print each number divided by 2.

// const numberLs = [1, 2, 3, 4, 5];
// function noo = (number)
//     number.forEach()

// console.log(datan)




// // Write a function that takes an array of numbers and returns a new array where each number is squared (using the map method).
// const numbers = [1, 2, 3, 4, 5];
// const newnumber = numbers.map((ew) => ew**2)
// console.log(newnumber)


// // // Given an array [3, 7, 2, 9, 12], use the filter method to create a new array containing only numbers greater than 5.
// const tree = [3, 7, 2, 9, 12]
// const great = tree.filter((aa)=> aa>=5)
// console.log(great)

// // // Write a program that finds the first string in an array that starts with the letter "A" using the find method.
// let det = ["Cat", "Apple", "Dog","Aman"]
// const A = det.find((hn) => hn.includes("Aman"))
// console.log(A)

// // //  Example: ["Cat", "Apple", "Dog"] → Output: "Apple"

// let fruit = ["Cat", , "Dog","Apple"] 
// const AA = fruit.find((hnn) => hnn === ("Apple"))
// console.log(AA)


// // Write a program that loops through the string "JavaScript" and counts how many vowels it has.


// //  Use the forEach method to calculate the sum of all elements and print the total.

// let sum = [5, 10, 15, 20, 25]
//  const aaa = sum.forEach((o,p) => console.log(o+p))



// // Write a function convertToUpper(arr) that takes an array of strings and returns a new array with all words in uppercase using map.

// let stud = [ "marks", "subject" ,"Math" ]
// const upper = stud.map((up) =>  up.toUpperCase())
// console.log(upper)

// // Use a for...in loop to print each key and its corresponding value in this format:

// const student =
//  { 
//     name: "Riya", 
//     marks: 85, 
//     subject: "Math" 
// };

// for (let a in student){
//     console.log(`${a} : ${student[a]}`)                                  
// }


// let last = [1, 2, 3, 4]
// const things = last.filter((e) => e%2==0)
// .map((d)=> {
//     let axcd = d**2
//     return axcd
// })
// console.log(things)

// let aa = [2,1,3,4,5,6,43,2]
// let b = [234,24,234]
// console.log([...aa,...b])





const numbers = [175, 50, 25];
const myFunc= numbers.map((Num) => Num )
console.log(myFunc)
