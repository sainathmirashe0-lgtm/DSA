class SlidingWindow {

    /* ============================================================
       MAX SUM OF SUBARRAY OF SIZE K
       Problem: arr=[2,1,5,1,3,2], k=3 -> max window sum
       Logic: build first window sum "w" (first k elements),
              then SLIDE: remove element leaving the window (arr[i-k]),
              add element entering the window (arr[i]) -> O(1) per step
              instead of recomputing the sum from scratch each time
       TC: O(n) | SC: O(1)
    ============================================================ */
    maxSum() {
        let arr = [2, 1, 5, 1, 3, 2];
        let k = 3;
        let w = 0;
        for (let i = 0; i < k; i++) {
            w += arr[i];
        }
        let sum = w;

        for (let i = k; i < arr.length; i++) {
            w = w - arr[i - k] + arr[i];   // slide window: drop old, add new
            if (w > sum) {
                sum = w;
            }
        }
        return sum;
    }

    /* ============================================================
       AVERAGE OF EVERY WINDOW OF SIZE K
       Problem: arr=[1,2,3,4,5], k=2 -> average of each window of size 2
       Logic: same slide technique as maxSum, but divide by k each time
              and collect every window's average into an array
       TC: O(n) | SC: O(n) for output array
    ============================================================ */
    allavg() {
        let arr = [1, 2, 3, 4, 5];
        let k = 2;
        let w = 0;
        let avgs = [];
        for (let i = 0; i < k; i++) {
            w += arr[i];
        }
        avgs.push(w / k);
        for (let i = k; i < arr.length; i++) {
            w = w - arr[i - k] + arr[i];
            let avg = w / k;
            avgs.push(avg);
        }
        return avgs;
    }

    /* ============================================================
       MAX IN EVERY WINDOW OF SIZE K (brute force)
       Problem: arr=[1,3,2,5,4], k=2 -> max of each window
       NOTE: this is the BRUTE FORCE version - for each window start i,
             it scans all k elements inside to find max (nested loop).
             A more optimal approach uses a Deque to get O(n) total
             instead of O(n*k).
       TC: O(n*k) | SC: O(n) for output
    ============================================================ */
    maxinwindow() {
        let arr = [1, 3, 2, 5, 4];
        let k = 2;
        let allmax = [];
        for (let i = 0; i <= arr.length - k; i++) {
            let max = arr[i];
            for (let j = i; j < i + k; j++) {
                if (arr[j] > max) {
                    max = arr[j];
                }
            }
            allmax.push(max);
        }
        return allmax;
    }

    /* ============================================================
       MIN SUM OF SUBARRAY OF SIZE K
       Problem: arr=[2,1,5,1,3,2], k=3 -> min window sum
       Same slide technique as maxSum, just tracking min instead of max
       TC: O(n) | SC: O(1)
    ============================================================ */
    minsum() {
        let arr = [2, 1, 5, 1, 3, 2];
        let k = 3;
        let min = Infinity;
        let w = 0;
        for (let i = 0; i < k; i++) {
            w += arr[i];
        }
        min = w;
        for (let i = k; i < arr.length; i++) {
            w = w - arr[i - k] + arr[i];
            if (w < min) {
                min = w;
            }
        }
        return (min);
    }

    /* ============================================================
       COUNT NEGATIVE NUMBERS IN EACH WINDOW (brute force)
       Problem: arr=[2,-1,5,-3,4,-2], k=3 -> count negatives per window
       Brute force: for each window, loop through its k elements,
                    count how many are negative
       TC: O(n*k) | SC: O(n) for output
    ============================================================ */
    countnegeachwindow() {
        let arr = [2, -1, 5, -3, 4, -2];
        let k = 3;
        let negs = [];
        for (let i = 0; i <= arr.length - k; i++) {
            let count = 0;
            for (let j = i; j < i + k; j++) {
                if (arr[j] < 0) {
                    count++;
                }
            }
            negs.push(count);
        }
        return (negs);
    }

    /* ============================================================
       SUM/PRINT MAXIMUM AVERAGE AMONG ALL WINDOWS OF SIZE K
       Problem: arr=[1,12,-5,-6,50,3], k=4 -> track max window average
       Logic: compute first window's average as baseline "sumavg",
              slide window, and whenever a NEW average is higher,
              update sumavg and log it (prints each new record high)
       TC: O(n) | SC: O(1)
    ============================================================ */
    SumofMaxAvg() {
        let arr = [1, 12, -5, -6, 50, 3];
        let k = 4;
        let sumavg = 0;
        let avg = 0;
        let w = 0;

        // First window
        for (let i = 0; i < k; i++) {
            w += arr[i];
        }
        sumavg = w / k;

        // Sliding window
        for (let i = k; i < arr.length; i++) {
            w = w - arr[i - k] + arr[i];
            avg = w / k;
            if (avg > sumavg) {
                sumavg = avg;
                console.log(sumavg);
            }
        }
    }

    /* ============================================================
       Q111. MINIMUM AVERAGE SUBARRAY OF SIZE K
       Problem: find the minimum average among all windows of size k
       BUG: "avg" (the FIRST window's average) is used as the comparison
            baseline the whole time, but it's never updated after the
            first window. Also the function only `return`s inside the
            if-block, and if NO later window beats the first one,
            it returns undefined (falls through the loop).
       FIX: initialize minavg = first window's average, then compare
            EVERY window average against the running minavg, update it,
            and return minavg AFTER the loop finishes (not inside it).
       TC: O(n) | SC: O(1)
    ============================================================ */
    miniAvg() {
        let arr = [1, 12, -5, -6, 50, 3];
        let k = 4;
        let w = 0;

        for (let i = 0; i < k; i++) {
            w += arr[i];
        }
        let avg = w / k;   // first window average (should be the running min)

        for (let i = k; i < arr.length; i++) {
            w = w - arr[i - k] + arr[i];
            let minavge = w / k;
            if (avg < minavge) {
                minavge = avg;      // BUG: this overwrites the WRONG variable
                return (minavge);   // BUG: returns too early, may miss smaller windows
            }
        }
        // BUG: if no window ever satisfies "avg < minavge", nothing is returned
    }

    /* ============================================================
       Q112. COUNT POSITIVE NUMBERS IN EVERY WINDOW (brute force)
       Problem: arr=[-1,2,3,-4,5], k=3 -> positives per window
       Same brute-force pattern as countnegeachwindow, checking >0 instead
       TC: O(n*k) | SC: O(n)
    ============================================================ */
    CountPositive() {
        let arr = [-1, 2, 3, -4, 5];
        let k = 3;
        let countarr = [];
        for (let i = 0; i <= arr.length - k; i++) {
            let count = 0;
            for (let j = i; j < i + k; j++) {
                if (arr[j] > 0) {
                    count++;
                }
            }
            countarr.push(count);
        }
        return countarr;
    }

    /* ============================================================
       Q113. COUNT EVEN NUMBERS IN EVERY WINDOW (brute force)
       Problem: arr=[1,2,4,5,6], k=3 -> evens per window
       TC: O(n*k) | SC: O(n)
    ============================================================ */
    CountEven() {
        let arr = [1, 2, 4, 5, 6];
        let k = 3;
        let countEvenArr = [];
        for (let i = 0; i <= arr.length - k; i++) {
            let count = 0;
            for (let j = i; j < i + k; j++) {
                if (arr[j] % 2 === 0) {
                    count++;
                }
            }
            countEvenArr.push(count);
        }
        return countEvenArr;
    }

    /* ============================================================
       Q114. COUNT ODD NUMBERS IN EVERY WINDOW (brute force)
       Problem: arr=[1,2,4,5,6], k=3 -> odds per window
       Same pattern as CountEven, just flips the condition to %2===1
       TC: O(n*k) | SC: O(n)
    ============================================================ */
    CountOdd() {
        let arr = [1, 2, 4, 5, 6];
        let k = 3;
        let countEvenArr = [];
        for (let i = 0; i <= arr.length - k; i++) {
            let count = 0;
            for (let j = i; j < i + k; j++) {
                if (arr[j] % 2 === 1) {
                    count++;
                }
            }
            countEvenArr.push(count);
        }
        return countEvenArr;
    }

    /* ============================================================
       Q115. SUM OF EVERY WINDOW OF SIZE K
       Problem: arr=[1,2,3,4,5], k=2 -> sum of each window
       Classic optimal sliding window: O(1) per slide instead of
       recomputing the sum from scratch for every window
       TC: O(n) | SC: O(n) for output
    ============================================================ */
    SumofEveryWindow() {
        let arr = [1, 2, 3, 4, 5];
        let k = 2;
        let ArraySum = [];

        let w = 0;
        for (let i = 0; i < k; i++) {
            w += arr[i];
        }
        ArraySum.push(w);
        for (let i = k; i < arr.length; i++) {
            w = w - arr[i - k] + arr[i];
            ArraySum.push(w);
        }
        return (ArraySum);
    }
}

let obj = new SlidingWindow();
console.log(obj.SumofEveryWindow());