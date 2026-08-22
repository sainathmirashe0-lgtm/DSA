class PatternProblem {

    /* ============================================================
       Q116 - LEFT-ALIGNED STAR TRIANGLE (with leading space per star)
       i=0 -> 0 stars, i=1 -> 1 star ... i=5 -> 5 stars
       Outer loop = rows, inner loop = stars in that row (0 to i-1)
       Each star is prefixed with a space (" *")
    ============================================================ */
    firstQinp() {
        let result = "";
        let star = "*";
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < i; j++) {
                result += (` ${star}`);
            }
            result += "\n";
        }
        return (` ${result}`);
    }

    /* ============================================================
       Q117 - INVERTED STAR TRIANGLE
       i counts DOWN from 6 to 1 -> row 1 has 6 stars, last row has 1 star
    ============================================================ */
    secondQinp() {
        let result = "";
        for (let i = 6; i > 0; i--) {
            for (let j = 1; j <= i; j++) {
                result += "*";
            }
            result += "\n";
        }
        return result;
    }

    /* ============================================================
       Q118 - NUMBER TRIANGLE (1, 12, 123, ...)
       Row i prints numbers 1 to i concatenated
    ============================================================ */
    thirdQinp() {
        let result = "";
        for (let i = 0; i <= 5; i++) {
            for (let j = 1; j <= i; j++) {
                result += j;
            }
            result += "\n";
        }
        return result;
    }

    /* ============================================================
       Q119 - INVERTED NUMBER TRIANGLE
       Row i counts DOWN from 6 to 1, each row prints 1..i
    ============================================================ */
    fourthQinp() {
        let result = "";
        for (let i = 6; i >= 1; i--) {
            for (let j = 1; j <= i; j++) {
                result += j;
            }
            result += "\n";
        }
        return result;
    }

    /* ============================================================
       Q120 - ALPHABET TRIANGLE (A, AB, ABC, ...)
       Start ch at 'A' each row, increment charCode to get next letter
       String.fromCharCode(ch.charCodeAt(0) + 1) = "next letter" trick
    ============================================================ */
    fifthQinp() {
        let result = "";
        for (let i = 0; i < 6; i++) {
            let ch = 'A';
            for (let j = 0; j <= i; j++) {
                result += ch;
                ch = String.fromCharCode(ch.charCodeAt(0) + 1);
            }
            result += "\n";
        }
        return result;
    }

    /* ============================================================
       Q121 - SOLID SQUARE OF STARS (6 rows x 5 stars each)
       Inner loop count is FIXED at 5 regardless of row -> rectangle, not triangle
    ============================================================ */
    sixthQinp() {
        let result = "";
        for (let i = 0; i < 6; i++) {
            for (let j = 1; j <= 5; j++) {
                result += "*";
            }
            result += "\n";
        }
        return result;
    }

    /* ============================================================
       Q122 - ROW NUMBER REPEATED (5 times per row)
       Row i prints the digit i, five times (e.g. row 3 -> "33333")
    ============================================================ */
    seventhQinp() {
        let result = "";
        for (let i = 1; i < 6; i++) {
            for (let j = 1; j <= 5; j++) {
                result += i;
            }
            result += "\n";
        }
        return result;
    }

    /* ============================================================
       Q123 - ROW NUMBER TRIANGLE (row i prints digit i, i times)
       e.g. row 3 -> "333" (3 printed 3 times)
    ============================================================ */
    eightQinp() {
        let result = "";
        for (let i = 0; i < 6; i++) {
            for (let j = 1; j <= i; j++) {
                result += i;
            }
            result += "\n";
        }
        return result;
    }

    /* ============================================================
       Q124 - INVERTED ALPHABET TRIANGLE
       i counts DOWN from 4 to 0 -> first row longest (5 letters), shrinks
    ============================================================ */
    ninghtQinp() {
        let result = "";
        for (let i = 4; i >= 0; i--) {
            let ch = 'A';
            for (let j = 0; j <= i; j++) {
                result += ch;
                ch = String.fromCharCode(ch.charCodeAt(0) + 1);
            }
            result += "\n";
        }
        return result;
    }

    /* ============================================================
       Q125 - CONTINUOUS NUMBER TRIANGLE (1, 23, 456, ...)
       "n" is a running counter OUTSIDE the row loop, so numbering
       continues across rows instead of resetting each row
       Row1: 1 | Row2: 2 3 | Row3: 4 5 6 ...
    ============================================================ */
    tenthQinp() {
        let result = "";
        let n = 1;
        for (let i = 1; i <= 5; i++) {
            for (let j = 1; j <= i; j++) {
                result += n;
                n++;
            }
            result += '\n';
        }
        return result;
    }

    /* ============================================================
       Q11 - RIGHT-ALIGNED STAR TRIANGLE (Pyramid, left half)
       Pattern: for row i, print (5-i) leading spaces, then i stars
       This is the classic "spaces + stars" pyramid technique
    ============================================================ */
    Q11inp() {
        let r = "";
        for (let i = 1; i <= 5; i++) {
            for (let j = 1; j <= 5 - i; j++) {
                r += " ";
            }
            for (let k = 1; k <= i; k++) {
                r += "*";
            }
            r += "\n";
        }
        return r;
    }

    /* ============================================================
       Q12 - RIGHT-ALIGNED INVERTED STAR TRIANGLE
       Same as Q11 but i counts DOWN from 5 to 1
       -> more stars first (fewer leading spaces), shrinks as it goes
    ============================================================ */
    Q12inp() {
        let r = "";
        for (let i = 5; i >= 1; i--) {
            for (let j = 1; j <= 5 - i; j++) {
                r += " ";
            }
            for (let k = 1; k <= i; k++) {
                r += "*";
            }
            r += "\n";
        }
        return r;
    }

    /* ============================================================
       Q13 - PYRAMID (TOP HALF, centered)
       Leading spaces = 5-i (shrinking), stars = 2*i-1 (odd numbers: 1,3,5,7,9)
       This "2i-1 stars" trick is what makes the pyramid look symmetric/centered
       NOTE: i counts DOWN (5..1) here so this actually prints an INVERTED
             pyramid: widest row first, narrowing to 1 star at bottom
    ============================================================ */
    Q13inp() {
        let r = "";
        for (let i = 5; i >= 1; i--) {
            for (let j = 1; j <= 5 - i; j++) {
                r += " ";
            }
            for (let k = 1; k <= i * 2 - 1; k++) {
                r += "*";
            }
            r += "\n";
        }
        return r;
    }

    /* ============================================================
       Q14 - PYRAMID (TOP HALF, centered, correct orientation)
       Same 2i-1 star trick as Q13, but i counts UP (1..5)
       -> narrow at top, widens each row -> classic pyramid shape
    ============================================================ */
    Q14inp() {
        let r = "";
        for (let i = 1; i <= 5; i++) {
            for (let j = 1; j <= 5 - i; j++) {
                r += " ";
            }
            for (let k = 1; k <= i * 2 - 1; k++) {
                r += "*";
            }
            r += "\n";
        }
        return r;
    }

    /* ============================================================
       Q15 - RIGHT-ALIGNED NUMBER TRIANGLE (spaces + 1..i numbers)
       Same spacing technique as Q11, but prints numbers 1 to i instead of stars
    ============================================================ */
    Q15inp() {
        let r = "";
        for (let i = 1; i <= 5; i++) {
            for (let j = 1; j <= 5 - i; j++) {
                r += " ";
            }
            for (let k = 1; k <= i; k++) {
                r += k;
            }
            r += "\n";
        }
        return r;
    }

    /* ============================================================
       Q16 - RIGHT-ALIGNED INVERTED NUMBER TRIANGLE
       Same as Q15 but i counts DOWN (5..1)
    ============================================================ */
    Q16inp() {
        let r = "";
        for (let i = 5; i >= 1; i--) {
            for (let j = 1; j <= 5 - i; j++) {
                r += " ";
            }
            for (let k = 1; k <= i; k++) {
                r += k;
            }
            r += "\n";
        }
        return r;
    }

    /* ============================================================
       Q17 - RIGHT-ALIGNED INVERTED ALPHABET TRIANGLE
       Combines the spacing trick (Q11-16) with the alphabet trick (Q5)
       i counts DOWN -> widest/most-letters row first, shrinks
    ============================================================ */
    Q17inp() {
        let r = "";
        for (let i = 5; i >= 1; i--) {
            let ch = 'A';
            for (let j = 1; j <= 5 - i; j++) {
                r += " ";
            }
            for (let k = 1; k <= i; k++) {
                r += ch;
                ch = String.fromCharCode(ch.charCodeAt(0) + 1);
            }
            r += "\n";
        }
        return r;
    }

    /* ============================================================
       Q18 - RIGHT-ALIGNED ALPHABET TRIANGLE (correct pyramid orientation)
       Same as Q17 but i counts UP (1..5) -> grows each row like a pyramid
    ============================================================ */
    Q18inp() {
        let r = "";
        for (let i = 1; i <= 5; i++) {
            let ch = 'A';
            for (let j = 1; j <= 5 - i; j++) {
                r += " ";
            }
            for (let k = 1; k <= i; k++) {
                r += ch;
                ch = String.fromCharCode(ch.charCodeAt(0) + 1);
            }
            r += "\n";
        }
        return r;
    }

    /* ============================================================
       Q19 - CONTINUOUS NUMBER PYRAMID (with spaces between numbers)
       Like Q10 (continuous numbering across rows) but adds a space
       after each number for readability: "1 \n2 3 \n4 5 6 ..."
    ============================================================ */
    Q19inp() {
        let r = "";
        let n = 1;
        for (let i = 1; i <= 5; i++) {
            for (let k = 1; k <= i; k++) {
                r += n;
                r += " ";
                n++;
            }
            r += "\n";
        }
        return r;
    }

    /* ============================================================
       Q20 - STAR PYRAMID WITH DOUBLE SPACING
       Leading spaces use "  " (2 chars) to align with "* " (star+space)
       so the pyramid keeps proportional spacing on both sides
    ============================================================ */
    Q20inp() {
        let r = "";
        for (let i = 1; i <= 5; i++) {
            for (let j = 1; j <= 5 - i; j++) {
                r += "  ";
            }
            for (let k = 1; k <= i; k++) {
                r += "* ";
            }
            r += "\n";
        }
        return r;
    }
}

let obj = new PatternProblem();
console.log(obj.Q20inp());