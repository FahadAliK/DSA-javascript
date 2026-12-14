class Node {
	constructor(value, priority) {
		this.value = value;
		this.priority = priority;
		this.sequence = 0;
	}
}

export class PriorityQueue {
	constructor() {
		this.values = [];
		this.sequence = 0;
	}
	get length() {
		return this.values.length;
	}
	insert(value, priority) {
		const newNode = new Node(value, priority);
		this.values.push(newNode);
		newNode.sequence = ++this.sequence;
		let index = this.values.length - 1;
		let parentIndex = this.#getParent(index);
		while (parentIndex !== null) {
			this.#swap(parentIndex, index);
			index = parentIndex;
			parentIndex = this.#getParent(index);
		}
		return newNode;
	}
	remove() {
		if (this.values.length === 0) {
			return null;
		}
		const firstElementIndex = 0;
		const lastElementIndex = this.values.length - 1;
		this.#swap(firstElementIndex, lastElementIndex);
		const minValue = this.values.pop();
		let index = 0;
		while (true) {
			const minIndex = this.#getMinChild(index);
			if (minIndex === null) break;
			this.#swap(index, minIndex);
			index = minIndex;
		}
		return minValue;
	}
	#getMinChild(index) {
		let minIndex = null;
		const value = this.values[index];
		const firstChildIndex = this.#getFristChildIndex(index);
		if (firstChildIndex === null) return null;
		const firstChild = this.values[firstChildIndex];
		const secondChildIndex = firstChildIndex + 1;
		const secondChild = this.values[secondChildIndex];
		let minChild = firstChild;
		const minChildCondition =
			secondChild &&
			(secondChild.priority < firstChild.priority ||
				(secondChild.priority === firstChild.priority && secondChild.sequence < firstChild.sequence));
		if (minChildCondition) {
			minChild = secondChild;
		}
		const guardCondition =
			minChild.priority > value.priority ||
			(minChild.priority === value.priority && minChild.sequence > value.sequence);
		if (guardCondition) return null;
		minIndex = minChild === firstChild ? firstChildIndex : secondChildIndex;
		return minIndex;
	}
	#getFristChildIndex(index) {
		const childIndex = 2 * index + 1;
		if (childIndex >= this.values.length) {
			return null;
		}
		return childIndex;
	}
	display() {
		console.log(this.values);
	}
	#swap(i, j) {
		const temp = this.values[i];
		this.values[i] = this.values[j];
		this.values[j] = temp;
	}
	#getParent(index) {
		if (index <= 0) {
			return null;
		}
		const value = this.values[index];
		const parentIndex = Math.floor((index - 1) / 2);
		const parentValue = this.values[parentIndex];
		const guardCondition =
			parentValue.priority < value.priority ||
			(parentValue.priority === value.priority && parentValue.sequence < value.sequence);
		if (guardCondition) return null;
		return parentIndex;
	}
}

// const pQueue = new PriorityQueue();
// pQueue.display();
// pQueue.insert('First Element', 1);
// pQueue.insert('Second Element', 1);
// pQueue.insert('Third Element', 1);
// pQueue.display();
// pQueue.remove();
// pQueue.display();
// pQueue.remove();
// pQueue.display();
// pQueue.remove();
// pQueue.display();
// pQueue.insert('First Element With 3 priority', 3);
// pQueue.insert('Second Element With 2 priority', 2);
// pQueue.insert('Third Element With 1 priority', 1);
// pQueue.remove();
// pQueue.display();
// pQueue.remove();
// pQueue.display();
// pQueue.remove();
// pQueue.display();
