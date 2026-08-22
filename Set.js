// Q1

// let set = new Set();
// let a = [];
// set.add(10)
// set.add(20)
// set.add(30)
// set.add(50)
// console.log(set)

// Q2;

// let set = new Set([1,2,3,4,5]);


//     if(set.has(2)) {
//         console.log("two is have in the array");
        
//     } 
//      if(set.has(5)) {
//         console.log("five is have in the array")
//          }
//     else {
//         console.log("the number is not found")
//     }

// Q3


// let set = new Set([10, 20, 30, 40, 50]);
// set.delete(30);
// console.log(set.has(30));
// console.log(set)

// Q4

// let set = new Set([10,20,30,40,50]);
// console.log(set.size)
// set.clear();
// console.log(set.size)
// console.log(set)

// Q5

// let set = new Set([10, 20, 30, 40, 50]);

// for(let i of set) {
//     console.log(i)
// }

//Q6

// let set = new Set([10, 20, 30, 40, 50]);

// set.forEach(element => {
//     console.log(element)
// });

// Q7

// let set = new Set([10, 20, 30, 40, 50]);

// for(let value of set.values()) {
//     console.log(value)
// }

// Q8
// let set = new Set([10, 20, 30, 40, 50]);
// for(let key of set.key()) {
//    console.log(key)

// Q9

// let set = new Set([10, 20, 30]);

// console.log(set.entries());

// Q10

// let set = new Set([1, 2, 2, 3, 4, 4, 5]);

// console.log(set)

// Q11

// let set = [1, 2, 3, 4, 2]
// let count = 0;
// for(let value of set) {
//     if(value === 2) {
//         count++;
//     }

// if(count === 2) {
//     console.log(set[value])
// } else {
//     console.log(false) 
// }
// }

// Q12

// let arr = [1,2,3,2,5,6];
// let seen = new Set();
// let repeated = new Set();
// for(let i of arr) {
//     if(seen.has(i)) {
//         repeated.add(i);
//     } else {
//         seen.add(i);
//     }
// }
// console.log(repeated)

// Q13
// let arr = [1, 2, 2, 3, 4, 4, 5];
// let seen = new Set();

// let unique = new Set();
//  for(i of arr) {
//    let count=0;
//    for(let j of arr) {
//      if(i===j) {
//         count++
//      }
//    }
//     if(count === 1) {
//         unique.add(i)
//     }
//  }
//  console.log(unique)

// Q14

// let set = new Set([10, 20, 30, 40]);

// if(set.has(30)) {
//     console.log("30 is exits")
// } else {
//     console.log("element is not existed");
// }

// Q15

// let a = [1, 2, 3, 4];
// let b = [3, 4, 5, 6];
// let set = new Set(b);
// let inter = new Set();

// for(i of a) {
//     if(set.has(i)) {
//         inter.add(i)
//     }
// }
// console.log(inter)

// let a = [1, 2, 3];
// let b = [3, 4, 5];
// let union = new Set([...a,...b]);
// console.log(union)

// let a = [1, 2, 3, 4]
// let b = [3, 4, 5]
// let set = new Set(b);
// let dif = new Set();
// for(i of a ) {
//     if(set.has(i)) {
//         // nothing
//     } else {
//         dif.add(i)
//     }
// }
// console.log(dif) 

let set = new Set([1, 2, 2, 3, 4, 4, 5]);
let u = [];


