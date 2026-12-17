var longestArithmetic = function(nums) {
    const n = nums.length;
    const diff = new Array(n - 1);
    for (let i = 0; i < n - 1; i++) {
        diff[i] = nums[i + 1] - nums[i];
    }
    const m = diff.length;
    const left = new Array(m).fill(1);
    const right = new Array(m).fill(1);
    for (let i = 1; i < m; i++) {
        if (diff[i] === diff[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }
    for (let i = m - 2; i >= 0; i--) {
        if (diff[i] === diff[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }
    let answer = 1;
    let i = 0;
    while (i < m) {
        let j = i + 1;
        while (j < m && diff[j] === diff[i]) {
            j++;
        }
        const len = j - i;
        answer = Math.max(answer, len + 1);
        if (i > 0 || j < m) {
            answer = Math.max(answer, len + 2);
        }
        i = j;
    }
    for (let i = 0; i < m - 1; i++) {
        const sum = diff[i] + diff[i + 1];
        if (sum % 2 !== 0) continue;
        const d = sum / 2;
        const L = (
            i > 0 && diff[i - 1] === d
        ) ? left[i - 1] : 0;
        const R = (
            i + 2 < m && diff[i + 2] === d
        ) ? right[i + 2] : 0;
        answer = Math.max(answer, L + 2 + R + 1);
    }
    return answer;
};