var outerTrees = function(trees) {
    if (trees.length <= 1) return trees;
    trees.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => {
        return (a[0] - o[0]) * (b[1] - o[1]) -
               (a[1] - o[1]) * (b[0] - o[0]);
    };
    const lower = [];
    for (const point of trees) {
        while (
            lower.length >= 2 &&
            cross(lower[lower.length - 2], lower[lower.length - 1], point) < 0
        ) {
            lower.pop();
        }
        lower.push(point);
    }
    const upper = [];
    for (let i = trees.length - 1; i >= 0; i--) {
        const point = trees[i];
        while (
            upper.length >= 2 &&
            cross(upper[upper.length - 2], upper[upper.length - 1], point) < 0
        ) {
            upper.pop();
        }
        upper.push(point);
    }
    const result = [];
    const seen = new Set();
    for (const point of [...lower, ...upper]) {
        const key = `${point[0]},${point[1]}`;
        if (!seen.has(key)) {
            seen.add(key);
            result.push(point);
        }
    }
    return result;
};