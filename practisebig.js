// let bb =[ 33 ,"aman", , true ,null]
// for (let aa of bb)
 
// console.log(typeof(aa))

// let  person = {
//     name:"Aman",
//     age : 33  
// }
// person.city = "hamirpur"
// console.log(person)


// const aa = ((bb)=> {
//     if(bb === null || bb === undefined )
//     {
//         console.log("This statement is true")
//     }
//     else{
//         console.log("it is not this given data type")
//     }
// } )
// aa(null)


// let a = -2
// if(a>0)
// {
//     console.log("postive")
// }
// else if(a === 0)
// {
//     console.log("zero")
// }
// else if(a<0){
//     console.log("negtve")
// }
// else{
//     console.log("give me number")
// }


// let year  =  2024
// if(year % 4 == 0){
//     console.log("leap year")
// }
// else{
//     console.log("it is not leap year")
// }


// let aa = 15
// if( aa % 3 == 0 && aa % 5== 0){
//   console.log("It is devisible by both number")
// }
// else{
//     console.log("Not devisible")
// }


// let aa = [11,12,3,1,13,42,11,33,12,44]
// let aaa = 0
// for(let i of aa){
//     let bb = i++ + aaa
//     console.log(bb)
// }


// let aa = {
//   Name : "Aman",
//   class : 23
// }
// {
//     console.log(aa)
// }
// let bb = aa
// bb.sub = "english"
// {
//   console.log(bb)
// }

// const a = {aa:44}
// const b =a
// b.aa = 22
// console.log(b.aa)


// const feeze = {
//   nme : "Aman",
//   roll : 45
// }
// feeze.the = "things"
// {
//   console.log(feeze)
// }


let egion =
[
  { region: "North", salesperson: "Alice", amount: 1200 },
  { region: "South", salesperson: "Bob",   amount: 900  },
  { region: "North", salesperson: "Charlie", amount: 1500 },
  { region: "East",  salesperson: "Diana", amount: 700   },
  { region: "South", salesperson: "Evan",   amount: 1100 }
]
{
  console.log(egion)
}
let byregion = egion

for (let i of byregion)
{
  console.log([`${i.region} : ${i.amount}  `] )
}

// const students = [
//   { name: "Aisha", age: 17, grade: 88 },
//   { name: "Bimal", age: 19, grade: 72 },
//   { name: "Charu", age: 18, grade: 95 },
//   { name: "Deep",  age: 16, grade: 64 }
// ];
// for (let i of students)
// if(i.grade >= 75 && i.age>=18){
//   console.log(`"pass"`)
// }
// else{
//   console.log(`"fail" `)

// }
// console.log()


// let fruits = ["Apple" , "Banana", "Orange"]
//  function aa (bb){
//   let uu = bb.forEach()
//   {
//     return uu
//   }

// }
// console.log(aa(fruits))


let aa = "hello";
const aaa = setTimeout(() => {
  console.log(aa);
}, 5000);

console.log(aaa);

clearTimeout((aaa),7000);

