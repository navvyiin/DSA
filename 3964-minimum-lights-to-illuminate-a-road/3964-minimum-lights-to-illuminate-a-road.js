var minLights = function(lights) {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);
    const covered = new Array(n).fill(false);
    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            const left = Math.max(0, i - lights[i]);
            const right = Math.min(n - 1, i + lights[i]);
            diff[left]++;
            diff[right + 1]--;
        }
    }
    let active = 0;
    for (let i = 0; i < n; i++) {
        active += diff[i];
        covered[i] = active > 0;
    }
    let additional = 0;
    let i = 0;
    while (i < n) {
        if (covered[i]) {
            i++;
        } else {
            additional++;
            const position = Math.min(n - 1, i + 1);
            i = position + 2;
        }
    }
    return additional;
};