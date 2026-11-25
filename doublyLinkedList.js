class Node {
	constructor(value) {
		this.value = value;
		this.next = null;
		this.previous = null;
	}
}

class DoublyLinkedList {
	constructor() {
		this.head = null;
		this.tail = null;
		this.length = 0;
	}
	push(value) {
		const newNode = new Node(value);
		if (this.head) {
			this.tail.next = newNode;
			newNode.previous = this.tail;
			this.tail = newNode;
		} else {
			this.head = newNode;
			this.tail = newNode;
		}
		this.length++;
		return newNode;
	}
	pop() {
		if (!this.head) return null;
		const currentTail = this.tail;
		const newTail = currentTail.previous;
		if (this.head === this.tail) {
			this.head = null;
			this.tail = null;
		} else {
			this.tail = newTail;
			currentTail.previous = null;
			newTail.next = null;
		}
		this.length--;
		return currentTail;
	}
	// Its inverse of push.
	unshift(value) {
		const newHead = new Node(value);
		const currentHead = this.head;
		if (currentHead) {
			this.head.previous = newHead;
			newHead.next = currentHead;
			this.head = newHead;
		} else {
			this.head = newHead;
			this.tail = newHead;
		}
		this.length++;
		return newHead;
	}
	// Its inverse of pop.
	shift() {
		if (!this.head) return null;
		const currentHead = this.head;
		if (this.head === this.tail) {
			this.head = null;
			this.tail = null;
		} else {
			const newHead = currentHead.next;
			this.head = newHead;
			currentHead.next = null;
			newHead.previous = null;
		}
		this.length--;
		return currentHead;
	}
	get(index) {
		if (index < 0 || index >= this.length) return null;
		const middle = Math.floor(this.length / 2);
		let foundNode = null;
		if (index <= middle) {
			foundNode = this.#fromHead(index);
		} else {
			foundNode = this.#fromTail(index);
		}
		return foundNode;
	}
	#fromHead(index) {
		let currentNode = this.head;
		for (let i = 0; i < index; i++) {
			const nextNode = currentNode.next;
			currentNode = nextNode;
		}
		return currentNode;
	}
	#fromTail(index) {
		let currentNode = this.tail;
		for (let i = this.length - 1; i > index; i--) {
			const previousNode = currentNode.previous;
			currentNode = previousNode;
		}
		return currentNode;
	}
	set(index, value) {
		const foundNode = this.get(index);
		if (!foundNode) return null;
		foundNode.value = value;
		return foundNode;
	}
	insert(index, value) {
		if (index === 0) {
			return this.unshift(value);
		}
		if (index === this.length - 1) {
			return this.push(value);
		}
		const currentNode = this.get(index);
		if (!currentNode) return null;
		const newNode = new Node(value);
		const previousNode = currentNode.previous;

		previousNode.next = newNode;
		newNode.previous = previousNode;
		newNode.next = currentNode;
		currentNode.previous = newNode;

		this.length++;
		return currentNode;
	}
	remove(index) {
		if (index === 0) {
			return this.shift();
		}
		if (index === this.length - 1) {
			return this.pop();
		}
		const currentNode = this.get(index);
		if (!currentNode) return null;
		const previousNode = currentNode.previous;
		const nextNode = currentNode.next;

		previousNode.next = nextNode;
		nextNode.previous = previousNode;

		currentNode.next = null;
		currentNode.previous = null;

		this.length--;
		return currentNode;
	}
	reverse() {
		let prevNode = null;
		let currentNode = this.head;
		let nextNode = null;
		while (currentNode) {
			prevNode = currentNode.previous;
			nextNode = currentNode.next;

			currentNode.previous = nextNode;
			currentNode.next = prevNode;

			currentNode = nextNode;
		}
		[this.tail, this.head] = [this.head, this.tail];
		return this;
	}
	display() {
		const arr = [];
		let currentNode = this.head;
		while (currentNode) {
			const nextNode = currentNode.next;
			arr.push(currentNode.value);
			currentNode = nextNode;
		}
		console.log(arr);
	}
}

const list = new DoublyLinkedList();
list.push(1);
list.push(2);
list.push(3);
list.display();
list.insert(list.length - 1, 7);
list.display();
list.remove(list.length - 1);
list.display();
list.insert(0, 0);
list.display();
list.remove(0);
list.insert(1, 'After 1 and before 2');
list.display();
list.reverse();
list.display();
