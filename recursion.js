/* ============================================================
   1. SUM OF FIRST N NUMBERS
   Problem: sum(5) => 5+4+3+2+1+0 = 15
   Base case: sum(0) = 0 (nothing left to add)
   Recursive case: sum(a) = a + sum(a-1)
   TC: O(n) | SC: O(n) (call stack)
============================================================ */
function sum(a) {
    if (a === 0) {
        return 0;
    }
    return a + sum(a - 1);
}
console.log(sum(5));


/* ============================================================
   2. FACTORIAL
   Problem: fact(5) = 5*4*3*2*1 = 120
   Base case: fact(1) = 1 (stop multiplying)
   Recursive case: fact(a) = a * fact(a-1)
   TC: O(n) | SC: O(n)
============================================================ */
function fact(a) {
    if (a === 1) {
        return 1;
    }
    return a * fact(a - 1);
}
console.log(fact(5));


/* ============================================================
   3. POWER (b^p)
   Problem: pow(2,2) = 2*2 = 4
   Base cases:
     - b===0 -> 0^p = 0
     - p===0 -> b^0 = 1
   Recursive case: pow(b,p) = b * pow(b,p-1)  (multiply b, p times)
   TC: O(p) | SC: O(p)
============================================================ */
function pow(b, p) {
    if (b === 0) {
        return 0;
    } else if (p === 0) {
        return 1;
    }
    return b * pow(b, p - 1);
}
console.log(pow(2, 2));


/* ============================================================
   4. FIBONACCI
   Problem: fibb(6) -> 0,1,1,2,3,5,8 (6th index = 8)
   Base cases: fibb(0)=0, fibb(1)=1
   Recursive case: fibb(n) = fibb(n-1) + fibb(n-2)
   NOTE: original code used undeclared "se" (missing let) - fixed below
   TC: O(2^n) - exponential, no memoization | SC: O(n)
============================================================ */
function fibb(el) {
    if (el === 0) return 0;
    if (el === 1) return 1;
    let se = fibb(el - 1) + fibb(el - 2);
    return se;
}
console.log(fibb(6));


/* ============================================================
   5. PRINT ODD NUMBERS FROM N DOWN TO 1
   Problem: odd(100) -> prints all odd numbers from 99 down to 1
   Base case: n===0 -> stop
   Recursive case: check odd, print, then recurse on n-1
   This is a "print during recursion" pattern -> gives DESCENDING order
   TC: O(n) | SC: O(n)
============================================================ */
function odd(n) {
    if (n === 0) { return 0; }
    if (n % 2 !== 0) console.log(n);
    return odd(n - 1);
}
odd(100);


/* ============================================================
   6. PRINT STRING CHARACTERS FROM INDEX i DOWN TO 0 (REVERSE)
   Problem: odd("sai",2) -> prints i, a, s (reverse order)
   Base case: i<0 -> stop
   Recursive case: print n[i] BEFORE recursing -> prints reverse of string
   TC: O(n) | SC: O(n)
============================================================ */
function odd2(n, i) {
    if (i < 0) {
        return;
    }
    console.log(n[i]);
    return odd2(n, i - 1);
}
odd2("sai", 2);


/* ============================================================
   7. NORMAL ORDER PRINT (using recursion, NOT a loop)
   Problem: normal(10) -> prints 1,2,3...10 (ascending)
   KEY IDEA: recursive call is BEFORE console.log
   -> function keeps calling itself until base case,
      then prints while "unwinding" back up the call stack
   Base case: n===0 -> stop
   TC: O(n) | SC: O(n)
============================================================ */
function normal(n) {
    if (n === 0) { return 0; }
    normal(n - 1);
    console.log(n);
}
normal(10);


/* ============================================================
   8. REVERSE ORDER PRINT (using recursion, NOT a loop)
   Problem: reverse(10) -> prints 10,9,8...1 (descending)
   KEY IDEA: recursive call is AFTER console.log
   -> prints immediately on the way DOWN (before recursing)
   Base case: n===0 -> stop
   TC: O(n) | SC: O(n)
============================================================ */
function reverse(n) {
    if (n === 0) { return 0; }
    console.log(n);
    reverse(n - 1);
}
reverse(10);


