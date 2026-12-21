var possiblyEquals = function(s1, s2) {
    const memo = new Map();

    function dfs(i, j, diff) {
        // Both strings have been completely processed.
        if (i === s1.length && j === s2.length) {
            return diff === 0;
        }

        const key = `${i},${j},${diff}`;

        if (memo.has(key)) {
            return memo.get(key);
        }

        let result = false;

        // Process digits from s1.
        let num = 0;

        for (let k = i; k < s1.length && isDigit(s1[k]); k++) {
            num = num * 10 + Number(s1[k]);

            if (dfs(k + 1, j, diff + num)) {
                result = true;
                break;
            }
        }

        // Process digits from s2.
        num = 0;

        if (!result) {
            for (let k = j; k < s2.length && isDigit(s2[k]); k++) {
                num = num * 10 + Number(s2[k]);

                if (dfs(i, k + 1, diff - num)) {
                    result = true;
                    break;
                }
            }
        }

        // Match two identical letters.
        if (
            !result &&
            diff === 0 &&
            i < s1.length &&
            j < s2.length &&
            !isDigit(s1[i]) &&
            !isDigit(s2[j]) &&
            s1[i] === s2[j]
        ) {
            result = dfs(i + 1, j + 1, 0);
        }

        // Match a letter from s1 against an unknown character in s2.
        if (
            !result &&
            diff < 0 &&
            i < s1.length &&
            !isDigit(s1[i])
        ) {
            result = dfs(i + 1, j, diff + 1);
        }

        // Match a letter from s2 against an unknown character in s1.
        if (
            !result &&
            diff > 0 &&
            j < s2.length &&
            !isDigit(s2[j])
        ) {
            result = dfs(i, j + 1, diff - 1);
        }

        memo.set(key, result);

        return result;
    }

    function isDigit(c) {
        return c >= '1' && c <= '9';
    }

    return dfs(0, 0, 0);
};