// console.log(1)

// async function demo(){
//       console.log(2)
//       await wait (1000);
//       console.log(3)
// }
//    function wait (aa){
//     return new Promise(res => setTimeout (res , aa))
//    }
//    demo();
//    console.log(4)

// const aa = async(a,b)=>{
//     try { if (a<=b){
//         return a
//     }
//     else{
//         return b
//     }
    
// }
//     catch(error)
//     {
//         console.log("error")
//     }

// }
// console.log(aa)

// console.log(aa(46 ,47))
   


// console.log("1");

// async function demo() {
//   console.log("2");
//   await delay(1000);
//   console.log("3");
// }

// function delay(ms) {
//   return new Promise(res => setTimeout(res, ms));
// }

// demo();
// console.log("4");



// console.log("1");

// async function demo() {
//   console.log("2");
//   await delay(1000);
//   console.log("3");
// }

// function delay(ms) {
//   return new Promise(res => setTimeout(res, ms));
// }

// demo();
// console.log("4");



// console.log("A");

// async function demo() {
//   console.log("B");
// }

// demo();
// console.log("C");


// console.log("Start");

// function wait() {
//   setTimeout(() => {
//     console.log("After 1 sec");
//   }, 1000);
// }

// wait();
// console.log("End");


// async function loop() {
//   for (let i = 0; i < 3; i++) {
//     console.log(`Before ${i}`);
//     await delay(500);
//     console.log(`After ${i}`);
//   }
// }

// function delay(ms) {
//   return new Promise(res => setTimeout(res, ms));
// }

// loop();





// async function loop() { try {
//   for  (let i = 0; i < 3; i++) {
//     console.log (`Before ${i}`);
//     await delay(5000);
//     console.log(`After ${i}`);
//   }
// }
// catch(error){
// console.log(error)
// }
// }


// function delay(ms) {
//   return (res => setTimeout(res, ms));
// }

// loop();



setTimeout(() => {
  console.log("setTimeout");
}, 0);

async function test() {
  console.log("async start");
  await null;
  console.log("async end");
}

test();
console.log("script end");
