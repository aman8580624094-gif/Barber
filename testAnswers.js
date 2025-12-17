// function foo1(x) {
//   if (x > 10) {
//     return x * 2;
//   }
// }
// console.log(foo1(5));
// console.log(foo1(20));

// // answer is 20



// function foo2() {
//   console.log("Inside foo2");
//   return;
//   console.log("After return");
// }
// console.log(foo2());

// // answer is Inside foo2

// function foo3(a, b) {
//   if (!b) {
//     return a;
//   }
//   return a + b;
// }
// console.log(foo3(5));
// console.log(foo3(5, 3));
// console.log(foo3(5, 0));

// function foo4(arr) {
//   for (let x of arr) {
//     if (x % 2 === 0) {
//       return x
//     }
//   }
//   return "No even found";
// }
// console.log(foo4([6, 4, 5]));
// console.log(foo4([2, 4, 5]));

// function foo5(x) {
//   if (x === 0) return 0;
//   if (x < 0) return;
//   return x * 10;
// }
// console.log(foo5(-3));
// console.log(foo5(0));
// console.log(foo5(5));


// const foo6 = (a, b) => {
//   return a + b;
// }
// console.log(foo6(2, 3));

// function foo7(obj) {
//   obj.value = obj.value + 1;
//   return obj.value
// }
// let o = { value: 10 };
// foo7(o);
// foo7(o);
// console.log(o.value);

// const arror = (num) => {
//    num = num + 1;
//    return num 
//   }

// console.log(arror(10)) 

//Write a function greet(name) that prints "Hello, <name>!". Does this function need a return statement? Why or why not?
// let data = (nam) => {
//   console.log(`Hello ${nam}`)
// }
// data("Aman")


// const double = (n) => {
//   return n * 2
// }
// console.log(double(20))

// let agg = (age) =>{
//   if(age<0){
//     return "invalid"
//   }
//   else if(age < 18)
//   {
//   return "Minor"
//   }
//   else{
//   return "Adult"
//   }
// }
// console.log(agg(88))


// const agg = (age) => {

// switch (agg){
//   case (age < 0):
//     return("invalid")

//   case  (age<18):
//     return("minor")
  
//   case 
//     return("adult")
//   }
// }

// console.log(age(22))


// let arr = [99,33,44,333,11,44,55,66,77]
// const aa = (x,y)=>{
//   if(x <= y){
//   return x  
//   }
//   else{
//     return y
//   }
// }
// console.log(aa())
// let array = [22,2,1,4,4,5,6,4,6]
// let numbers = array.map ((h1) =>{
//     {
//       return h1 ** 2
//     }

// })
// console.log(numbers)


// let array = [1, 2, 3, 4, 5]
// const aa =  array.filter((h1) =>{
//     return h1%2 != 0 
// })
// const aag = aa.map ((oo) =>{
//       return oo **2
// })
//  const yy = aag.reduce((kk,uu) =>{
//       return kk + uu
//  })

// console.log(aa)
// console.log(aag)
// console.log(yy)

// for(let i = 0;i<10;i++){
   
//     if(i===5){
//         break
//     }
//      console.log(i)
// }

// for(let i = 0;i<10;i++){
  
//     if(i===5){
//         continue
//     }
//       console.log(i)
// }

const products = [
  { name: "Pen", price: 10, category: "stationery" },
  { name: "Notebook", price: 50, category: "stationery" },
  { name: "Shirt", price: 300, category: "clothing" },
  { name: "Socks", price: 50, category: "clothing" },
];
console.log(products)
function aa(){
let bb = products.includes("")
    {
        console.log(bb.category)
    }
}