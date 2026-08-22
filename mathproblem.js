/* ============================================================
   1. COUNT DIGITS OF A NUMBER
   Problem: n=12345 -> count = 5
   Logic: keep dividing n by 10 (integer division) until it becomes 0,
          counting how many divisions it takes
   TC: O(log n) | SC: O(1)
============================================================ */
let n1 = 12345;
let count1 = 0;
while (n1 > 0) {
    count1++;
    n1 = Math.floor(n1 / 10);
}
console.log(count1);


/* ============================================================
   2. REVERSE A NUMBER
   Problem: n=12345 -> r=54321
   Logic: extract last digit (n%10), build result by shifting it left
          (r*10) and adding the digit, then strip last digit from n
   TC: O(log n) | SC: O(1)
============================================================ */
let n2 = 12345;
let r = 0;
while (n2 > 0) {
    let dig = n2 % 10;
    r = r * 10 + dig;
    n2 = Math.floor(n2 / 10);
}
console.log(r);


/* ============================================================
   3. PALINDROME NUMBER CHECK (via string reversal)
   Problem: a=121 -> is it the same forwards and backwards?
   Logic: convert to string, build reversed string char by char,
          compare original string vs reversed string
   TC: O(d) where d = number of digits | SC: O(d)
============================================================ */
let a3 = 121;
let s3 = a3.toString();
let s2 = "";
for (let i = s3.length - 1; i >= 0; i--) {
    s2 += s3[i];
}
if (s2 === s3) {
    console.log("palindrome");
} else {
    console.log("not palindrome");
}


/* ============================================================
   4. SUM OF DIGITS
   Problem: a=1234 -> sum = 1+2+3+4 = 10
   Logic: extract last digit each loop, add to sum, strip last digit
   TC: O(log n) | SC: O(1)
============================================================ */
let a4 = 1234;
let sum4 = 0;
while (a4 > 0) {
    let digit = a4 % 10;
    sum4 += digit;
    a4 = Math.floor(a4 / 10);
}
console.log(sum4);


/* ============================================================
   5. PRODUCT OF DIGITS
   Problem: a=1234 -> product = 1*2*3*4 = 24
   Logic: same digit-extraction loop as sum, but multiply instead
   NOTE: start "pro" at 1 (multiplicative identity), not 0
   TC: O(log n) | SC: O(1)
============================================================ */
let a5 = 1234;
let pro = 1;
while (a5 > 0) {
    let digit = a5 % 10;
    pro *= digit;
    a5 = Math.floor(a5 / 10);
}
console.log(pro);


/* ============================================================
   6. FIND MAX DIGIT (via string comparison)
   Problem: a=121 -> max digit = "2"
   NOTE: comparing s[i] > max works here because JS compares
         single-char strings lexicographically, which matches
         numeric order for single digits "0"-"9"
   TC: O(d) | SC: O(1)
============================================================ */
let a6 = 121;
let s6 = a6.toString();
let max6 = "";
for (let i = 0; i < s6.length; i++) {
    if (s6[i] > max6) {
        max6 = s6[i];
    }
}
console.log(max6);


/* ============================================================
   7. FIND MIN DIGIT (via string comparison)
   Problem: a=121 -> min digit = "1"
   Start min at Infinity so first digit always replaces it
   (comparing string < number works due to JS type coercion)
   TC: O(d) | SC: O(1)
============================================================ */
let a7 = 121;
let s7 = a7.toString();
let min7 = Infinity;
for (let i = 0; i < s7.length; i++) {
    if (s7[i] < min7) {
        min7 = s7[i];
    }
}
console.log(min7);


/* ============================================================
   8. PRINT EVEN DIGITS
   Problem: a=121 -> check each digit for evenness
   BUG: s[i] is a STRING character, and %2 on a string coerces it
        to a number first (works for single digits, but fragile).
        Safer: use Number(s[i]) % 2 === 0 explicitly.
   TC: O(d) | SC: O(1)
============================================================ */
let a8 = 121;
let s8 = a8.toString();
for (let i = 0; i < s8.length; i++) {
    if (s8[i] % 2 === 0) {
        console.log(s8[i]);
    }
}


/* ============================================================
   9. PRINT ODD DIGITS
   Problem: a=121 -> check each digit for oddness
   Same string/number coercion note as above applies here
   TC: O(d) | SC: O(1)
============================================================ */
let a9 = 121;
let s9 = a9.toString();
for (let i = 0; i < s9.length; i++) {
    if (s9[i] % 2 === 1) {
        console.log(s9[i]);
    }
}


