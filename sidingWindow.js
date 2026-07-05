class SidingWindow {
 
 maxSum() {

let arr = [2,1,5,1,3,2];
let k = 3;
let w = 0;
for(let i = 0; i<k; i++) {
    w +=arr[i];
    
}
let sum = w;

for(let i =k; i<arr.length; i++) {
    w = w - arr[i-k] + arr[i];
    if(w>sum) {
    sum =w;
}
}

return sum;
 }

 allavg() {
    let arr = [1,2,3,4,5];
let k = 2;
let w = 0;
let avgs = [];
for(let i=0; i<k; i++) {
    w +=arr[i];
}

avgs.push( w / k)
for(let i = k; i<arr.length; i++) {
    w = w - arr[i-k] + arr[i];
    let avg = w / k;
    
     avgs.push(avg);
}
return avgs
 }
maxinwindow() {
    let arr = [1,3,2,5,4];
let k = 2;
let allmax =[];

for(let i =0; i<=arr.length-k; i++) {
   let max =arr[i];
   
   for(let j =i; j< i+k; j++) {
       if(arr[j] > max) {
           max = arr[j];
          
       }
   }
    allmax.push(max);
   
}
return allmax
}
minsum() {
let arr = [2,1,5,1,3,2];
let k = 3;
let min = Infinity;
let w = 0;
for(let i=0; i<k; i++) {
    w+=arr[i];
}
min = w;
for(let i = k; i<arr.length; i++) {
  w = w - arr[i-k] + arr[i];
  if(w < min) {
    min = w;
  }
  
}
return(min)

}
countnegeachwindow() {
    let arr = [2, -1, 5, -3, 4, -2];
let k = 3;
let negs = [];


for(let i=0; i<=arr.length-k; i++) {
    let count =0;
    for(let j =i; j < i+k; j++) {
        if(arr[j] < 0) {
          count++;
            
        }
        
    }
   negs.push(count);
}
return(negs)

}
SumofMaxAvg()  {
let arr = [1, 12, -5, -6, 50, 3];
let k = 4;

let sumavg = 0;
let avg = 0;
let w = 0;

// First window
for(let i = 0; i < k; i++) {
    w += arr[i];
}

sumavg = w / k;

// Sliding window
for(let i = k; i < arr.length; i++) {
    w = w - arr[i-k] + arr[i];
    avg = w / k;

    if(avg > sumavg) {
        sumavg = avg;
        console.log(sumavg);
    }
}
}

// Q111. Minimum Average Subarray of Size K

miniAvg() {
let arr = [1,12,-5,-6,50,3];
let k = 4;
let w=0;

for(let i=0; i<k; i++) {
    w+=arr[i];
}
let avg = w / k;

for(let i = k; i<arr.length; i++){
    w = w - arr[i-k] + arr[i];
   let minavge = w / k;
    if(avg<minavge) {
        minavge=avg ;
        return(minavge)
        
    }
}
}

// Q112. Count Positive Numbers in Every Window
CountPositive(){
let arr = [-1,2,3,-4,5];
let k = 3;
let countarr =[];
for(let i=0; i<=arr.length-k; i++){
    let count = 0;
    for(let j =i; j<i+k; j++) {
        if(arr[j]>0) {
            count++;
        }
    }
    countarr.push(count);
}
return countarr;
} 
// Q113. Count Even Numbers in Every Window
CountEven() {
    let arr = [1,2,4,5,6];
    let k = 3;
    let countEven = 0;
    let countEvenArr = [];
    for(let i =0; i<=arr.length-k; i++) {
        let count=0;
        for(let j=i; j<i+k; j++) {
            if(arr[j] % 2 == 0) {
               count++;

            }
        }
        countEvenArr.push(count);
    }
    return countEvenArr;
}
// Q114. Count Odd Numbers in Every Window
CountOdd() {
   let arr = [1,2,4,5,6];
let k = 3;
    
    let countEven = 0;
    let countEvenArr = [];
    for(let i =0; i<=arr.length-k; i++) {
        let count=0;
        for(let j=i; j<i+k; j++) {
            if(arr[j] % 2 == 1) {
               count++;
            }
        }
        countEvenArr.push(count);
    }
    return countEvenArr;
}
// Q115. Sum of Every Window
SumofEveryWindow() {
    let arr = [1,2,3,4,5];
let k = 2;
let ArraySum =[];

let w = 0
for(let i= 0; i<k; i++) {
    w+=arr[i];
}

ArraySum.push(w);
for(let i=k; i<arr.length; i++) {
    w= w- arr[i-k] + arr[i];
    ArraySum.push(w);
}
return(ArraySum)
}
}
 let obj = new SidingWindow();
 console.log(obj.SumofEveryWindow())