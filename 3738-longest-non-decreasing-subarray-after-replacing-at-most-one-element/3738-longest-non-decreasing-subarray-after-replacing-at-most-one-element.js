var longestSubarray = function(nums) {
    const n = nums.length;
    const left = new Array(n).fill(1);
    const right = new Array(n).fill(1);
    for (let i = 1; i < n; i++) {
        if (nums[i] >= nums[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }
    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }
    let answer = Math.max(...left);
    for (let i = 0; i < n; i++) {
        const L = i > 0 ? left[i - 1] : 0;
        const R = i < n - 1 ? right[i + 1] : 0;
        answer = Math.max(answer, L + 1, R + 1);
        if (
            i > 0 &&
            i < n - 1 &&
            nums[i - 1] <= nums[i + 1]
        ) {
            answer = Math.max(answer, L + 1 + R);
        }
    }
    return answer;
};