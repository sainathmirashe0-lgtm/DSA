// // Create the first node
// let node1 = { 
//     data: 10, 
//     next: null 
// };

// // Create the second node
// let node2 = { 
//     data: 20, 
//     next: null 
// };

// // Create the third node
// let node3 = { 
//     data: 30, 
//     next: null 
// };

// // Create the fourth node
// let node4 = { 
//     data: 40, 
//     next: null 
// };

// // Create a new node to insert at the beginning
// let newNode = { 
//     data: 5, 
//     next: null 
// };

// // Create another new node
// let inNode = { 
//     data: 50, 
//     next: null 
// };


// // Connect node1 → node2
// node1.next = node2;

// // Connect node2 → node3
// node2.next = node3;

// // Connect node3 → node4
// node3.next = node4;


// // Insert newNode (5) at the beginning
// // Before: 10 → 20 → 30 → 40
// // newNode points to node1
// newNode.next = node1;

// // Make newNode the new head
// // Now: 5 → 10 → 20 → 30 → 40
// node1 = newNode;


// // Insert inNode (50) after node3 (30)

// // node3.next currently points to node4 (40)
// // So make inNode point to node4
// inNode.next = node3.next;

// // Make node3 point to inNode
// // Now: 30 → 50 → 40
// node3.next = inNode;


// // Make node2 point to node3.next
// // node3.next is now inNode (50)
// // So this changes the link:
// // node2 → 50
// node2.next = node3.next;


// // Start traversing the linked list from the head
// let current = node1;

// // Continue until current becomes null
// while(current !== null) {

//     // Print the data of the current node
//     console.log(`${current.data}`);

//     // Move to the next node
//     current = current.next;
// }


// Q1 🟢 Next Linked List problem: Search


// let found = false;
// let node1 = { 
//     data: 10, 
//     next: null 
// };


// let node2 = { 
//     data: 20, 
//     next: null 
// };

// let node3 = { 
//     data: 30, 
//     next: null 
// };


// let node4 = { 
//     data: 40, 
//     next: null 
// };

// let newNode = { 
//     data: 5, 
//     next: null 
// };


// let inNode = { 
//     data: 50, 
//     next: null 
// };

// node1.next = node2;
// node2.next = node3;
// node3.next = node4;
// node4.next = newNode;
// newNode.next = inNode;

// let current = node1
// while(current !== null) {
//     if(current.data === 50) {
//         found = true
        
//      }
//      current = current.next;
// }
// if(found) {
// console.log(true)
// } else {
//     console.log(false)
// }

// 🟢 Q3: Find the Length of Linked List

// let count = 0;
// let node1 = { 
//     data: 10, 
//     next: null 
// };


// let node2 = { 
//     data: 20, 
//     next: null 
// };

// let node3 = { 
//     data: 30, 
//     next: null 
// };


// let node4 = { 
//     data: 40, 
//     next: null 
// };

// let newNode = { 
//     data: 5, 
//     next: null 
// };


// let inNode = { 
//     data: 50, 
//     next: null 
// };
// let lastNode  = {
//     data: 60,
//     next:null
// }
// node1.next = node2;
// node2.next = node3;
// node3.next = node4;
// node4.next = newNode;

// // Find last node
// let current = node1;

// while (current.next !== null) {
//     current = current.next;
// }

// // Insert 50 at the end
// current.next = inNode;

// // Print
// current = node1;

// while (current !== null) {
//     console.log(current.data);
//     current = current.next;
// }
// Q3 Reverse Linked List
// let node1 = {
//     data : 10,
//      next : null
// }
// let node2 = {
//     data: 20,
//     next: null,
// }
// let node3 = {
//     data : 30,
//     next : null
// }

// node1.next = node2;
// node2.next = node3;
// let curr = node1;
// let pre = null;
// while(curr!==null) {
//     let next = curr.next;
//     curr.next = pre;
//     pre = curr;
//     curr = next
    
// }
// let current = pre;
// while(current !== null) {
//     console.log(current.data);
//     current = current.next;
// }

// Q4 Linked List problem: Find Middle Node

// let node1 = {
//     data : 10,
//      next : null
// }
// let node2 = {
//     data: 20,
//     next: null,
// }
// let node3 = {
//     data : 30,
//     next : null
// }
// let node4 = {
//     data : 40,
//      next : null
// }
// let node5 = {
//     data: 50,
//     next: null,
// }
// let node6 = {
//     data : 60,
//     next : null
// }
// let count = 0;
// node1.next=node2;
// node2.next=node3;
// node3.next=node4;
// node4.next=node5;
// node5.next=node6;
// let fast = node1;
// let slow = node1;
// while(fast!==null && fast.next!==null) {
//      slow = slow.next;
//      fast = fast.next.next;
// }
// console.log(slow.data)


// 🟢 Q5 — Detect Cycle

// let node1 = {
//     data : 10,
//      next : null
// }
// let node2 = {
//     data: 20,
//     next: null,
// }
// let node3 = {
//     data : 30,
//     next : null
// }
// let node4 = {
//     data : 10,
//      next : null
// }
// let node5 = {
//     data: 20,
//     next: null,
// }
// let node6 = {
//     data : 30,
//     next : null
// }
// let count = 0;
// node1.next=node2;
// node2.next=node3;
// node3.next=node4;
// node4.next=node5;
// node5.next=node6;
// node4.next = node2;
// let fast = node1;
// let slow = node1;
// let cycle = false;
// while(fast!==null && fast.next!==null) {
    
