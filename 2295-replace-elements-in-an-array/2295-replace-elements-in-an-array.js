var arrayChange = function(nums, operations) {
    const positions = new Map();
    for (let i = 0; i < nums.length; i++) {
        positions.set(nums[i], i);
    }
    for (const [from, to] of operations) {
        const index = positions.get(from);
        nums[index] = to;
        positions.delete(from);
        positions.set(to, index);
    }
    return nums;
};