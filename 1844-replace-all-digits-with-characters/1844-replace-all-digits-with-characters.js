var replaceDigits = function(s) {
    let result = s.split('');
    for (let i = 1; i < result.length; i += 2) {
        let shift = Number(result[i]);
        let charCode = result[i - 1].charCodeAt(0);
        result[i] = String.fromCharCode(charCode + shift);
    }
    return result.join('');
};