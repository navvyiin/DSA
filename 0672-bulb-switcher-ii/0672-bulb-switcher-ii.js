var flipLights = function(n, presses) {
    if (presses === 0) return 1;

    n = Math.min(n, 6);

    const seen = new Set();

    // Try all 16 combinations of button presses.
    for (let mask = 0; mask < 16; mask++) {
        const bits = [
            mask & 1,
            (mask >> 1) & 1,
            (mask >> 2) & 1,
            (mask >> 3) & 1
        ];

        const count = bits.reduce((sum, bit) => sum + bit, 0);

        // Exactly presses button presses must be possible.
        if (count > presses) continue;
        if ((presses - count) % 2 !== 0) continue;

        let state = "";

        for (let i = 1; i <= n; i++) {
            let on = 1;

            if (bits[0]) on ^= 1;          // Button 1
            if (bits[1] && i % 2 === 0) on ^= 1; // Button 2
            if (bits[2] && i % 2 === 1) on ^= 1; // Button 3
            if (bits[3] && i % 3 === 1) on ^= 1; // Button 4

            state += on;
        }

        seen.add(state);
    }

    return seen.size;
};