class HashTable {
	constructor(size = 11) {
		this.keyMap = new Array(size);
		this.size = size;
	}
	#hash(key) {
		const PRIME_NUMBER = 31;
		let hash = 0;
		for (let i = 0; i < key.length; i++) {
			hash = (hash * PRIME_NUMBER + key.charCodeAt(i)) % this.size;
		}
		return hash;
	}
	set(key, value) {
		const index = this.#hash(key);
		const bucket = this.keyMap[index];
		if (!bucket) {
			this.keyMap[index] = [[key, value]];
			return;
		}
		const found = bucket.find((item) => item[0] === key);
		if (found) {
			found[1] = value;
			return;
		}
		bucket.push([key, value]);
	}
	get(key) {
		const index = this.#hash(key);
		const bucket = this.keyMap[index];
		if (!bucket) {
			return null;
		}
		const found = bucket.find((item) => item[0] === key);
		if (!fouXZnd) {
			return null;
		}
		return found[1];
	}
	keys() {}
	values() {}
	display() {
		console.log(this.keyMap);
	}
}

const hT = new HashTable();
hT.display();
hT.set('a', 1);
hT.set('b', 2);
hT.set('c', 3);
hT.display();
console.log(hT.get('a'));
console.log(hT.get('b'));
console.log(hT.get('c'));
console.log(hT.get('some random key'));
