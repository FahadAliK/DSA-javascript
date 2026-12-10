class Graph {
	constructor() {
		this.adjacencyList = new Map();
	}
	addVertex(name) {
		const vertex = this.adjacencyList.get(name);
		if (vertex) return;
		this.adjacencyList.set(name, []);
	}
	removeVertex(name) {
		const vertex = this.adjacencyList.get(name);
		if (!vertex) return;
		// Solution 1
		// We have to create a copy of adjacency List and loop throught over it
		// because for each element we are modifying the same adjacenty list.
		// const vertexCopy = [...vertex];
		// vertexCopy.forEach((v) => this.removeEdge(name, v));
		// Solution 2
		while (vertex.length) {
			const adjacentVertex = vertex.pop();
			this.removeEdge(name, adjacentVertex);
		}
		this.adjacencyList.delete(name);
	}
	addEdge(vertex1, vertex2) {
		const vrtx1AdjLst = this.adjacencyList.get(vertex1);
		const vrtx2AdjLst = this.adjacencyList.get(vertex2);
		if (!vrtx1AdjLst || !vrtx2AdjLst) return;

		const found1 = vrtx1AdjLst.includes(vertex2);
		if (!found1) {
			vrtx1AdjLst.push(vertex2);
		}
		const found2 = vrtx2AdjLst.includes(vertex1);
		if (!found2) {
			vrtx2AdjLst.push(vertex1);
		}
	}
	removeEdge(vertex1, vertex2) {
		const vrtx1AdjLst = this.adjacencyList.get(vertex1);
		const vrtx2AdjLst = this.adjacencyList.get(vertex2);
		if (!vrtx1AdjLst || !vrtx2AdjLst) return;
		const index1 = vrtx1AdjLst.indexOf(vertex2);
		if (index1 > -1) {
			vrtx1AdjLst.splice(index1, 1);
		}
		const index2 = vrtx2AdjLst.indexOf(vertex1);
		if (index2 > -1) {
			vrtx2AdjLst.splice(index2, 1);
		}
	}
	display() {
		console.log(this.adjacencyList);
	}
	DepthFirstTraverse() {
		const result = [];
		if (this.adjacencyList.size === 0) return result;
		const visited = new Set();
		const walk = (node) => {
			if (visited.has(node)) return;
			visited.add(node);
			result.push(node);
			const edges = this.adjacencyList.get(node);
			for (const edge of edges) {
				walk(edge);
			}
		};
		for (const key of this.adjacencyList.keys()) {
			if (visited.has(key)) continue;
			walk(key);
		}
		console.log(result);
		return result;
	}
	DepthFirstTraverseIterative() {
		const result = [];
		const visited = new Set();
		const stack = []; // Only push and pop is allowed.
		for (const key of this.adjacencyList.keys()) {
			if (visited.has(key)) continue;
			stack.push(key);
			while (stack.length) {
				const poppedElement = stack.pop();
				if (visited.has(poppedElement)) continue;
				visited.add(poppedElement);
				result.push(poppedElement);
				const poppedAdjLst = this.adjacencyList.get(poppedElement);
				for (const v of poppedAdjLst) {
					if (visited.has(v)) continue;
					stack.push(v);
				}
			}
		}
		console.log(result);
		return result;
	}
	BreadthFirstTraverse() {
		const queue = []; // Only push and shift is allowed.
		const result = [];
		const visited = new Set();
		for (const key of this.adjacencyList.keys()) {
			if (visited.has(key)) continue;
			visited.add(key);
			queue.push(key);
			while (queue.length) {
				const currentVertex = queue.shift();
				result.push(currentVertex);
				const currentAdjLst = this.adjacencyList.get(currentVertex);
				for (const v of currentAdjLst) {
					if (visited.has(v)) continue;
					visited.add(v);
					queue.push(v);
				}
			}
		}
		console.log(result);
		return result;
	}
}

const graph = new Graph();
graph.addVertex('A');
graph.addVertex('B');
graph.addVertex('C');
graph.addVertex('D');
graph.addVertex('E');
graph.addVertex('F');
graph.addVertex('G');
graph.addVertex('H');
graph.addVertex('I');

graph.addEdge('A', 'B');
graph.addEdge('A', 'C');
graph.addEdge('B', 'D');
graph.addEdge('C', 'E');
graph.addEdge('D', 'E');
graph.addEdge('D', 'F');
graph.addEdge('E', 'F');
graph.addEdge('G', 'H');

graph.display();

graph.BreadthFirstTraverse();