//      slow = slow.next;
//      fast = fast.next.next;
//      if(slow === fast) {
//        cycle = true;
//        console.log(slow.data)
//        break;
//      }
// }
// if(cycle) {
//     console.log(true)
// }else {
//     console.log(false)

// }
// Q6 Find the Starting Node of the Cycle ⭐


// let node1 = {
//     data : 10,
//      next : null
// }
// let node2 = {
//     data: 20,
//     next: null,
// }
// let node3 = {
//     data : 30,
//     next : null
// }
// let node4 = {
//     data : 40,
//      next : null
// }
// let node5 = {
//     data: 50,
//     next: null,
// }
// let node6 = {
//     data : 60,
//     next : null
// }
// let count = 0;
// node1.next=node2;
// node2.next=node3;
// node3.next=node4;
// node4.next=node5;
// node5.next=node6;
// node4.next = node2;
// let fast = node1;
// let slow = node1;

// while(fast!==null && fast.next!==null) {
    
//      slow = slow.next;
//      fast = fast.next.next;
//      if(slow === fast) {
//        break;
//      }
// }
// let start = node1;

// while(start !== slow) {
//     start = start.next;
//     slow = slow.next;
// }
// let current = start;
// while(current.next !== start) {
//   current=current.next 
// }
// current.next = null;
// console.log(current.data)

// Q7 Create a Doubly Linked List

// let node1  = {
//     data : 10,
//     prev : null,
//     next : null
// }
// let node2  = {
//     data : 20,
//     prev : null,
//     next : null
// }
// let node3  = {
//     data : 30,
//     prev : null,
//     next : null
// }
// let newNode = {
//     data: 5,
//     prev: null,
//     next: null
// };
// let lastNode = {
//     data: 40,
//     prev: null,
//     next: null
// };

// node1.next = node2;
// node2.prev = node1;
// node2.next = node3;
// node3.prev = node2;
// node3.next = lastNode;
// lastNode.prev = node3
// newNode.next = node1;
// node1.prev = newNode;
// node1 = newNode;

// let curr = node1;
// while(curr !== null) {
//     if(curr.data === 20) {
//     curr.prev.next = curr.next;
//     curr.next.prev = curr.prev;
//     break;
     
//     }
   
//     curr = curr.next;
// }

// curr = node1;
// while(curr !== null) {
    
//     console.log(curr.data)
//     curr = curr.next;
// }


// console.log("reverse string")
//  curr = lastNode;

// while(curr !== null) {
//     console.log(curr.data)
//     curr = curr.prev;
// }

// Q9 Circular Linked List.


// let node1  = {
//     data : 10,
//     prev : null,
//     next : null
// }
// let node2  = {
//     data : 20,
//     prev : null,
//     next : null
// }
// let node3  = {
//     data : 30,
//     prev : null,
//     next : null
// }

// node1.next = node2;
// node2.prev = node1;
// node2.next = node3;
// node3.prev = node2;
// node3.next = node1;
// node1.prev = node3;

// let curr = node1;
// do {
//     console.log(curr.data);
//     curr = curr.next;
// } while(curr !== node1);


// let node1  = {
//     data : 10,
//     prev : null,
//     next : null
// }
// let node2  = {
//     data : 20,
//     prev : null,
//     next : null
// }
// let node3  = {
//     data : 30,
//     prev : null,
//     next : null
// }
// let newNode = {
//     data: 5,
//     prev:null,
//     next: null
// };
// node1.next = node2;
// node2.prev = node1;
// node2.next = node3;
// node3.prev = node2;
// // Circular connection
// node3.next = node1;
// node1.prev = node3;

// // Insert 5 at beginning
// newNode.next = node1;
// node1.prev = newNode;

// newNode.prev = node3;
// node3.next = newNode;

// // New head
// node1 = newNode;

// let curr = node1;
// do {
//     console.log(curr.data);
//     curr = curr.next;
// } while(curr !== node1);


// let node1  = {
//     data : 10,
//     prev : null,
//     next : null
// }
// let node2  = {
//     data : 20,
//     prev : null,
//     next : null
// }
// let node3  = {
//     data : 30,
//     prev : null,
//     next : null
// }
// let newNode = {
//     data: 5,
//     prev:null,
//     next: null
// };
// let lastNode = {
//     data: 50,
//     prev:null,
//     next: null
// }
// node1.next = node2;
// node2.prev = node1;
// node2.next = node3;
// node3.prev = node2;
// // Circular connection
// node3.next = node1;
// node1.prev = node3;

// // Insert 5 at beginning
// newNode.next = node1;
// node1.prev = newNode;


// newNode.prev = node3;
// node3.next = newNode;

// // New head
// node1 = newNode;

// lastNode.next = node1;
// node1.prev = lastNode;
// node3.next = lastNode;
// lastNode.prev = node3;

// node3 = lastNode
// let curr = node1;
// do {
//     console.log(curr.data);
//     curr = curr.next;
// } while(curr !== node1);
// console.log("reverse")
// curr = node3;
// do{
//     console.log(curr.data);
//     curr = curr.prev;
// } while(curr !== node3);



