// // Q1 Stack push;
// let stack = [];
// stack.push(10)
// stack.push(20)
// stack.push(30);
// console.log(stack)

// Q2  stack pop 
// let stack = [];
// stack.push(10)
// stack.push(20)
// stack.push(30);
// let remove = stack.pop()
// console.log(remove)
// console.log(stack)

// 🟢 Q3 — Peek
// let stack = [10,20];
// let peek = stack[stack.length-1];
// console.log(peek)
// console.log(stack)

// 🟢 Q4 — Check if Stack is Empty

// let stack = [];
// if(stack.length === 0) {
//     console.log(true)
// } else {
//     console.log(false)
// }

// 🟢 Q5 — Find Stack Size

// let stack = [10, 20, 30, 40, 50];

// console.log(stack.length)

// 🟢 Q6 — Traverse a Stack

// let stack = [10, 20, 30, 40, 50];

// for(let i = 0; i<stack.length; i++) {
//     console.log(stack[i]);
// }

// 🟢 Q7 — Pop All Elements

// let stack = [10, 20, 30, 40, 50];
// while(stack.length > 0) {
//     let remove=stack.pop();
//     console.log(remove)
// }
// console.log(stack)

// 🟢 Q8 — Reverse an Array Using Stack

// let arr = [10, 20, 30, 40, 50];
// let reverse = [];
// let stack = [];
// for(let i = 0; i<arr.length; i++) {
//    stack.push(arr[i])
// }
// while(stack.length>0) {
//     reverse.push(stack.pop());
// }


// console.log(reverse)

// 🟢 Q9 — Copy a Stack

// let stack = [10, 20, 30, 40];
// let newStack = [];
// let temp =[];
// while(stack.length>0) {
//  temp.push(stack.pop());
// } 
// while(temp.length>0) {
//     newStack.push(temp.pop())
// }
// console.log(newStack)

// 🟢 Q10 — Find Largest Element in Stack

// let stack = [10, 20, 30, 40];
// let el = 0;
// let max = -Infinity;
// while(stack.length > 0) {
//     let val = stack.pop();
// if(val >max) {
//     max =val

// }

// }
// console.log(max)

// 🟢 Q11 — Find Smallest Element in Stack
// let stack = [10, 20, 30, 40];
// 
// let min = Infinity;
// while(stack.length > 0) {
//     let val = stack.pop();
// if(val <min) {
//     min = val

// }

// }
// console.log(min)

// 🔥 Next: Q12 — Search an Element in Stack
//  let stack = [10, 20, 30, 40];
//  let target = 20;
//  let found = false

//  while(stack.length>0) {
//     let val = stack.pop();
//     if(target === val) {
//         found= true
//     } 
//  }

// if(found) {
//         console.log("found")
//     } else {
//         console.log("not found")
//     }

// Q13 — Count Occurrences in Stack

//  let stack = [10,20,10,30,40,40];
//  let target = 30;
//  let count =0;
//  while(stack.length>0) {
//     let val = stack.pop();
//     if(val === target) {
//       count++
//     }
//  }
// console.log(count)

// Q14 Remove a specific element from a stack.

// let arr = [];
// let stack = [10,20,10,30,40,40]; 
// let target = 40;

// while(stack.length>0) {
//     let val = stack.pop();
//     arr.push(val)
//     if(target === val) {
//         arr.pop();

//     }
    

// }
// console.log(arr)


// Q15 Insert an Element at the Bottom of a Stack

// let stack = [10, 20, 30, 40];
// let target = 5;
// let arr =[]
// console.log(stack)
// while(stack.length>0) {
//     arr.push(stack.pop());
// }

// stack.push(target);

// while(arr.length>0) {
//      stack.push(arr.pop());
// }
// console.log(stack)

// Q16 — Reverse a Stack

// let stack = [10, 20, 30, 40];
// let arr = [];
// while(stack.length>0) {
//     arr.push(stack.pop());
// }
// console.log(arr)

// Q17 Valid parnthisys

// let str = "({[]})";
// let stack = [];
// let match = true;
// for(let i = 0 ; i <str.length; i++) {
//     if(str[i] ==="(" || str[i] ==="{"||str[i] ==="[") {
//         stack.push(str[i])
//     } else {
//         if (stack.length === 0) {
//             match = false;
//             break;
//         }
    
   

