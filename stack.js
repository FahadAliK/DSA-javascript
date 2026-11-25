class Node {
	constructor(value) {
		this.value = value;
		this.next = null;
	}
}

class Stack {
	constructor() {
		this.first = null;
		this.last = null;
		this.size = 0;
	}

	push(value) {
		const newNode = new Node(value);
		if (this.first) {
			newNode.next = this.first;
			this.first = newNode;
		} else {
			this.first = newNode;
			this.last = newNode;
		}
		this.size++;
		return newNode;
	}
	pop() {
		if (!this.first) return null;
		const currentFirst = this.first;
		const newFirst = currentFirst.next;
		if (this.first === this.last) {
			this.first = null;
			this.last = null;
		} else {
			this.first = newFirst;
			currentFirst.next = null;
		}
		this.size--;
		return currentFirst;
	}
	display() {
		const arr = [];
		let currentNode = this.first;
		while (currentNode) {
			arr.push(currentNode.value);
			currentNode = currentNode.next;
		}
		console.log(arr);
	}
}

const stack = new Stack();
stack.display();
stack.display();
stack.push(1);
stack.display();
stack.push(2);
stack.display();
stack.push(3);
stack.display();
stack.pop();
stack.display();
stack.pop();
stack.display();
stack.pop();
stack.display();
stack.pop();
stack.display();
