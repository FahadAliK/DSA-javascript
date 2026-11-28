class Node {
	constructor(value) {
		this.value = value;
		this.next = null;
	}
}

class Queue {
	constructor() {
		this.first = null;
		this.last = null;
		this.size = 0;
	}
	push(value) {
		const newNode = new Node(value);
		const currentLast = this.last;
		if (this.first) {
			currentLast.next = newNode;
			this.last = newNode;
		} else {
			this.first = newNode;
			this.last = newNode;
		}
		this.size++;
		return newNode;
	} 
	pop() {
		if (!this.first) return;
		const currentFirst = this.first;
    const newFirst = currentFirst.next;
		if (this.first === this.last) {
			this.first = null;
			this.last = null;
		} else {
      currentFirst.next = null;
      this.first = newFirst;
		}
		this.size--;
		return currentFirst;
	}
	display() {
		const arr = [];
		let currentNode = this.first;
		while (currentNode) {
			const nextNode = currentNode.next;
			arr.push(currentNode.value);
			currentNode = nextNode;
		}
		console.log(arr);
	}
}

const queu = new Queue();
queu.display();
queu.push(1);
queu.display();
queu.push(2);
queu.display();
queu.push(3);
queu.display();
queu.pop();
queu.display();
queu.pop();
queu.display();
queu.pop();
queu.display();
queu.pop();
queu.display();
