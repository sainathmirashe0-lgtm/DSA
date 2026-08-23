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

// let arr =[1, 2, 2, 3, 4, 4, 5];
// let u = [];

// for(let i =0; i<arr.length; i++) {
//     let count =0;
//     for(let j = 0; j<arr.length; j++) {
//         if(arr[i] === arr[j]) {
//          count++;
//         }
//     }
   
// if (count === 1) {
//     u.push(arr[i])

// } 
  
// }
// console.log(u)

// let set = new Set([1,2,2,3,3,4,5,6]);

// let seen = new Set([]);

// let found  = false;

// for(let val of set) {
//     if(seen.has(val)) {
//       found = true;
//       break;
//     } else {
//         seen.add(val);
//     }
// }
// console.log(seen)

// const a = [1, 2, 3];
// const b = [3, 4, 5];
// let bs = new Set(b);
// let as = new Set(a);
// let common = [];
// let sd = new Set([])

// for(let i of a) {
//     if(bs.has(i)) {
//        common.push(i)
//     } else {
//         sd.add(i)
//     }
// }
// for(let i of b) {
//     if(as.has(i)) {
//        common.push(i)
//     } else {
//         sd.add(i)
//     }
// }
// console.log(sd)
// console.log("duplicalicate element", common)

// const arr = [5, 3, 8, 2, 3, 9, 8];
// let arrs = new Set(arr);
// let b = new Set([]);
// for(i of arr) {
//     if(b.has(i)) {
//         console.log(i);
//         break;
//     } else {
//         b.add(i)
//     }
// }

// const arr = [1, 2, 3, 5, 6];
// let n = arr.length+1;
// let sum=0;
// let total = n*(n+1)/2;
// for(let i of arr) {
//     sum += i;
// }
// let final = total - sum;
// console.log(final)
// const arr = [1, 2, 3, 5, 6];

// let seen = new Set(arr);

// for(let i=1; i<=arr.length+1;i++) {
//   if(!seen.has(i)) {
//     console.log(i)
//     break
//   }
// }
// const a = [1, 2, 3, 4, 5];
// const b  =  new Set([2, 3, 5, 7])
// const c = new Set( [2, 3, 8, 5])
// let common = new Set()
// for(let i of a) {
//     if(b.has(i) && c.has(i)) {
//      common.add(i);
//     }
// }
// console.log(common)

// const arr = [100, 4, 200, 1, 3, 2];
// const set = new Set(arr);
// let longest = 0;
// for(let i of set) {
//     if(!set.has(i-1)) {
//         let curr = i;
//         let count = 1;
//         while(set.has(curr+1)) {
//             curr++;
//             count++;
//         }
//         longest = Math.max(longest,count)
//     }
// }
// console.log(longest);
// const arr = [2, 4, 3, 7, 8, 5];
// const target = 10;

// const seen = new Set();

// for (let i of arr) {
//     let need = target - i;

//     if (seen.has(need)) {
//         console.log(need, i);
//         break;
//     }

//     seen.add(i);
// }