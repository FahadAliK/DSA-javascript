// const util = require('node:util');
import util from 'node:util';

class Node {
	constructor(value) {
		this.value = value;
		this.left = null;
		this.right = null;
	}
}

class BinarySearchTree {
	constructor() {
		this.root = null;
		this.size = 0;
	}
	insert(value) {
		const newNode = new Node(value);
		if (this.root) {
			this.#walk(this.root, newNode);
		} else {
			this.root = newNode;
		}
		this.size++;
		return newNode;
	}
	#walk(node, newNode) {
		if (newNode.value >= node.value) {
			if (!node.right) {
				node.right = newNode;
				return;
			}
			return this.#walk(node.right, newNode);
		} else {
			if (!node.left) {
				node.left = newNode;
				return;
			}
			return this.#walk(node.left, newNode);
		}
	}
	search(value) {
		let currentNode = this.root;
		while (currentNode) {
			if (value > currentNode.value) {
				const rightNode = currentNode.right;
				currentNode = rightNode;
			} else if (value < currentNode.value) {
				const leftNode = currentNode.left;
				currentNode = leftNode;
			} else {
				return currentNode;
			}
		}
		return null;
	}ltw1
	display() {
		const arr = [];
		function walk(node) {
			if (!node) return;
			arr.push(node.value);
			walk(node.left);
			walk(node.right);
		}
		walk(this.root);
		console.log(arr);
		console.dir(this.root, { depth: null });
	}
	BreadthFirstTraverse() {
		if (!this.root) return;
		const visited = [];
		const queue = []; // Only push and shift methods are allowed.
		queue.push(this.root);
		while (queue.length) {
			const poppedNode = queue.shift();
			visited.push(poppedNode.value);
			if (poppedNode.left) queue.push(poppedNode.left);
			if (poppedNode.right) queue.push(poppedNode.right);
		}
		console.log(visited);
	}
	DepthFirstTraversePreOrder() {
		const visited = [];
		function walk(node) {
			if (!node) return;
			visited.push(node.value);
			walk(node.left);
			walk(node.right);
		}
		walk(this.root);
		console.log(visited);
	}
	DepthFirstTraversePostOrder() {
		const visited = [];
		function walk(node) {
			if (!node) return;
			walk(node.left);
			walk(node.right);
			visited.push(node.value);
		}
		walk(this.root);
		console.log(visited);
	}
	DepthFirstTraverseInOrder() {
		const visited = [];
		function walk(node) {
			if (!node) return;
			walk(node.left);
			visited.push(node.value);
			walk(node.right);
		}
		walk(this.root);
		console.log(visited);
	}
}

const bst = new BinarySearchTree();
bst.insert(35);
bst.insert(2);
bst.insert(1);
bst.insert(10);
bst.insert(9);
bst.insert(52);
bst.insert(42);
bst.insert(92);
bst.insert(90);
bst.insert(22);
bst.insert(120);
bst.BreadthFirstTraverse();
bst.DepthFirstTraversePreOrder();
bst.DepthFirstTraversePostOrder();
