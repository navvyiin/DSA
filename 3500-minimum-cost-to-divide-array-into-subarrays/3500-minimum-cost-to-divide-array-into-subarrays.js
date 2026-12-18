var minimumCost = function(nums, cost, k) {
    const n = nums.length;

    // Calculate prefix sums.
    const prefixNums = new Array(n + 1).fill(0);
    const prefixCost = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        prefixNums[i + 1] = prefixNums[i] + nums[i];
        prefixCost[i + 1] = prefixCost[i] + cost[i];
    }

    // Remove the middle line if it is never part of the lower hull.
    // BigInt prevents precision errors in cross multiplication.
    function isBad(a, b, c) {
        return (
            BigInt(b.b - a.b) * BigInt(b.m - c.m) >=
            BigInt(c.b - b.b) * BigInt(a.m - b.m)
        );
    }

    function evaluate(line, x) {
        return line.m * x + line.b;
    }

    const INF = Infinity;

    // prev[r] = minimum adjusted cost for the first r elements
    // using the previous number of subarrays.
    let prev = new Array(n + 1).fill(INF);
    prev[0] = 0;

    let answer = INF;

    // Try every possible number of subarrays.
    for (let groups = 1; groups <= n; groups++) {
        const curr = new Array(n + 1).fill(INF);

        const hull = [];
        let head = 0;

        for (let r = groups; r <= n; r++) {
            const l = r - 1;

            // Add the transition corresponding to the previous partition.
            if (prev[l] !== INF) {
                const line = {
                    m: -prefixCost[l],
                    b: prev[l]
                };

                while (
                    hull.length - head >= 2 &&
                    isBad(
                        hull[hull.length - 2],
                        hull[hull.length - 1],
                        line
                    )
                ) {
                    hull.pop();
                }

                hull.push(line);
            }

            // Query the minimum line value.
            const x = prefixNums[r] + k;

            while (
                head + 1 < hull.length &&
                evaluate(hull[head + 1], x) <=
                evaluate(hull[head], x)
            ) {
                head++;
            }

            curr[r] =
                prefixNums[r] * prefixCost[r] +
                evaluate(hull[head], x);
        }

        // Convert the adjusted DP value into the actual total cost.
        if (curr[n] !== INF) {
            answer = Math.min(
                answer,
                curr[n] + groups * k * prefixCost[n]
            );
        }

        prev = curr;
    }

    return answer;
};