

function foo1(x) {
  if (x > 10) {
    return x * 2;
  }
}
console.log(foo1(5));
console.log(foo1(20));


function foo2() {
  console.log("Inside foo2");
  return;
  console.log("After return");
}
console.log(foo2());


function foo3(a, b) {
  if (!b) {
    return a;
  }
  return a + b;
}
console.log(foo3(5));
console.log(foo3(5, 3));
console.log(foo3(5, 0));


function foo4(arr) {
  for (let x of arr) {
    if (x % 2 === 0) {
      return x;
    }
  }
  return "No even found";
}
console.log(foo4([1, 3, 5]));
console.log(foo4([1, 4, 5]));


function foo5(x) {
  if (x === 0) return 0;
  if (x < 0) return;
  return x * 10;
}
console.log(foo5(-3));
console.log(foo5(0));
console.log(foo5(5));


function foo6(a, b) {
  return
  a + b;
}
console.log(foo6(2, 3));


function foo7(obj) {
  obj.value = obj.value + 1;
}
let o = { value: 10 };
console.log(foo7(o));
console.log(o.value);






// Write a function greet(name) that prints "Hello, <name>!". Does this function need a return statement? Why or why not?

// Write a function double(n) that returns n * 2. Then, what happens if you remove the return keyword?

// Write a function sumIfPositive(a, b) that returns the sum a + b only if both a and b are positive; otherwise, it returns nothing (i.e. implicitly undefined).

// Write a function findFirstEven(arr) that returns the first even number in the array arr. If none found, it returns undefined (no explicit return).

// Write a function checkAge(age) that:

// If age < 0, returns the string "Invalid".

// If age < 18, returns "Minor".

// Otherwise, returns "Adult".

// Write a function maybeLog(message, shouldLog) that logs message only if shouldLog === true. Should this function return something? Explain.

// Write a function min(a, b) that returns the smaller of two numbers. But if they are equal, it returns nothing (implicitly undefined).