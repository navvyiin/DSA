var minDeletion = function(s, k) {
    const freq = new Map();
    for (const ch of s) {
        freq.set(ch, (freq.get(ch) || 0) + 1);
    }
    const frequencies = [...freq.values()].sort((a, b) => b - a);
    let deletions = 0;
    for (let i = k; i < frequencies.length; i++) {
        deletions += frequencies[i];
    }
    return deletions;
};