var isPrefixString = function(s, words) {
    let prefix = "";

    for (const word of words) {
        prefix += word;

        if (prefix === s) {
            return true;
        }

        // No longer possible to match s.
        if (!s.startsWith(prefix)) {
            return false;
        }
    }
    return false;
};