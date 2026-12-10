var findUnsortedSubarray = function(nums) {
    const n = nums.length;
    let maxSeen = nums[0];
    let right = -1;
    for (let i = 1; i < n; i++) {
        if (nums[i] < maxSeen) {
            right = i;
        } else {
            maxSeen = nums[i];
        }
    }
    if (right === -1) return 0;
    let minSeen = nums[n - 1];
    let left = n;
    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] > minSeen) {
            left = i;
        } else {
            minSeen = nums[i];
        }
    }
    return right - left + 1;
};