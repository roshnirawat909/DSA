//🔍 Binary Search Time Complexity
// Time Complexity: O(log n)

let arr = [2, 5, 8, 9, 12, 18, 20, 25, 67, 101, 125];

let key = 101;

function binary(arr, first, last) {
    while (first <= last) {
        let mid = Math.floor((first + last) / 2);
        if (arr[mid] === key) return mid;

        else if (arr[mid] > key) {
            last = mid - 1;
        }
        else if (arr[mid] < key) {
            first = mid + 1;
        }

    }

}

console.log(binary(arr, 0, arr.length-1)); //9



