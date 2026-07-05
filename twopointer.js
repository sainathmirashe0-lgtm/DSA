class Twopointer {

sorting() {
let arr = [1,2,3,4,5];
let right =0;
let left = arr.length-1;
    while(right<left) {
        let temp = arr[right];
        arr[right] = arr[left];
        arr[left] = temp;
        right++;
        left--;
    }
  return arr;
}
 sortingStri() {
     let str = "SAINATH".split("");
     let right =0;
     let left = str.length-1;
     while(right< left) {
         let temp = str[right];
         str[right] = str[left];
         str[left] = temp;
         right++;
         left--;
     }
     return str.join("")
 }
 
 Palindrome() {
     let str = "madam".split("");
     let str2 = "madam";
     let right = 0;
     let left = str.length -1;
     while(right<left) {
         let temp = str[right];
         str[right] = str[left];
         str[left] = temp;
         right++;
         left--;
     }
        let reverse = str.join("");
     if(reverse === str2) {
         return "Palindrome";
     } else {
         return "Not Palindrome";
     }
     
 }
 
 zerotoend() {
     let arr = [0,1,0,3,12];
     let non =[];
     let zero =[];
     let result = [];
     for(let i= 0; i<arr.length; i++){
         if(arr[i]===0) {
             zero.push(arr[i]);
         } else {
             non.push(arr[i]);
         }
         
     }
     result =[ ...non , ...zero];
     return result;
}
remove_duplicate() {
     let arr = [1,1,2,2,3,4,4];
   
    let unique = [];
    for(let i=0; i<arr.length; i++) {
        let dup = false;
      for(let j =0; j<i; j++) {  
        if(arr[i] === arr[j]) {
          dup=true;
        } 
        }
        if(!dup) {
            unique.push(arr[i])
        }
        
      }
      return unique;
    
}
zerotoendtwop () {
 let arr = [3,4,0,4,0,5,7];
  let start =0;
  for(let i = 0; i<arr.length; i++) {
    if(arr[i] !== 0) {
        let temp = arr[i];
        arr[i] = arr[start];
        arr[start]= temp;
        start++;
    }
  }
  return arr;
}
remove_duplicate_twop() {
    let arr = [1,1,2,2,3,4,4];
    let arr2 = []
    for(let i=0;i<arr.length; i++) {
    let next = i+1;
    let dul = false;
    if(arr[i] === arr[next]) {
        dul = true;
    }
    if(!dul) {
      arr2.push(arr[i]);
    }
    } 
    return arr2;
   
}
//its wrong answer
pair_sum() {
    let arr = [1,2,3,4,6,8];
    let target = 10;
    let sum =0;
    for(let i=0; i<arr.length; i++) {
        let next = i+1;
        let sum = arr[next] + arr[i];
        if(sum === target) {
            return (`${arr[next]}+${arr[i]}=${sum}`)
        }
        
    }
}
pair_sumtwop() {
   let arr = [1,2,3,4,6,8];
   let target = 100;
   let start = 0;
   let end = arr.length-1;
   let found =false;
   while(start<end) {
     let sum = arr[start] + arr[end];
     if(sum === target) {
        found=true;
        return(`${arr[start]}+${arr[end]}`);
            
     } else if(sum<target) {
        start++;
     } else {
       end--;
     }
    
   } 
   if(!found) {
    return ("pair is not found");
   }
}
}
let obj = new Twopointer();
console.log(obj.pair_sum())
