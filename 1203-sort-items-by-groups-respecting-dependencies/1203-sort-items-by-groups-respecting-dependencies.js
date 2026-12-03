var sortItems = function(n, m, group, beforeItems) {
    let totalGroups = m;
    group = group.slice();
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            group[i] = totalGroups++;
        }
    }
    const groupGraph = Array.from(
        { length: totalGroups }, () => []
    );
    const itemGraph = Array.from(
        { length: n }, () => []
    );
    const groupIndegree = new Array(totalGroups).fill(0);
    const itemIndegree = new Array(n).fill(0);
    const groupItems = Array.from(
        { length: totalGroups }, () => []
    );
    for (let i = 0; i < n; i++) {
        groupItems[group[i]].push(i);
    }
    for (let i = 0; i < n; i++) {
        for (const prev of beforeItems[i]) {
            if (group[prev] === group[i]) {
                itemGraph[prev].push(i);
                itemIndegree[i]++;
            } else {
                groupGraph[group[prev]].push(group[i]);
                groupIndegree[group[i]]++;
            }
        }
    }
    const groupQueue = [];
    for (let i = 0; i < totalGroups; i++) {
        if (groupIndegree[i] === 0) {
            groupQueue.push(i);
        }
    }
    const groupOrder = [];
    let head = 0;
    while (head < groupQueue.length) {
        const current = groupQueue[head++];
        groupOrder.push(current);
        for (const next of groupGraph[current]) {
            groupIndegree[next]--;
            if (groupIndegree[next] === 0) {
                groupQueue.push(next);
            }
        }
    }
    if (groupOrder.length !== totalGroups) {
        return [];
    }
    const answer = [];
    for (const g of groupOrder) {
        const items = groupItems[g];
        const queue = [];
        for (const item of items) {
            if (itemIndegree[item] === 0) {
                queue.push(item);
            }
        }
        let processed = 0;
        head = 0;
        while (head < queue.length) {
            const current = queue[head++];
            answer.push(current);
            processed++;
            for (const next of itemGraph[current]) {
                itemIndegree[next]--;
                if (itemIndegree[next] === 0) {
                    queue.push(next);
                }
            }
        }
        if (processed !== items.length) {
            return [];
        }
    }
    return answer;
};