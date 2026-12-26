var toggleLightBulbs = function(bulbs) {
    const isOn = new Array(101).fill(false);
    for (const bulb of bulbs) {
        isOn[bulb] = !isOn[bulb];
    }
    const result = [];
    for (let i = 1; i <= 100; i++) {
        if (isOn[i]) {
            result.push(i);
        }
    }
    return result;
};