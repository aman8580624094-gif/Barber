const namee = ["Aman" , "Rahul" , "divesh" , "Arjun" ,"Mahi" ]

console.log(namee.indexOf("Rahul") ,namee.indexOf("Mahi") )
namee.push("grapes")
console.log(namee)
namee.pop()
console.log(namee)
namee.unshift("kiwi")
console.log(namee)
namee.shift("kiwi")
console.log(namee.toString())
let numbers = [10, 20, 30, 40, 50];
console.log(numbers.indexOf(30), numbers.indexOf(70))

let nestedArr = [1, [2, 3], [4, [5, 6]]]

let colors = ["red", "blue", "green", "yellow"];
colors.splice(1,2 , "blue")
console.log(colors)
colors.splice(1,0 ,"Purple" , "Orange")
console.log(colors)

let nums = [1, 2, 3, 4, 5]
nums.splice(3,5)
console.log(nums)
nums.splice(0,2, 99,344)
console.log(nums)



let student_name  = ["Aman" , "Rahul" , "Divya" , "kanika"]
student_name.unshift("Sharma")
console.log(student_name)
student_name.pop()
console.log(student_name)
console.log(student_name.indexOf("Rahul"))