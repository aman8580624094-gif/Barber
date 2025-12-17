
// Question number 1


// const users = [{name: 'Alice'}, {name: 'Bob'}, {name: 'Charlie'}];

// users.map((n)=>
// {
//     console.log(n.name)
// }
// )

// Question number 2





// Question number 3

// const fruit = ['apple', 'banana']
// let upper = fruit.map((up) => {
//     let cc = up.charAt(0).toUpperCase() + up.slice(1)
//     return cc
// });
// console.log(upper)



// Question number 4

// const nums = [1, 2, 3, 4];
// const squarenumber = nums.map((q) =>{
//     let sq = (q**2) 
//     return sq
// })
// const flt = squarenumber.filter((fl)=>{
//   return(fl%2 ==0)
// })
// console.log(flt)


// Question number 5


// const cities = ['Austin', 'Boston', 'Atlanta', 'Chicago'];
// const fistletter =cities.map((citie)=>{
//     let first = (citie.replace(0), "A")
//     console.log(first + citie.slice(1))
// })

// Question number 6

// const emails = ['john@gmail.com', 'no-at-symbol.com', 'jane@xyz.com']
// const mail = emails.filter((n) =>{
//     let findmail = n.includes("@")
//     return findmail
// })
// console.log(mail)



// Question number 7

const users = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 }
];
const userprofile = users.map((m) => {
    return m (`${m.name} is ${m.age} years old`)
})
console.log(userprofile)


// Question number 8

// const nums = [1, 2, 3, 4]
// const double = nums.map((square)=>{
//     let power = square**2
//     return power
// })
// console.log(double)
// const greater = double.filter((ten)=>
// {
//     return (ten>10)
// })
// console.log(greater)

// const usersdata = [
//     { name: 'John', age: 17 },
//     { name: 'Jane', age: 22 },
//     { name: 'Ankit', age: 16 },
//     { name: 'Aman', age: 16 },
//     { name: 'Aryan', age: 16 },
//     { name: 'Aditya', age: 16 },
// ]
// let aa = usersdata.filter((n) => n.name.toLowerCase().includes("a")).map((u)=>u.name)
// console.log(aa) 



// const users = [
//   { name: "Alice", age: 25 },
//   { name: "Bob", age: 20 },
//   { name: "Charlie", age: 30 },
// ];
// const usersthings = users.filter((qq) => qq.age>=21)
// console.log(usersthings)

// const uai = users.map((ee)=> ee.name)
// console.log(uai)



// const numbers = [1, 2, 3, 4, 5, 6];
// const evenno = numbers.filter((nn) => nn%2==0).map((ss) => ss**2)
// console.log(evenno)


// const people = [
//   { firstName: "John", lastName: "Doe" },
//   { firstName: "Jane", lastName: "Smith" },
// ];
// const indentity = people.map((a)=>`${a.firstName} ${a.lastName}`)
// console.log(indentity)


// const orders = [
//   { id: 1, amount: 250, status: "completed" },
//   { id: 2, amount: 450, status: "pending" },
//   { id: 3, amount: 300, status: "completed" },
//   { id: 4, amount: 700, status: "completed" },
//   { id: 5, amount: 600, status: "completed" },
// ];

// let statics= orders.filter((m)=> m.status.includes("completed")).map((h)=> h.amount)
// console.log(statics)



// const tasks = [
//   { title: "Task 1", priority: "high" },
//   { title: "Task 2", priority: "low" },
//   { title: "Task 3", priority: "medium" },
// ];

// const value = tasks.map((y) => `"${y.title}":${y.priority} `)
// console.log(value.toString())


// const products = [
//   { name: "Laptop", category: "Electronics", price: 1500 },
//   { name: "Shirt", category: "Clothing", price: 50 },
//   { name: "Phone", category: "Electronics", price: 800 },
// ];
// const electronics = products.filter((u) => u.category.includes("Electronics")).map((p) => `"Product : ${p.name} Price : ${p.price}"`)
// console.log(electronics.toString())


// const products = [
//   { name: "Shirt", price: 500 },
//   { name: "Shoes", price: 1500 },
//   { name: "Hat", price: 700 },
// ];
// const increase = products.map((i)=> `${10/100 * i.price + i.price}`).filter((j)=> j>=1000)
// console.log(increase)


// const orders = [
//   {
//     id: 1,
//     items: [
//       { name: "apple", qty: 2, price: 3 },
//       { name: "banana", qty: 5, price: 1 }
//     ],
//     status: "delivered"
//   },
//   {
//     id: 2,
//     items: [
//       { name: "pear", qty: 4, price: 2 },
//       { name: "apple", qty: 1, price: 3 }
//     ],
//     status: "pending"
//   },
//   {
//     id: 3,
//     items: [
//       { name: "orange", qty: 3, price: 2 }
//     ],
//     status: "delivered"
//   }
// ];

// const revenue = orders.filter((f) => f.status === ("delivered")).map((n)=> n.items ).flat().map((j)=> `${j.qty * j.price}`)
// console.log(revenue)



// const data = [
//   { user: "Sam", tags: ["js", "node", "backend" , "frontaman"] },
//   { user: "Dean", tags: [] },
//   { user: "Lily", tags: ["node", "react", "frontend"] }
// ];
// const things = data.filter((j)=> j.tags.includes("front"))
// console.log(things)

// const numbers = [10, 25, 30, 45, 50];
// const number = numbers.filter((a)=> a%2==0)
// console.log(number)


// const numbers = [10, 25, 30, 45, 50];
// const number = numbers.find((a)=> a%2==0)
// console.log(number)


// const numbers = [1,2,3,4,5,6];
// const data = numbers.map((a)=> a*2 )
// console.log(data)

// const numbers = [1, 2, 3, 4, 5];
// numbers.forEach(function(number) {
//   console.log(number*2);
// });

// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const sq = arr.map((n)=> n**2).filter((m)=> m%3==0)
// console.log(sq)

// const fisrtflt = arr.filter((q)=> q%3==0).map((s)=> s**2)
// console.log(fisrtflt)


// const products = [
//   { id: 1, name: "Laptop", price: 1500, rating: 4.7, inStock: true },
//   { id: 2, name: "Phone", price: 700, rating: 4.2, inStock: false },
//   { id: 3, name: "Tablet", price: 1200, rating: 4.8, inStock: true },
//   { id: 4, name: "Monitor", price: 300, rating: 4.1, inStock: true },
//   { id: 5, name: "Keyboard", price: 100, rating: 3.9, inStock: false }
// ];
// const rating = products.filter((m)=> m.rating >=4.5).map((n)=>  `${n.name}  ${n.price}`).sort()
// console.log(rating)
  


// const posts = [
//   {
//     id: 1,
//     title: "Post 1",
//     comments: [
//       { text: "Great post!", likes: 5 },
//       { text: "Needs improvement", likes: 1 }
//     ]
//   },
//   {
//     id: 2,
//     title: "Post 2",
//     comments: [
//       { text: "Loved it", likes: 15 },
//       { text: "Could be better", likes: 2 }
//     ]
//   },
//   {
//     id: 3,
//     title: "Post 3",
//     comments: []
//   }
// ];
  
// const filteredPosts = posts?.map((p)=>{
//   let a = p.id
//   return {proposedComments : a }

// console.log(filteredPosts)


// .filter((c)=>c?.likes >= 5) .map((n) => {
//     return { proposedComments: n };
//   }
    


