import { PriorityQueue } from './priorityQueue.js';
// const pQueue = new PriorityQueue();

class WeightedGraph {
	constructor() {
		this.adjacencyList = new Map();
	}
	addVertex(name) {
		if (this.adjacencyList.has(name)) return;
		this.adjacencyList.set(name, []);
	}

	addEdge(vertex1, vertex2, weight) {
		if (!this.adjacencyList.has(vertex1) || !this.adjacencyList.has(vertex2)) return;

		const neighboursOfVertex1 = this.adjacencyList.get(vertex1);
		upsertEdge(neighboursOfVertex1, vertex2, weight);

		const neighboursOfVertex2 = this.adjacencyList.get(vertex2);
		upsertEdge(neighboursOfVertex2, vertex1, weight);

		function upsertEdge(neighboursOfVertex, vertex, weight) {
			const edgeIndexToVertex = neighboursOfVertex.findIndex((v) => v.vertex === vertex);
			if (edgeIndexToVertex < 0) {
				neighboursOfVertex.push({ vertex, weight });
			} else {
				neighboursOfVertex[edgeIndexToVertex].weight = weight;
			}
		}
	}
	display() {
		console.log(this.adjacencyList);
	}
	DikstraAlgorithm(source, destination) {
		const result = [];
		const distances = new Map();
		for (const vertex of this.adjacencyList.keys()) {
		}
		const pQueue = new PriorityQueue();
		pQueue.insert(source);
		while (pQueue.length) {
			const item = pQueue.remove();
			console.log(item);
			const itemAdjLst = this.adjacencyList.get(item.value);
			console.log(itemAdjLst);
			for (const item of itemAdjLst) {
				console.log(item);
				// pQueue.insert(item.vertex, item.weight);
			}
		}
	}
}

const graph = new WeightedGraph();
graph.addVertex('A');
graph.addVertex('B');
graph.addVertex('C');
graph.addVertex('D');
graph.addVertex('E');
graph.addVertex('F');
graph.addVertex('G');
graph.addVertex('H');
graph.addVertex('I');

graph.addEdge('A', 'B', 5);
graph.addEdge('A', 'C', 10);
graph.addEdge('B', 'D', 15);
graph.addEdge('C', 'E', 20);
graph.addEdge('D', 'E', 25);
graph.addEdge('D', 'F', 30);
graph.addEdge('E', 'F', 35);
graph.addEdge('G', 'H', 40);

graph.display();
graph.DikstraAlgorithm('A', 'E');
