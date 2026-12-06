var validArrangement = function(pairs) {
    const graph = new Map();
    const inDegree = new Map();
    const outDegree = new Map();
    for (const [start, end] of pairs) {
        if (!graph.has(start)) graph.set(start, []);
        graph.get(start).push(end);
        outDegree.set(start, (outDegree.get(start) || 0) + 1);
        inDegree.set(end, (inDegree.get(end) || 0) + 1);
    }
    let startNode = pairs[0][0];
    for (const [node, degree] of outDegree) {
        const incoming = inDegree.get(node) || 0;
        if (degree - incoming === 1) {
            startNode = node;
            break;
        }
    }
    const stack = [startNode];
    const path = [];
    while (stack.length > 0) {
        const node = stack[stack.length - 1];
        const edges = graph.get(node);
        if (edges && edges.length > 0) {
            stack.push(edges.pop());
        } else {
            path.push(stack.pop());
        }
    }
    path.reverse();
    const result = [];
    for (let i = 0; i < path.length - 1; i++) {
        result.push([path[i], path[i + 1]]);
    }
    return result;
};