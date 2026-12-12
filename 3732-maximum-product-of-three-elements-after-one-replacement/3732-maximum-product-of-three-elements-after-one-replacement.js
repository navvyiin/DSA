var maxProduct = function(nums) {
    const LIMIT = 100000;
    const arr = [...nums];
    arr.sort((a, b) => a - b);
    const n = arr.length;
    const getMaxProduct = (a) => {
        const len = a.length;
        return Math.max(
            a[len - 1] * a[len - 2] * a[len - 3],
            a[0] * a[1] * a[len - 1]
        );
    };
    let answer = -Infinity;
    for (let i = 0; i < n; i++) {
        const original = arr[i];
        arr[i] = LIMIT;
        answer = Math.max(answer, getMaxProduct(arr));
        arr[i] = -LIMIT;
        answer = Math.max(answer, getMaxProduct(arr));
        arr[i] = original;
    }
    return answer;
};