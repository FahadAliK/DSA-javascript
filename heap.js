class MaxBinaryHeap {
	constructor() {
		this.values = [];
	}
	insert(value) {
		this.values.push(value);
		// Getting parent of currently pushed value.
		let valueIndex = this.values.length - 1;
		let parentIndex = this.#getParentIndex(valueIndex);
		let parent = this.values[parentIndex];
		while (parent < value) {
			this.#swap(parentIndex, valueIndex);
			// Updating parent.
			valueIndex = parentIndex;
			parentIndex = this.#getParentIndex(valueIndex);
			parent = this.values[parentIndex];
		}
	}
	display() {
		console.log(this.values);
	}
	#swap(i, j) {
		const temp = this.values[i];
		this.values[i] = this.values[j];
		this.values[j] = temp;
	}
	#getParentIndex(index) {
		return Math.floor((index - 1) / 2);
	}
	remove() {
		if (this.values.length === 0) {
			return;
		}
		const maxValue = this.values.pop();
		if (this.values.length === 1) {
			return maxValue;
		}
		const firstElementIndex = 0;
		const lastElementIndex = this.values.length - 1;
		this.#swap(firstElementIndex, lastElementIndex);

		let index = 0;
		while (true) {
			const { maxValue, maxIndex } = this.#getMaxChild(index);
			if (maxValue === null) break;
			this.#swap(index, maxIndex);
			index = maxIndex;
		}
		return maxValue;
	}
	#getMaxChild(index) {
		let maxValue = null;
		let maxIndex = null;
		const value = this.values[index];
		const firstChildIndex = this.#getFristChildIndex(index);
		if (firstChildIndex === null) return { maxValue, maxIndex };
		const firstChild = this.values[firstChildIndex];
		const secondChildIndex = firstChildIndex + 1;
		const secondChild = this.values[secondChildIndex];
		let maxChild = firstChild;
		if (secondChild != undefined && secondChild > firstChild) {
			maxChild = secondChild;
		}
		if (maxChild <= value) return { maxValue, maxIndex };
		let maxChildIndex = maxChild === firstChild ? firstChildIndex : secondChildIndex;
		maxValue = maxChild;
		maxIndex = maxChildIndex;
		return { maxValue, maxIndex };
	}
	#getFristChildIndex(index) {
		const childIndex = 2 * index + 1;
		if (childIndex >= this.values.length) {
			return null;
		}
		return childIndex;
	}
}

const heap = new MaxBinaryHeap();
heap.insert(41);
heap.insert(39);
heap.insert(33);
heap.insert(18);
heap.insert(27);
heap.insert(12);
heap.insert(55);
heap.display();
heap.remove();
heap.remove();
heap.display();
heap.remove();
heap.display();
heap.remove();
heap.display();