/* ============================================================
   9. PRINT EVEN NUMBERS FROM 1 TO N (ASCENDING)
   Problem: even(10) -> prints 2,4,6,8,10
   KEY IDEA: recurse FIRST (go all the way down to 0),
   then check/print while unwinding -> gives ASCENDING order
   Base case: n===0 -> stop
   TC: O(n) | SC: O(n)
============================================================ */
function even(n) {
    if (n === 0) { return 0; }
    even(n - 1);
    if (n % 2 === 0) console.log(n);
}
even(10);


/* ============================================================
   10. REVERSE A STRING (print char by char, descending index)
   Problem: rev_str("SAINATH",6) -> prints H,T,A,N,I,A,S
   Base case: i<0 -> stop
   Recursive case: recurse FIRST (go to i-1), print AFTER
   -> so smallest index prints first... wait, actually since call
      is before print, the last call (i=0) finishes first,
      so it prints n[0] first then unwinds up to n[6] -> S,A,I,N,A,T,H order
   TC: O(n) | SC: O(n)
============================================================ */
function rev_str_v1(n, i) {
    if (i < 0) return;
    rev_str_v1(n, i - 1);
    console.log(n[i]);
}
rev_str_v1("SAINATH", 6);


/* ============================================================
   11. SUM OF ARRAY ELEMENTS (using external accumulator variable)
   Problem: sum all elements of an array recursively
   Base case: i >= arr.length -> stop (all elements processed)
   Recursive case: add arr[i] to running "sum", move to i+1
   NOTE: uses an OUTSIDE variable "sum" as accumulator
         -> if you call sum_arr twice, it keeps ADDING (not resetting)
            that's why calling on both arr and b gives combined total
   TC: O(n) | SC: O(n)
============================================================ */
let arr = [10, 20, 30, 40, 50];
let sumTotal = 0;
function sum_arr(arr, i) {
    if (i >= arr.length) return;
    sumTotal += arr[i];
    return sum_arr(arr, i + 1);
}
let b = [40, 34, 23, 12, 45, 65, 46, 56];
sum_arr(arr, 0);
console.log(sumTotal);       // sum of arr only
sum_arr(b, 0);
console.log(sumTotal);       // sum of arr + b (accumulated!)


/* ============================================================
   12. PRINT STRING IN REVERSE (print BEFORE recursing)
   Problem: rev_str("react",4) -> prints t,c,a,e,r
   Base case: i<0 -> stop
   Recursive case: print n[i] first (on the way DOWN), then recurse
   -> since we start at the LAST index and print immediately,
      characters come out in reverse order
   TC: O(n) | SC: O(n)
============================================================ */
function rev_str_v2(n, i) {
    if (i < 0) return;
    console.log(n[i]);
    rev_str_v2(n, i - 1);
}
rev_str_v2("react", 4);


/* ============================================================
   13. COUNT NUMBER OF RECURSIVE CALLS (using external counter)
   Problem: count how many times rev_str runs for "SAINATH" (indices 6..0)
   Base case: i<0 -> stop (counter not incremented here)
   Recursive case: increment count BEFORE recursing, print AFTER (unwinding)
   Result: count = 7 (once per character), prints happen in ascending order
   TC: O(n) | SC: O(n)
============================================================ */
let count = 0;
function rev_str_v3(n, i) {
    if (i < 0) return;
    count++;
    rev_str_v3(n, i - 1);
    console.log(n[i]);
}
rev_str_v3("SAINATH", 6);
console.log(count);


/* ============================================================
   14. REVERSE A STRING (build & return new string, using external "rev")
   Problem: reverse "react" -> "tcaer"
   Base case: i<0 -> return the built-up "rev" string
   Recursive case: append current char n[i] to "rev", recurse on i-1
   NOTE: "rev" is declared OUTSIDE -> careful, it persists across calls!
   TC: O(n) | SC: O(n)
============================================================ */
let rev = "";
function rev_str_v4(n, i) {
    if (i < 0) {
        return rev;
    }
    rev += n[i];
    return rev_str_v4(n, i - 1);
}
console.log(rev_str_v4("react", 4));


/* ============================================================
   15. PALINDROME CHECK (using reversed string built via recursion)
   Problem: check if "madam" is a palindrome
   Base case: i<0 -> compare built "rev" string with original n
              if equal -> palindrome, else not
   Recursive case: append n[i] to rev, recurse on i-1
   NOTE: reuses same pattern as reverse string, just adds comparison
         at the base case. "rev" variable is external/global here too.
   TC: O(n) | SC: O(n)
============================================================ */
let revP = "";
function rev_str_v5(n, i) {
    if (i < 0) {
        if (revP === n) {
            return "palindrome";
        } else {
            return "not palindrome";
        }
    }
    revP += n[i];
    return rev_str_v5(n, i - 1);
}
console.log(rev_str_v5("madam", 4));


