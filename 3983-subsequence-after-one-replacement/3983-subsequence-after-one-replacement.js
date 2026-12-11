var canMakeSubsequence = function(s, t) {
    const m = s.length;
    const n = t.length;
    if (m > n) return false;
    let i0 = 0;
    let i1 = 0;
    let j = 0;
    while (i1 < m && j < n) {
        if (s[i1] === t[j]) {
            i1++;
        }
        i1 = Math.max(i1, i0 + 1);
        if (s[i0] === t[j]) {
            i0++;
        }
        j++;
    }
    return i1 === m;
};