/* ============================================================
   10. ARMSTRONG NUMBER
   Problem: 153 = 1^3 + 5^3 + 3^3 = 1+125+27 = 153 -> Armstrong!
   Logic: count = number of digits (3 for a 3-digit number),
          for each digit, raise it to the power of "count",
          sum all these powered digits, compare to original number
   TC: O(log n) | SC: O(1)
============================================================ */
let a10 = 153;
let o10 = a10;
let power10 = 3;   // number of digits in 153
let n10 = 0;
while (a10 > 0) {
    let digit = a10 % 10;
    n10 = n10 + digit ** power10;
    a10 = Math.floor(a10 / 10);
}
if (n10 === o10) {
    console.log("armstrong");
} else {
    console.log("not armstrong");
}


/* ============================================================
   11. PRIME NUMBER CHECK
   Problem: n=2 -> is it only divisible by 1 and itself?
   Logic: numbers <= 1 are not prime.
          Otherwise check divisibility from 2 up to n-1;
          if ANY divisor found, it's not prime.
   NOTE: can be optimized to loop only up to sqrt(n) for efficiency
   TC: O(n) (O(sqrt n) if optimized) | SC: O(1)
============================================================ */
let n11 = 2;
let isprime = true;
if (n11 <= 1) {
    isprime = false;
} else {
    for (let i = 2; i < n11; i++) {
        if (n11 % i === 0) {
            isprime = false;
            break;
        }
    }
}
if (isprime) {
    console.log("prime number");
} else {
    console.log("not prime number");
}


/* ============================================================
   12. PRINT ALL DIVISORS OF N
   Problem: n=10 -> divisors: 1,2,5,10 (but loop starts at i=0!)
   BUG: loop starts at i=0 -> n % 0 is NaN (never === 0), so it's
        harmless here but wastes an iteration. Also i<n means it
        misses n itself as a divisor (10 won't be printed).
        Better: for (let i = 1; i <= n; i++)
   TC: O(n) | SC: O(1)
============================================================ */
let n12 = 10;
if (n12 >= 0) {
    for (let i = 0; i < n12; i++) {
        if (n12 % i === 0) {
            console.log(i);
        }
    }
}


/* ============================================================
   13. PERFECT NUMBER CHECK
   Problem: a number equal to the sum of its proper divisors
            (e.g. 28 = 1+2+4+7+14). n=10 is NOT perfect.
   BUG: same as above - loop starts at i=0 (n%0 skipped implicitly
        since it's never === 0, so effectively harmless) and i<n
        excludes n itself, which is correct for PROPER divisors,
        so this part is actually fine for the perfect number logic.
   TC: O(n) | SC: O(1)
============================================================ */
let n13 = 10;
let sum13 = 0;
if (n13 >= 0) {
    for (let i = 0; i < n13; i++) {
        if (n13 % i === 0) {
            sum13 += i;
        }
    }
}
if (sum13 === n13) {
    console.log("perfect number");
} else {
    console.log("not perfect number");
}


/* ============================================================
   14. GCD (Greatest Common Divisor) - brute force
   Problem: gcd(12,18) = 6
   Logic: check every number from 0 up to min(a,b),
          keep updating gcd whenever BOTH a and b are divisible by i
          (the largest such i found is the answer)
   TC: O(min(a,b)) | SC: O(1)
   (Euclidean algorithm would be O(log(min(a,b))) - much faster)
============================================================ */
let a14 = 12;
let b14 = 18;
let gcd = 1;
for (let i = 0; i <= a14 && i <= b14; i++) {
    if (a14 % i === 0 && b14 % i === 0) {
        gcd = i;
    }
}
console.log(gcd);


/* ============================================================
   15. LCM (Least Common Multiple) - using GCD
   Problem: lcm(12,18) = 36
   Formula: LCM(a,b) = (a*b) / GCD(a,b)
   Logic: reuse the same GCD-finding loop, then apply the formula
   TC: O(min(a,b)) | SC: O(1)
============================================================ */
let a15 = 12;
let b15 = 18;
let gcd15 = 1;
for (let i = 0; i <= a15 && i <= b15; i++) {
    if (a15 % i === 0 && b15 % i === 0) {
        gcd15 = i;
    }
}
let lcd = (a15 * b15) / gcd15;
console.log(lcd);


/* ============================================================
   16. FACTORIAL (iterative)
   Problem: 5! = 5*4*3*2*1 = 120
   Logic: multiply fact by every number from 1 to a
   TC: O(n) | SC: O(1)
============================================================ */
let a16 = 5;
let fact16 = 1;
for (let i = 1; i <= a16; i++) {
    fact16 *= i;
}
console.log(fact16);


/* ============================================================
   17. FIBONACCI SERIES (iterative)
   Problem: print first "a" fibonacci numbers: 0,1,1,2,3,5...
   Logic: keep two running values (first, sec), each new term is
          their sum, then shift: first becomes sec, sec becomes new term
   TC: O(n) | SC: O(1)
============================================================ */
let a17 = 5;
let first = 0;
let sec = 1;
console.log(first);
console.log(sec);
for (let i = 2; i <= a17; i++) {
    let fibb17 = first + sec;
    console.log(fibb17);
    first = sec;
    sec = fibb17;
}


