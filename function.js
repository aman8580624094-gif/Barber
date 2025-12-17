// function add (v, b) {
// console.log(v + b);
// }
// add(25,26);

// function uppercase(d){
//     console.log(d.toUpperCase())

// }
// uppercase("aman")

// function oddd(item) {
//   for (let even of item) {
//     if (even % 2 === 0) {
//       console.log(even + " even");
//     } else {
//       console.log(even + " odd");
//     }
// }
//   return ( "Odd / Even")
// }
// console.log(oddd([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 12, 13]));

// function surname(h,s){
//    console.log(`My first name is, ${h} and last name is ${s}.`)
// }
// surname("Aman","Sharma")

// function square_number(k){
//     console.log(k**2)
// }

// square_number(2)

// function letter(v){
//   if (v.includes("A"))
//    {
//     console.log("yes")
//    }
//    else{
//          console.log("no")

//    }
// }
// letter("Aman")

// function multiplies(a,b,c){
//      console.log(a*b*c)
// }
// multiplies(2,3,4)

// function largest(a,b){
//   if(a>b){
//     console.log("a is greater then b")
//   }
//   else{
//     console.log("b is greater then a")
//   }
// }
// largest(24,56)

// function upper(a){
//     console.log(a.toUpperCase())
// }
//  upper("aman")

//  function numbers(x){
//     const number = {Even : 0 , Odd : 0}
//     for (let i of x){
//     if (i%2 == 0){
//         number.Even++
//     }
//     else{
//         number.Odd++
//     }
//     }
//     console.log(number)
// }
    
//  numbers([2,3,4,5,6,2,4562,13,234,56])

// function flatten(arr) {
//   return arr.flat();
// }
// console.log(flatten([1, [2, 3], [4,23, 5]]));

let array = [1, 2, 20, 40, 50];
for (let i = 0; i < array.length; i++) {
  array += array[i];
}
console.log(array); 

// let array =[20,32,44,55,12]
// console.log(array)
// let sum  = 0
//   for( let i of array)
//     {
//     sum = sum+i
//   }

// console.log(sum)

// function n (a){
//     console.log(a[0].toUpperCase())
// }
// n("aman")

// function cart_item() {
//   price = 46,
//     quantity = 33;
//   console.log(price * quantity)
// }
// cart_item()

// let length = 46;
// let breadth = 36;
// console.log(length * breadth)

// function revrse(arr) {
//   const string = arr.split("")
//   const reverse = string.reverse()
//   const hello = reverse.join("")
//   console.log(hello)
// }

// revrse("nishtha")
// const array = [1 , 2]

// let a = ([1, [2, 3], [4, 5]])
// let b = a.flat();
// console.log(b)

// function cart_item(price, quantity) {
//   console.log(price * quantity)
// }
// cart_item(22, 44)

// function surname(arr) {
//   let rough = arr.split("")
//   console.log(rough)
//   let through = rough.reverse()
//   console.log(through)
//   let hike = through.join("")
//   console.log(hike)

// }
// surname("Aman")

// function total(f) {
//   let sum = 0
//   for (let i of f) {
//     sum += i
//   }
//   {
//     console.log(sum)
//   }
// }
// total([2, 3, 45, 244, 121, 45])

// function area(length, breadth) {
//   console.log(length * breadth)
// }
// area(22, 44)

// function email(s) {
//   if (s.includes("@")) {
//     console.log("It is valid email")
//   }
//   else {
//     console.log("It is valid email")
//   }
// }
// email("aman@gamil.com")

// function detail(z) {
//   console.log(`"Hello,${z}!"`)
// }

// detail("Aman")

// function flor(c) {
//   console.log(c)
// }
// flor(Math.floor(Math.random() * 900000 - 100000))

// function capitalize(first_letter) {
//   let first = first_letter.charAt(0)//.toUpperCase() + first_letter.slice(1);
//   console.log(first)
// }

// capitalize("aman")

// let arrr = [12, 35, 65, 88, 55, 33]
// let largest = arrr[0];
// for (let i = 0; i < arrr.length; i++) {
//   if (arrr[i] < largest) {
//     largest = arrr[i];
//   }
// }
// console.log(largest);

