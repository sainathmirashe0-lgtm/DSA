// // Q1 Enqueu

let queue = [];
queue.push(10)
queue.push(20)
queue.push(30)
queue.push(40)
queue.push(50)

// console.log(queue)

// // Q2 Dequeue
//  queue.shift();
// console.log(queue)

// Q3 print first element 

//  let first=queue[0];
// console.log(first)

//Q4 check queue is empty 

// if(queue.length ===0) {
//     console.log(true)
// } else {
//      console.log(false)
// }

// Q5 Queue Size

// console.log(queue.length)

// Q6 traverse queue

// for(let q of queue ) {
//     console.log(q)
// }

// Q7 deQueue all element

// while(queue.length>0) {
//     queue.shift()
// }
// console.log(queue)

// Q8 search Element

// let target = 30;
// let  found = false;
// while(queue.length>0) {
//     let char = queue.shift();
//     if(char === target) {
//          found = true 
//     } 
// }
// if(found) {
//         console.log("found")
//     } else {
//         console.log("not found")
//     }

// Q9 Reverse the queue

// let arr = [];

// for(let i=queue.length-1; i>=0; i--) 
// {
    
//   let char = queue[i]
//     arr.push(char);

// }


// console.log(arr)

// Q10 copy elment to anther array

// let arr = [];

// while(queue.length>0) {
//     arr.push(queue.shift())
// }
// console.log(arr)