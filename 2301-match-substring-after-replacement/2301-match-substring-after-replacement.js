var matchReplacement = function(s, sub, mappings) {
    const m = sub.length;
    const n = s.length;
    const allowed = new Set();
    for (const [oldChar, newChar] of mappings) {
        const key = oldChar.charCodeAt(0) * 128 +
                    newChar.charCodeAt(0);
        allowed.add(key);
    }
    for (let i = 0; i <= n - m; i++) {
        let matched = true;
        for (let j = 0; j < m; j++) {
            const original = sub.charCodeAt(j);
            const target = s.charCodeAt(i + j);
            if (original === target) {
                continue;
            }
            const key = original * 128 + target;
            if (!allowed.has(key)) {
                matched = false;
                break;
            }
        }
        if (matched) {
            return true;
        }
    }
    return false;
};