// // Write a function that counts the number of vowels in a string.

// function vowels(y)
// {
//   var temp = y.toLowerCase();
//    var count = 0
//    for(let i = 0; i<temp.length; i++){
//     if(temp.charAt(i) === 'a' || temp.charAt(i) === 'e' || temp.charAt(i) === 'i' || temp.charAt(i) === 'o' || temp.charAt(i) === 'u'){
//       count = count + 1;
//     }
//    }
//   return count;
// }

// console.log(vowels("hgahdfbe hbosduAI"))

// function data (a){
//   let string = ""
//     console.log(a)
//     let thing = a.split(" ")
//     console.log(thing)
//     for(let aa of thing){
//       console.log(aa.charAt(0).toUpperCase())
//     string = string + (aa.charAt(0).toUpperCase()) + "."

//     }
//     console.log(string)
// }
// data("aman rahul danum")

// const deliver=(aa)=> {
//   let string = ""
//   console.log(aa)
//   let agency = aa.split(" ")
//   console.log(agency)
//   for (let ag of agency) {
//     string = string + (ag.charAt(0).toUpperCase()) + "."
//   }
//  }
// deliver("Delivereable Agency rahul aryan mahi")

// let variable = "null"
// variable = "Aman"
// console.log(variable)

// let a = "Aman"
// let  b = null
// let  c
// let  d = true
// let  e = (12,33)
// console.log(typeof(a),(b),(c),(d))

// let x = 33
// let y = 44
// let c = x
//   x = y
//   y = c

//   console.log(x,y)

// function pasword(x){
//    console.log(x)
// }

// pasword(Math.floor(Math.random() * (999999 - 100000)))

// let a = 5;
// let b = a;
// b = 10;
// console.log(a,b)
// let obj1 = { name: "Alice" };
// let obj2 = obj1;
// obj2.name = "Bob";
// console.log(obj1,obj2)
// let result = 10 + 5 * 2 / (1 + 1) - 3;
// console.log(result)

// let a = 5;
// let b = 10;
// (a < 10 && b > 5) || (a === 5);
// console.log(a,b)

//  let arrr = [100,12,35,65,88,55,33,99]
//  let largest = arrr[0];
//  for( let i of arrr)
//  {
//   if (arrr[i] > largest){
//     largest = arrr[i]
//   }
// }
// console.log(largest)

// function ispremetive(val) {
//   for (let i of val) {
//     // console.log(typeof (i))
//     let agg = ["string", "boolean", "undefined" , "null" , "symbol" , "number" , "bigint"]
//     {
//       if (agg.includes(typeof i)) {
//         console.log(`${i} is a ${typeof i} it is premitive data type`)
//       }
//       else {
//         console.log(`${typeof i} is not premitive data type`)
//       }
//     }
//   }
// }
// ispremetive([5, "hello", true, {}, [], ])

// const multiply = (a , b) => {
//   return a * b
// }

// const value = multiply(2, 5) +  multiply(2, 5)
// console.log(value)

// const user = {
//   firstName: "Rahul",
//   lastName: "Singh",
//   fullName: () => {
//     console.log(this.firstName + " " + this.lastName)
//   }
// }

// console.log(user.fullName())

// let num = {
//     Name:"Aman2",
//     Age:44,
// }
// let num1 = {
//     Name:"Aman1",
//     Age:44,
// }
// let num2= {
//     Name:"Aman3",
//     Age:44,
// }

// let Name = function (){
//     return "His name "+this.Name+ "his age "+this.Age
// }

// console.log(Name.call(num1));
// console.log(Name.call(num2));
// console.log(Name.call(num));
// console.log('Start');
// setTimeout(() => console.log('Timeout'), 0);
// Promise.resolve().then(() => console.log('Promise'));
// console.log('End');

// let aa = [22,33,22,11,34,44,22]
// const bb = aa.forEach((cc)=>{
//      console.log(cc)
// })

// let arr = [12,"raj",33,44,22,"raj",233]
// for(let i of arr){
//     setTimeout(()=> console.log(i),i*1000)
// }

// let student = { firstname: "Ravi", grade: "A", };
// let aa ={grade: "b"} = student
// console.log(aa)