/* ============================================================
   16. FIND MAXIMUM IN ARRAY (using external variable)
   Problem: find max of [2,3,4,5,6,8]
   Base case: i >= arr.length -> return current max
   Recursive case: update max if arr[i] is bigger, move to i+1
   NOTE: variable name "max" shadows function name "max" -> risky style,
         better to rename variable to avoid confusion (e.g. maxVal)
   TC: O(n) | SC: O(n)
============================================================ */
let maxVal = 0;
function findMax(arr, i) {
    if (i >= arr.length) {
        return maxVal;
    }
    if (arr[i] > maxVal) {
        maxVal = arr[i];
    }
    return findMax(arr, i + 1);
}
console.log(findMax([2, 3, 4, 5, 6, 8], 0));


/* ============================================================
   17. FIND MINIMUM IN ARRAY (using external variable)
   Problem: find min of [2,3,4,5,6,8]
   Base case: i >= arr.length -> return current min
   Recursive case: update min if arr[i] is smaller, move to i+1
   Start min at Infinity so first comparison always updates it
   TC: O(n) | SC: O(n)
============================================================ */
let min = Infinity;
function mins(arr, i) {
    if (i >= arr.length) {
        return min;
    }
    if (arr[i] < min) {
        min = arr[i];
    }
    return mins(arr, i + 1);
}
console.log(mins([2, 3, 4, 5, 6, 8], 0));


/* ============================================================
   18. COMBINATION SUM (find subsets that sum EXACTLY to target t)
   Problem: comS([2,3,5], 0, [], 8) -> prints all combos summing to 8
            (elements CAN repeat, since we don't move index on "pick")
   Base cases:
     - i === n.length OR t < 0 -> ran out of elements or overshot target
       -> if t===0 exactly, we found a valid combo -> print it
   Recursive case (2 choices at each step):
     1. PICK n[i]: push it, reduce target by n[i], stay at same index i
        (allows reusing same number multiple times)
     2. SKIP n[i]: move to i+1 without picking
   This is the classic "include/exclude" backtracking pattern
   TC: O(2^n) worst case | SC: O(target) recursion depth
============================================================ */
function comS(n, i, curr = [], t) {
    if (i === n.length || t < 0) {
        if (t === 0) {
            console.log(curr);
            return;
        }
        return;
    }
    curr.push(n[i]);
    comS(n, i, curr, t - n[i]);   // pick current element again (reuse allowed)
    curr.pop();                    // backtrack
    comS(n, i + 1, curr, t);      // skip current element
}
comS([2, 3, 5], 0, [], 8);


/* ============================================================
   19. SUBSETS OF SIZE K
   Problem: subset([1,2,3,4], 0, [], 2) -> print all subsets of length 2
   Base case: i === n.length -> reached end of array
              if curr.length === k -> valid subset, print it
   Recursive case (2 choices - classic include/exclude):
     1. INCLUDE n[i]: push it, move to i+1
     2. EXCLUDE n[i]: don't push, move to i+1
   Backtrack (pop) after include branch to restore curr for exclude branch
   TC: O(2^n) | SC: O(n)
============================================================ */
function subset(n, i, curr = [], k) {
    if (i === n.length) {
        if (k === curr.length) {
            console.log(curr);
            return;
        }
        return;
    }
    curr.push(n[i]);
    subset(n, i + 1, curr, k);   // include n[i]
    curr.pop();                   // backtrack
    subset(n, i + 1, curr, k);   // exclude n[i]
}
subset([1, 2, 3, 4], 0, [], 2);


/* ============================================================
   20. PERMUTATIONS (using swap technique)
   Problem: permutation([1,3,4], 0, []) -> print all 3! = 6 orderings
   Base case: i === n.length -> full permutation built, print "ans"
   Recursive case: for each position j from i to end:
     1. swap n[i] and n[j] (place n[j] at position i)
     2. push n[i] (the newly placed value) into ans
     3. recurse for next position i+1
     4. pop from ans (backtrack)
     5. swap back n[i] and n[j] (undo swap, restore array for next j)
   This "swap" method avoids needing a separate "used" array
   TC: O(n!) | SC: O(n)
============================================================ */
function permutation(n, i, ans) {
    if (i === n.length) {
        console.log(ans);
        return;
    }
    for (let j = i; j < n.length; j++) {
        let temp = n[i];
        n[i] = n[j];
        n[j] = temp;

        ans.push(n[i]);
        permutation(n, i + 1, ans);
        ans.pop();

        // undo swap so array is back to original order for next iteration
        temp = n[i];
        n[i] = n[j];
        n[j] = temp;
    }
}
permutation([1, 3, 4], 0, []);


