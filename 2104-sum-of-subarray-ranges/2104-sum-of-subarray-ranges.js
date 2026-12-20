var subArrayRanges = function(nums) {
    const n = nums.length;
    function sumOfExtremes(isMax) {
        const left = new Array(n);
        const right = new Array(n);
        const stack = [];
        for (let i = 0; i < n; i++) {
            while (
                stack.length > 0 &&
                (isMax
                    ? nums[stack[stack.length - 1]] <= nums[i]
                    : nums[stack[stack.length - 1]] >= nums[i])
            ) {
                stack.pop();
            }
            left[i] = stack.length > 0
                ? i - stack[stack.length - 1]
                : i + 1;

            stack.push(i);
        }
        stack.length = 0;
        for (let i = n - 1; i >= 0; i--) {
            while (
                stack.length > 0 &&
                (isMax
                    ? nums[stack[stack.length - 1]] < nums[i]
                    : nums[stack[stack.length - 1]] > nums[i])
            ) {
                stack.pop();
            }
            right[i] = stack.length > 0
                ? stack[stack.length - 1] - i
                : n - i;
            stack.push(i);
        }
        let sum = 0;
        for (let i = 0; i < n; i++) {
            sum += nums[i] * left[i] * right[i];
        }
        return sum;
    }
    const maxSum = sumOfExtremes(true);
    const minSum = sumOfExtremes(false);
    return maxSum - minSum;
};