// let top = stack.pop(); 
//     if(str[i]===")" && top !=="(" ||str[i]==="}" && top !=="{" || str[i]==="]" && top !=="[" ) {
//         match = false;
//        break;
//     }

// }
// }
// if(stack.length !== 0) {
//        match = false;
       
// } 
// if(match) {
//     console.log("valid")
// } else {
//     console.log("not valid")
// }

// let str = "((()))";
// let stack = [];
// let match = true
// for(let i = 0; i<str.length; i++) {
//     let c = str[i];
//   if(c ==="(" || c ==="{" || c ==="[" ) {
//     stack.push(c)
//   } else {
//     if(stack.length === 0) {
//         match =false;
//         break;
//     } 

//     let top = stack.pop();
//     if( c === ")" && top !== "(" || c === "}" && top !== "{" || c === "]" && top !== "[" ) {
//        match = false;
//        break;
//     }
//   }
// }
// if(stack.length !== 0) {
//     match = false;
// }
//  if(match) {
//     console.log("blanced")
//  } else {
//      console.log("not blanced")
//  }

// let arr = [4, 5, 2, 10, 8];
// let arr1 = [];

// for(let i=0; i<arr.length; i++) {
    
//     let curr= arr[i];
//     let found =false
//      for (let j = i + 1; j < arr.length; j++) {
//         let adj = arr[j];
//           if(curr<adj) {
//             arr1.push(adj)
//             found = true
//             break;
//           } 
          
//     }
//     if(!found) {
//      arr1.push(-1)
          
// }
// }
// console.log(arr1)

// for (let i = arr.length - 1; i >= 0; i--) {

//     let current = arr[i];

//     while (
//         stack.length > 0 &&
//         stack[stack.length - 1] <= current
//     ) {
//         stack.pop();
//     }

//     if (stack.length === 0) {
//         result[i] = -1;
//     } else {
//         result[i] = stack[stack.length - 1];
//     }

//     stack.push(current);
// }

// let arr = [4, 5, 2, 10, 8];
// let stack = [];

// for(let i=0; i<arr.length; i++) {
//   let found = false;

//   for(let j = i-1; j >=0; j--) {
//     if(arr[j]>arr[i]) {
//       stack.push(arr[j]);
//       found = true;
      
//       break;
//     }
    
//   }

//     if(!found) {
//       stack.push(-1)
//     }

// }
// console.log(stack)

// let arr =  [4, 5, 2, 10, 8];
// let stack = [];
// let result = [];
// for(let i=0; i<arr.length; i++) {
//   let curr = arr[i];
//    while(arr.length > 0 && stack[stack.length-1] <=curr) {
//     stack.pop();
//    }
//    if(stack.length === 0) {
//     result[i] = -1;
//    } else {
//     result[i] = stack[stack.length-1]
//    }

//    stack.push(curr)
// }
// console.log(result)


// let arr =  [4, 5, 2, 10, 8];
// let stack = [];
// let result = [];
// for(let i = arr.length-1; i>=0; i--) {
//   let curr = arr[i];
//    while(arr.length > 0 && stack[stack.length-1] >=curr) {
//     stack.pop();
//    }
//    if(stack.length === 0) {
//     result[i] = -1;
//    } else {
//     result[i] = stack[stack.length-1]
//    }

//    stack.push(curr)
// }
// console.log(result)

// let prices = [100, 80, 60, 70, 60, 75, 85];

// let stack = [];
// let result = [];

// for (let i = 0; i < prices.length; i++) {

//     while (
//         stack.length > 0 &&
//         prices[stack[stack.length - 1]] <= prices[i]
//     ) {
//         stack.pop();
//     }

//     if (stack.length === 0) {
//         result[i] = i + 1;
//     } else {
//         result[i] = i - stack[stack.length - 1];
//     }

//     stack.push(i);
// }

// console.log(result);

let stack = [];
let minStack = [];

let values = [10, 20, 5, 30];

for (let val of values) {

    stack.push(val);

    if (
        minStack.length === 0 ||
        val <= minStack[minStack.length - 1]
    ) {
        minStack.push(val);
    } else {
        minStack.push(minStack[minStack.length - 1]);
    }
}

console.log(stack);
console.log(minStack);