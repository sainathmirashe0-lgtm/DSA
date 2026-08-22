class Twopointer {

    /* ============================================================
       REVERSE AN ARRAY (in place, two pointer swap)
       Problem: [1,2,3,4,5] -> [5,4,3,2,1]
       Logic: left/right pointers start at opposite ends,
              swap elements, move pointers toward the center,
              stop when they meet/cross
       TC: O(n) | SC: O(1) - no extra array needed
    ============================================================ */
    sorting() {
        let arr = [1, 2, 3, 4, 5];
        let right = 0;
        let left = arr.length - 1;
        while (right < left) {
            let temp = arr[right];
            arr[right] = arr[left];
            arr[left] = temp;
            right++;
            left--;
        }
        return arr;
    }

    /* ============================================================
       REVERSE A STRING (two pointer, via array conversion)
       Problem: "SAINATH" -> "HTANIAS"
       Logic: strings are immutable in JS, so split into an array,
              apply same swap technique as sorting(), then join back
       TC: O(n) | SC: O(n) for the array copy
    ============================================================ */
    sortingStri() {
        let str = "SAINATH".split("");
        let right = 0;
        let left = str.length - 1;
        while (right < left) {
            let temp = str[right];
            str[right] = str[left];
            str[left] = temp;
            right++;
            left--;
        }
        return str.join("");
    }

    /* ============================================================
       PALINDROME CHECK (two pointer, via reversal + compare)
       Problem: "madam" reversed is still "madam" -> Palindrome
       Logic: reverse the string using two pointers (same as above),
              then compare the reversed version to the original
       NOTE: a MORE efficient two-pointer version would compare
             str[right] === str[left] directly while shrinking inward,
             without needing to build a full reversed copy first
       TC: O(n) | SC: O(n)
    ============================================================ */
    Palindrome() {
        let str = "madam".split("");
        let str2 = "madam";
        let right = 0;
        let left = str.length - 1;
        while (right < left) {
            let temp = str[right];
            str[right] = str[left];
            str[left] = temp;
            right++;
            left--;
        }
        let reverse = str.join("");
        if (reverse === str2) {
            return "Palindrome";
        } else {
            return "Not Palindrome";
        }
    }

    /* ============================================================
       MOVE ALL ZEROS TO END (using extra arrays, NOT two pointer)
       Problem: [0,1,0,3,12] -> [1,3,12,0,0]
       Logic: split into two separate arrays (non-zeros, zeros),
              then concatenate them: non-zeros first, zeros after
       NOTE: this works but uses O(n) extra space - see
             zerotoendtwop() below for the true two-pointer,
             in-place O(1) space version
       TC: O(n) | SC: O(n)
    ============================================================ */
    zerotoend() {
        let arr = [0, 1, 0, 3, 12];
        let non = [];
        let zero = [];
        let result = [];
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === 0) {
                zero.push(arr[i]);
            } else {
                non.push(arr[i]);
            }
        }
        result = [...non, ...zero];
        return result;
    }

    /* ============================================================
       REMOVE DUPLICATES (brute force, nested loop - NOT two pointer)
       Problem: [1,1,2,2,3,4,4] -> [1,2,3,4]
       Logic: for each element, scan ALL previous elements (j<i)
              to check if it already appeared; if not, keep it
       NOTE: this works on UNSORTED arrays too, but is O(n^2).
             remove_duplicate_twop() below is the faster sorted-array
             version (only works correctly if array is sorted)
       TC: O(n^2) | SC: O(n) for output
    ============================================================ */
    remove_duplicate() {
        let arr = [1, 1, 2, 2, 3, 4, 4];
        let unique = [];
        for (let i = 0; i < arr.length; i++) {
            let dup = false;
            for (let j = 0; j < i; j++) {
                if (arr[i] === arr[j]) {
                    dup = true;
                }
            }
            if (!dup) {
                unique.push(arr[i]);
            }
        }
        return unique;
    }

    /* ============================================================
       MOVE ALL ZEROS TO END (TRUE two pointer, in-place, O(1) space)
       Problem: [3,4,0,4,0,5,7] -> [3,4,4,5,7,0,0]
       Logic: "start" tracks the next position for a non-zero value.
              Walk through with i; whenever arr[i] is non-zero,
              swap it into position "start" and advance start.
              This naturally pushes all zeros toward the end.
       TC: O(n) | SC: O(1) - this is the OPTIMAL version
    ============================================================ */
    zerotoendtwop() {
        let arr = [3, 4, 0, 4, 0, 5, 7];
        let start = 0;
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] !== 0) {
                let temp = arr[i];
                arr[i] = arr[start];
                arr[start] = temp;
                start++;
            }
        }
        return arr;
    }

    /* ============================================================
       REMOVE DUPLICATES FROM SORTED ARRAY (two pointer, adjacent compare)
       Problem: [1,1,2,2,3,4,4] -> [1,2,3,4]
       Logic: since array is SORTED, duplicates are always ADJACENT.
              Just compare each element to the NEXT one (i vs i+1);
              only keep arr[i] if it's different from arr[i+1]
       IMPORTANT: only works correctly on SORTED arrays (unlike
                  remove_duplicate() above which works on any array)
       TC: O(n) | SC: O(n) for output - much faster than the O(n^2) version
    ============================================================ */
    remove_duplicate_twop() {
        let arr = [1, 1, 2, 2, 3, 4, 4];
        let arr2 = [];
        for (let i = 0; i < arr.length; i++) {
            let next = i + 1;
            let dul = false;
            if (arr[i] === arr[next]) {
                dul = true;
            }
            if (!dul) {
                arr2.push(arr[i]);
            }
        }
        return arr2;
    }

    /* ============================================================
       PAIR SUM = TARGET (BROKEN brute force attempt)
       Problem: find two numbers in array that add up to target
       BUG: this only checks ADJACENT pairs (arr[i] + arr[i+1]),
            not ALL possible pairs. A true brute force needs a
            nested loop checking every (i, j) combination, e.g.:
              for(i) for(j=i+1) if(arr[i]+arr[j]===target)...
            As written, it will miss valid pairs that aren't next
            to each other (e.g. arr[0]+arr[3]).
       This is marked "its wrong answer" in the original - correctly so.
       See pair_sumtwop() below for the CORRECT, efficient two-pointer fix.
    ============================================================ */
    pair_sum() {
        let arr = [1, 2, 3, 4, 6, 8];
        let target = 10;
        for (let i = 0; i < arr.length; i++) {
            let next = i + 1;
            let sum = arr[next] + arr[i];
            if (sum === target) {
                return (`${arr[next]}+${arr[i]}=${sum}`);
            }
        }
    }

    /* ============================================================
       PAIR SUM = TARGET (CORRECT two pointer version - requires SORTED array)
       Problem: find two numbers that add up to target
       Logic: start pointers at both ends (start, end).
              - if sum === target -> found it!
              - if sum < target -> need a BIGGER sum -> move start right
                (since array is sorted, moving start right increases arr[start])
              - if sum > target -> need a SMALLER sum -> move end left
              This eliminates half the impossible pairs each step
       TC: O(n) | SC: O(1) - much better than brute force O(n^2)
    ============================================================ */
    pair_sumtwop() {
        let arr = [1, 2, 3, 4, 6, 8];
        let target = 100;
        let start = 0;
        let end = arr.length - 1;
        let found = false;
        while (start < end) {
            let sum = arr[start] + arr[end];
            if (sum === target) {
                found = true;
                return (`${arr[start]}+${arr[end]}`);
            } else if (sum < target) {
                start++;
            } else {
                end--;
            }
        }
        if (!found) {
            return ("pair is not found");
        }
    }
}

let obj = new Twopointer();
console.log(obj.pair_sum());