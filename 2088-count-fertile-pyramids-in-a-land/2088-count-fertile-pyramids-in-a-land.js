var countPyramids = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let count = 0;
    const dp = Array.from({ length: m }, () => Array(n).fill(0));
    for (let r = m - 1; r >= 0; r--) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 0) continue;
            dp[r][c] = 1;
            if (
                r + 1 < m &&
                c - 1 >= 0 &&
                c + 1 < n
            ) {
                dp[r][c] = 1 + Math.min(
                    dp[r + 1][c - 1],
                    dp[r + 1][c],
                    dp[r + 1][c + 1]
                );
            }
            count += dp[r][c] - 1;
        }
    }
    const inverseDp = Array.from(
        { length: m },
        () => Array(n).fill(0)
    );
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 0) continue;
            inverseDp[r][c] = 1;
            if (
                r - 1 >= 0 &&
                c - 1 >= 0 &&
                c + 1 < n
            ) {
                inverseDp[r][c] = 1 + Math.min(
                    inverseDp[r - 1][c - 1],
                    inverseDp[r - 1][c],
                    inverseDp[r - 1][c + 1]
                );
            }
            count += inverseDp[r][c] - 1;
        }
    }
    return count;
};