// let n=12345;
// let count = 0;
// while(n>0) {
//     count++;
//     n = Math.floor(n/10);
// }
// console.log(count);

// let n = 12345;
// let r = 0;
// while( n > 0) {
//   let dig = n % 10
//   r = r * 10 + dig;
//   n = Math.floor(n/10)
   
// }
// console.log(r);

// let a=121;
// let s = a.toString();
//  let s2 = "";

// for(let i =s.length-1; i>=0; i--) {
   
//      s2 += s[i];
  
// }
//     if(s2 === s) {
//       console.log("palidrom") 
//     } else {
//         console.log("not palidrom")
//     }


// let a = 1234;

// let sum = 0;
// while(a>0) {
//     let digit = a%10;
//     sum+= digit
//     a = Math.floor(a/10)
// }
// console.log(sum)


// let a = 1234;

// let pro = 1;
// while(a>0) {
//     let digit = a%10;
//     pro*= digit
//     a = Math.floor(a/10)
// }
// console.log(pro)

// let a=121;
// let s = a.toString();
//  let max = "";

// for(let i =0; i<s.length; i++) {
   
//      if(s[i]>max) {
//         max = s[i];
      
//     } 
// }
 // console.log(max)

// let a=121;
// let s = a.toString();
//  let min = Infinity;

// for(let i =0; i<s.length; i++) {
   
//      if(s[i]<min) {
//         min = s[i];
      
//     } 
// }
//     console.log(min) 

// let a=121;
// let s = a.toString();


// for(let i =0; i<s.length; i++) {
   
//      if(s[i]%2===0) {
//         console.log(s[i])
      
//     } 
// }

// let a=121;
// let s = a.toString();


// for(let i =0; i<s.length; i++) {
   
//      if(s[i]%2===1) {
//         console.log(s[i])
      
//     } 
// }

// let a=153
// let o=a;
// let count =3;
// let match = false;
// let n=0;
// while(a>0) {
//     let digit = a%10;
    
//     n=n+(digit**count);
    
//     a = Math.floor(a/10);
    
// }
// if(n===o) {
//     console.log("amstrong")
// } else {
//     console.log("notamstorng")
// }

// let n = 2;
// let isprime = true;
// if(n<=1) {
// isprime = false;
// } else {
//     for(let i=2; i<n; i++) {
//         if(n%i===0) {
//            isprime = false;
//            break;
           
//         } 
//     }
// }
// if(isprime) {
//     console.log("prime number")
// } else {
//     console.log(" not prime number")
// }
// let n = 10;
// if(n>=0) {
//     for(let i=0; i<n; i++) {
//         if(n%i === 0) {
//             console.log(i)
//         }
//     }
// }


// let n = 10;
// let sum = 0;
// if(n>=0) {
//     for(let i=0; i<n; i++) {
//         if(n%i === 0) {
//             sum+=i
//         }
//     }
// }
// if(sum === n) {
//     console.log("perfect number")
// }
// else {
//     console.log("not perfect number")
// }

// let a = 12;
// let b = 18;
// let gcd =1;
// for(let i=0; i<=a && i<=b; i++) {
//     if(a%i===0 && b%i===0) {
//         gcd =i;
//     }
// }

// console.log(gcd)

// let a = 12;
// let b = 18;
// let gcd =1;
// for(let i=0; i<=a && i<=b; i++) {
//     if(a%i===0 && b%i===0) {
//         gcd =i;
//     }
// }
// let lcd =1;
// lcd = (a*b)/gcd;

// console.log(lcd)
// let a=5;
// let fact =1;
// for(let i=1; i<=a; i++) {
//     fact*=i;
// }
// console.log(fact)

// let a=5;
// let fibb = 0;
// let first = 0;
// let sec =1;
// console.log(first);
// console.log(sec);
// for(let i=2; i<=a; i++) {
    
//     fibb = first + sec;
//     console.log(fibb)
//     first= sec;
//     sec = fibb;
// }

// let power =4;
// let base = 3;
// let product=1;

// for(let i =1; i<=power; i++) {
//    product*=base 
// }
// console.log(product)
// let a =1451;
// let o = a;
// let sum =0;
// while(a>0) {
//     let digit = a%10;
//     let fact = 1;
//     for(let i=1;i<=digit; i++) {
//         fact*=i;
//     }
//     sum+=fact;
//     a = Math.floor(a/10);
    
// }
// if(sum === o) {
//     console.log("Strong Number");
// } else {
//     console.log("Not Strong Number");
// }

// let a =24;
// let o = a;
// let last =0;
// let sq = a*a;
// let power = 1;

// while (a > 0) {
//     power *= 10;
//     last = sq%power
//     a= Math.floor(a / 10);

    
// }
// if(last ===o) {
//     console.log("Automorphic Number")
// } else {
//      console.log(" Not Automorphic Number")
// }


// Q166. Neon Number

// let num = 9;
// let sq = num**2;
// let sum= 0;
// while(sq>0) {
//     let digit = sq % 10;
//     sum+=digit;
//     sq= Math.floor(sq/10);
    
// }
// if(sum === num) {
//     console.log("Neon Number")
// } else {
//     console.log("Not Neon Number")
// }

/*Q167. Happy Number*/
// let num = 119;
 
// while(num>0) {
//     let sum = 0;
// while(num>0) {
    
//     let d = num % 10;
//     sum+=d*d;
//     num = Math.floor(num/10);


// }
// if(sum ===1) {
//     console.log("happy number");
//     break;
// } else if( sum===4) {
//     console.log("not happy number");
//     break;
// }
// else{
//     num = sum
// }
// }

// Q168. Harshad Number

let n =18;
let sum = 0;
while(n>0) {
    let d = n %10;
    sum+=d;
    n = Math.floor(n/10);
    
}
if(n%sum === 0) {
    console.log("Harshad Number")
} else {
     console.log("not Harshad Number")
}
