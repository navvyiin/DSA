var smallestStringWithSwaps = function(s, pairs) {
    const n = s.length;
    const parent = Array.from({ length: n }, (_, i) => i);
    const rank = new Array(n).fill(0);
    const find = (x) => {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    };
    const union = (a, b) => {
        let rootA = find(a);
        let rootB = find(b);
        if (rootA === rootB) return;
        if (rank[rootA] < rank[rootB]) {
            [rootA, rootB] = [rootB, rootA];
        }
        parent[rootB] = rootA;
        if (rank[rootA] === rank[rootB]) {
            rank[rootA]++;
        }
    };
    for (const [a, b] of pairs) {
        union(a, b);
    }
    const groups = new Map();
    for (let i = 0; i < n; i++) {
        const root = find(i);
        if (!groups.has(root)) {
            groups.set(root, []);
        }
        groups.get(root).push(s[i]);
    }
    for (const chars of groups.values()) {
        chars.sort((a, b) => b.localeCompare(a));
    }
    const result = [];
    for (let i = 0; i < n; i++) {
        const root = find(i);
        result.push(groups.get(root).pop());
    }
    return result.join("");
};