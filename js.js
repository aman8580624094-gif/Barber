// const data = [1, 12, 3, 3, 55, 55, 333,4444, 22,1];
// let largestNumber = 0;
// for (let i = 0; i < data.length; i++) {
//   const number = data[i];
//   if(
//   largestNumber<=number){
//   largestNumber = number
//   }
// }
// console.log(largestNumber)

// const smalldata = [ 12, 55, 55, 333,4444, 22];
// let smallestNumber = smalldata[0]
// for (let i = 0; i < smalldata.length; i++) {

//   if(
//   smallestNumber>smalldata[i]){
//   smallestNumber = smalldata[i]
//   }
// }
// console.log(smallestNumber)

// const array = [1,2,3,4,5,6,7,8,9,9,3,4]

// function find(value){
//         if(array.includes(value)){
//             console.log(array.indexOf(value))
//         }
//         else{
//             console.log(-1)
//         }
// }
// find(3)

// let array = [1,2,3,4,5,6,7,8,9,9,3,4]
// let newArray = [];
// for(let i=0 ;i<array.length ; i++){
//     let number = array[i]
//      if(!newArray.includes(number)){
//         newArray.push(number)
//      }
// }
// console.log(newArray)

// let array = [1,2,3,4,5,6,7,8,9,9,3,4]
// for (let i of array){
//     console.log(i)

// }

// const numbers = [1, 2, 3, 4, 5];
// const result = { even: 0, odd: 0 };
// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] % 2 === 0) {
//         result.even++;
//     } else {
//         result.odd++;
//     }
// }

// console.log(result);
// let arr = [ 33,22,33,22,44,3]
// for(let j=0 ; j<=arr.length ; j++){
//     for(let i= 0 ; i<arr.length-j-1 ; i++){
//      let temp = arr[i];
//      if(arr[i] > arr[i+1]){
//      arr[i] = arr[i+1]
//      arr[i+1] = temp
//      }
//     }
// }
// console.log(arr)

// const array = [1, [2, 3], [4, 5]]
// console.log(array.flat())

// const cart = [
//   { name: "Shirt", price: 500, quantity: 2 },
//   { name: "Shoes", price: 1500, quantity: 1 },
//   { name: "Cap", price: 200, quantity: 3 }
// ];

// const total = cart.map((data)=>{
//           data.price * data.quantity
// }).reduce((sum , item)=> { sum + item },0)
// console.log(total)

// let a ="5"
// let b = 5
// console.log(`${a==b} , ${a===b}`)

// console.log(typeof(null))

// let index = [10,12,12]
// for(let i in index){
//   console.log(i)
// }
// let indexof = [10,12,12]
// for(let i of index){
//   console.log(i)
// }

//  let obj = {name:'JS', age:25};
//  console.log(Object.keys(obj))
//  console.log(Object.values(obj))
//  console.log(obj)

//  let arr = [1,2,3];
//  arr.length = 0
//  console.log(arr)

// let obj = { a: 1 };
// let {a } = obj
// a= 2
// console.log(a)
//  console.log('5' - 2 + 3);

//  setTimeout(()=>{console.log("hii")} , 2000)
//  console.log("bye")

// console.log(..."hello")
// async function test(){return 5;}

// console.log(test());

// let data = [a,b = 10]=[5]
// console.log(a,b)

//  console.log(Boolean(''));

// let result= [1,2,3].filter((x)=> x>2)
// console.log(result)
// let p = new Promise(res => res(10)); p.then(v => console.log(v))

// let revrse = [11,33,44,66,33,22,1]
// for(let i = 0 ; i = revrse.length-1 ; i--){
//   let newArray = [ ]
//   newArray.push(revrse[i])
//   {
//     console.log(newArray)
//   }
// }

// let revrse = [11, 33, 44, 66, 33, 22, 1];
// let newArray = []

// for (let i = revrse.length - 1; i >= 0; i--) {
//   newArray.push(revrse[i]);
// }

// console.log(newArray);

// const oo = { name: "Alex", age: 25 };
// const str1 = Object.entries(oo).flat();
// console.log(str1);


// const oo = { name: "Alex", age: 25 };
// let str = JSON.stringify(oo)
// console.log(str)
