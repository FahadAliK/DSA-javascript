class Node {
	constructor(value) {
		this.value = value;
		this.next = null;
	}
}

class SinglyLinkedList {
	constructor() {
		this.head = null;
		this.tail = null;
		this.length = 0;
	}
	push(value) {
		const newNode = new Node(value);
		if (this.head) {
			this.tail.next = newNode;
			this.tail = newNode;
		} else {
			this.head = newNode;
			this.tail = this.head;
		}
		this.length++;
		return newNode;
	}
	display() {
		if (!this.head) {
			console.error("ERROR: Can't display List is empty.");
			return;
		}
		let currentNode = this.head;
		while (currentNode) {
			console.log(currentNode.value);
			currentNode = currentNode.next;
		}
	}
	reverse() {
		if(!this.head) return this;
		if(this.head === this.tail) return this;
		let prevNode = null;
		let currentNode = this.head;
		let nextNode = null;
		while (currentNode) {
			// Get next node of current node.
			nextNode = currentNode.next;
			// Reverse pointer.
			currentNode.next = prevNode;
			// Update prevNode, currentNode for traversing.
			prevNode = currentNode;
			currentNode = nextNode;
		}
		// Swap head and tail.
		[this.tail, this.head] = [this.head, this.tail];
		return this;
	} 
	pop() {
		if (!this.head) return;
		let currentNode = this.head;
		if (this.head === this.tail) {
			this.head = null;
			this.tail = null;
			this.length--;
			return currentNode;
		}
		let prevNode = null;
		let nextNode = currentNode.next;
		while (nextNode) {
			prevNode = currentNode;
			currentNode = nextNode;
			nextNode = currentNode.next;
		}
		prevNode.next = null;
		this.tail = prevNode;
		this.length--;
		return currentNode;
	}
	shift() {
		if (!this.head) return;
		const currentHead = this.head;
		if (this.head === this.tail) {
			this.head = null;
			this.tail = null;
			this.length--;
			return currentHead;
		}
		const newHead = currentHead.next;
		this.head = newHead;
		currentHead.next = null;
		this.length--;
		return currentHead;
	}
	unshift(value) {
		const newNode = new Node(value);
		if (this.head) {
			newNode.next = this.head;
			this.head = newNode;
		} else {
			this.head = newNode;
			this.tail = this.head;
		}
		this.length++;
		return newNode;
	}
	get(index) {
		if (index < 0 || index >= this.length) {
			return null;
		}
		let currentNode = this.head;
		for (let i = 0; i < index; i++) {
			const nextNode = currentNode.next;
			currentNode = nextNode;
		}
		return currentNode;
	}
	set(index, value) {
		const currentNode = this.get(index);
		if (!currentNode) return null;
		currentNode.value = value;
		return currentNode;
	}
	insert(index, value) {
		if (index < 0 || index > this.length) return null;
		if (index === 0) return this.unshift(value);
		if (index === this.length) return this.push(value);
		const prevNode = this.get(index - 1);
		const currentNode = prevNode.next;
		const newNode = new Node(value);
		prevNode.next = newNode;
		newNode.next = currentNode;
		this.length++;
		return newNode;
	}
	remove(index) {
		if (index < 0 || index >= this.length) return null;
		if (index === 0) return this.shift();
		if (index === this.length - 1) return this.pop();
		const prevNode = this.get(index - 1);
		const currentNode = prevNode.next;
		const nextNode = currentNode.next;
		prevNode.next = nextNode;
		currentNode.next = null;
		this.length--;
		return currentNode;
	}
}

const list = new SinglyLinkedList();
list.push(1);
list.push(2);
list.push(3);
list.push(4);
list.push(5);
// list.display();
list.insert(0, 'Fahad');
list.insert(list.length - 1, 'Fahad1');
list.insert(list.length, 'Fahad12');
console.log('1===========');
list.display();
list.remove(list.length - 1);
list.reverse();
console.log('2===========');
list.display();