/* ============================================================
   21. COUNT SUBSEQUENCES WITH SUM EQUAL TO TARGET
   Problem: countSub([1,2,3,4], 0, 0, 3) -> count subsequences summing to 3
            e.g. [1,2] and [3] both sum to 3 -> answer = 2
   Base case: i === n.length -> reached end, check if running sum s === target t
              return 1 (valid) or 0 (invalid)
   Recursive case (include/exclude), sum the results of both branches:
     - ch  = choose n[i]    -> add n[i] to running sum s
     - dch = don't choose n[i] -> keep s unchanged
     total ways = ch + dch
   TC: O(2^n) | SC: O(n)
============================================================ */
function countSub(n, i, s, t) {
    if (i === n.length) {
        if (s === t) {
            return 1;
        }
        return 0;
    }
    let ch = countSub(n, i + 1, s + n[i], t);   // include n[i]
    let dch = countSub(n, i + 1, s, t);          // exclude n[i]
    return ch + dch;
}
console.log(countSub([1, 2, 3, 4], 0, 0, 3));


/* ============================================================
   22. COUNT TOTAL SUBSETS (just 2^n, no condition)
   Problem: countSubsets([1,2,3], 0) -> total subsets = 2^3 = 8
   Base case: index === arr.length -> found one complete subset -> return 1
   Recursive case: choose + don't choose, sum both branches
   NOTE: this ignores arr values entirely -> pure count of all subsets,
         which is always 2^n regardless of array contents
   TC: O(2^n) | SC: O(n)
============================================================ */
function countSubsets(arr, index) {
    if (index === arr.length) {
        return 1;
    }
    let choose = countSubsets(arr, index + 1);
    let dontChoose = countSubsets(arr, index + 1);
    return choose + dontChoose;
}
console.log(countSubsets([1, 2, 3], 0));


/* ============================================================
   23. RAT IN A MAZE (find all paths from top-left to bottom-right)
   Problem: rate(maze, 0, 0) -> print all path strings (D/U/R/L) that
            reach the bottom-right cell, moving only through 1s
   Parameters: r,c = current row/col | p = path string so far
               a = array collecting all valid complete paths
               v = visited matrix (prevents revisiting a cell in same path)
   Base case (invalid / dead end):
     - out of bounds, OR cell is 0 (wall), OR already visited in this path
       -> return (stop this direction)
   Base case (destination reached):
     - r,c is bottom-right cell -> push path string p into results array a
   Recursive case:
     - mark current cell visited
     - try all 4 directions: Down, Up, Right, Left (order matters for path order)
     - after trying all directions, UNMARK visited (backtrack)
       so other paths can reuse this cell
   TC: exponential (4^(r*c) worst case) | SC: O(r*c) for visited + recursion depth
============================================================ */
function rate(maze, r, c, p = "", a = [], v) {
    if (
        r < 0 || c < 0 ||
        r >= maze.length || c >= maze[0].length ||
        maze[r][c] === 0 ||
        v[r][c] === true
    ) {
        return;
    }
    if (r === maze.length - 1 && c === maze[0].length - 1) {
        a.push(p);
        return;
    }

    v[r][c] = true;   // mark visited before exploring

    rate(maze, r + 1, c, p + "D", a, v);
    rate(maze, r - 1, c, p + "U", a, v);
    rate(maze, r, c + 1, p + "R", a, v);
    rate(maze, r, c - 1, p + "L", a, v);

    v[r][c] = false;  // backtrack: unmark so other paths can use this cell
}

let maze = [
    [1, 0, 0, 0],
    [1, 1, 0, 1],
    [0, 1, 0, 0],
    [0, 1, 1, 1]
];

let visited = Array.from(
    { length: maze.length },
    () => Array(maze[0].length).fill(false)
);

let paths = [];
rate(maze, 0, 0, "", paths, visited);
console.log(paths);