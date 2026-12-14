function search(arr, element) {
	let foundIndex = -1;
	let first = 0;
	let last = arr.length - 1;
	while (first <= last) {
		let mid = Math.floor((first + last) / 2);
		const item = arr[mid];
		if (item === element) {
			foundIndex = mid;
			break;
		} else if (item > element) {
			last = mid - 1;
		} else {
			first = mid + 1;
		}
	}
	return foundIndex;
}
