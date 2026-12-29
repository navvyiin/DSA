/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function(n, edges, score) {
    const need = new Int32Array(n);
    for (const [u, v] of edges) {
        need[v] |= (1 << u);
    }
    const totalMasks = 1 << n;
    const fullMask = totalMasks - 1;
    const dp = new Int32Array(totalMasks).fill(-1);
    dp[0] = 0;
    const popcount = new Uint8Array(totalMasks);
    for (let mask = 1; mask < totalMasks; mask++) {
        popcount[mask] = popcount[mask >> 1] + (mask & 1);
    }
    for (let mask = 0; mask < totalMasks; mask++) {
        const curProfit = dp[mask];
        if (curProfit === -1) continue;
        const pos = popcount[mask] + 1;
        let remaining = fullMask ^ mask;
        while (remaining > 0) {
            const lsb = remaining & -remaining;
            const i = 31 - Math.clz32(lsb);
            remaining ^= lsb;
            if ((mask & need[i]) === need[i]) {
                const nextMask = mask | lsb;
                const nextProfit = curProfit + score[i] * pos;
                if (nextProfit > dp[nextMask]) {
                    dp[nextMask] = nextProfit;
                }
            }
        }
    }
    return dp[fullMask];
};
