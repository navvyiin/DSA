var resultingString = function(s) {
    const stack = [];
    for (const ch of s) {
        if (stack.length > 0) {
            const prev = stack[stack.length - 1];
            const diff = Math.abs(
                ch.charCodeAt(0) - prev.charCodeAt(0)
            );
            if (diff === 1 || diff === 25) {
                stack.pop();
                continue;
            }
        }
        stack.push(ch);
    }
    return stack.join("");
};