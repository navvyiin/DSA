var nthUglyNumber = function(n, a, b, c) {
    const LIMIT = 2000000000;
    const gcd = (x, y) => {
        while (y !== 0) {
            const temp = y;
            y = x % y;
            x = temp;
        }
        return x;
    };
    const lcm = (x, y) => {
        const g = gcd(x, y);

        if (x / g > Math.floor(LIMIT / y)) {
            return LIMIT + 1;
        }
        return (x / g) * y;
    };
    const ab = lcm(a, b);
    const ac = lcm(a, c);
    const bc = lcm(b, c);
    const abc = lcm(ab, c);
    const count = (x) => {
        return Math.floor(x / a) +
               Math.floor(x / b) +
               Math.floor(x / c) -
               Math.floor(x / ab) -
               Math.floor(x / ac) -
               Math.floor(x / bc) +
               Math.floor(x / abc);
    };
    let left = 1;
    let right = LIMIT;
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (count(mid) >= n) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
};