/* ============================================================
   18. POWER (base^power) - iterative
   Problem: 3^4 = 81
   Logic: multiply product by base, "power" number of times
   TC: O(power) | SC: O(1)
============================================================ */
let power18 = 4;
let base18 = 3;
let product18 = 1;
for (let i = 1; i <= power18; i++) {
    product18 *= base18;
}
console.log(product18);


/* ============================================================
   19. STRONG NUMBER
   Problem: 145 = 1! + 4! + 5! = 1+24+120 = 145 -> Strong Number!
   Logic: for each digit, compute its factorial (inner loop),
          sum all digit factorials, compare to original number
   TC: O(d * maxDigit) | SC: O(1)
============================================================ */
let a19 = 1451;
let o19 = a19;
let sum19 = 0;
while (a19 > 0) {
    let digit = a19 % 10;
    let fact19 = 1;
    for (let i = 1; i <= digit; i++) {
        fact19 *= i;
    }
    sum19 += fact19;
    a19 = Math.floor(a19 / 10);
}
if (sum19 === o19) {
    console.log("Strong Number");
} else {
    console.log("Not Strong Number");
}


/* ============================================================
   20. AUTOMORPHIC NUMBER
   Problem: 25^2 = 625, last 2 digits = 25 -> matches original -> Automorphic!
   Logic: square the number, then check if the LAST d digits
          (d = number of digits in original) match the original number.
          "power" builds 10, 100, 1000... to extract that many digits via %
   TC: O(log n) | SC: O(1)
============================================================ */
let a20 = 24;
let o20 = a20;
let last20 = 0;
let sq20 = a20 * a20;
let power20 = 1;
while (a20 > 0) {
    power20 *= 10;
    last20 = sq20 % power20;
    a20 = Math.floor(a20 / 10);
}
if (last20 === o20) {
    console.log("Automorphic Number");
} else {
    console.log("Not Automorphic Number");
}


/* ============================================================
   Q166. NEON NUMBER
   Problem: sum of digits of (num^2) equals num itself
            e.g. 9^2=81, 8+1=9 -> Neon Number!
   Logic: square the number, sum its digits, compare to original
   TC: O(log n) | SC: O(1)
============================================================ */
let num166 = 9;
let sq166 = num166 ** 2;
let sum166 = 0;
while (sq166 > 0) {
    let digit = sq166 % 10;
    sum166 += digit;
    sq166 = Math.floor(sq166 / 10);
}
if (sum166 === num166) {
    console.log("Neon Number");
} else {
    console.log("Not Neon Number");
}


/* ============================================================
   Q167. HAPPY NUMBER
   Problem: repeatedly replace num with sum of squares of its digits;
            if it eventually reaches 1 -> Happy Number.
            If it reaches 4, it's known to loop forever -> Not Happy
            (4 is part of the well-known 4->16->37->58->89->145->42->20->4 cycle)
   Logic: outer loop keeps transforming num until sum is 1 or 4
   TC: O(unknown iterations, but bounded in practice) | SC: O(1)
============================================================ */
let num167 = 119;
while (num167 > 0) {
    let sum167 = 0;
    let temp167 = num167;
    while (temp167 > 0) {
        let d = temp167 % 10;
        sum167 += d * d;
        temp167 = Math.floor(temp167 / 10);
    }
    if (sum167 === 1) {
        console.log("happy number");
        break;
    } else if (sum167 === 4) {
        console.log("not happy number");
        break;
    } else {
        num167 = sum167;
    }
}


/* ============================================================
   Q168. HARSHAD NUMBER (a.k.a. Niven Number)
   Problem: a number divisible by the sum of its digits
            e.g. 18 -> digit sum = 1+8 = 9, 18 % 9 === 0 -> Harshad!
   BUG: this code checks `n % sum === 0`, but "n" has already been
        reduced to 0 by the while loop above (n = Math.floor(n/10)
        runs until n becomes 0). So it's always checking 0 % sum === 0,
        which is ALWAYS true - the check is broken!
        FIX: save the original number first (like other problems do
        with "o" / "orig"), then check orig % sum === 0.
   TC: O(log n) | SC: O(1)
============================================================ */
let n = 18;
let orig = n;   // FIX: keep original value before mutating n168
let sum = 0;
while (n > 0) {
    let d = n % 10;
    sum += d;
    n= Math.floor(n / 10);
}
if (orig % sum === 0) {
    console.log("Harshad Number");
} else {
    console.log("not Harshad Number");
}