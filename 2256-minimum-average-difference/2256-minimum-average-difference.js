var minimumAverageDifference = function(nums) {
    const n = nums.length;
    const total = nums.reduce((sum, num) => sum + num, 0);
    let prefixSum = 0;
    let minDifference = Infinity;
    let answer = 0;
    for (let i = 0; i < n; i++) {
        prefixSum += nums[i];
        const leftAvg = Math.floor(prefixSum / (i + 1));
        const rightCount = n - i - 1;
        const rightAvg = rightCount === 0
            ? 0
            : Math.floor((total - prefixSum) / rightCount);
        const difference = Math.abs(leftAvg - rightAvg);
        if (difference < minDifference) {
            minDifference = difference;
            answer = i;
        }
    }
    return answer;
};