// bubble sort
/*let arr = [10, 3, 7, 2, 1, 9];
let n = arr.length;
let swap;

for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - 1 - i; j++) { // n-1-i = 6-1-0= 5
        if (arr[j] > arr[j + 1]) {
            swap = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = swap;
        }

    }
}

console.log(arr);//[1, 2, 3, 7, 9, 10]*/

// selection sort
/*let arr = [10, 3, 7, 2, 1, 9];
let n = arr.length;
let swap;
let minIndex;

// Outer loop: Iterates from the start to the second-to-last element
for (let i = 0; i < n - 1; i++) { // Only need to go to n-1
    
    // Assume the current 'i' is the minimum
    minIndex = i; 

    // Inner loop: Finds the index of the smallest element
    // in the rest of the array (from i+1 to the end)
    for (let j = i + 1; j < n; j++) {
        
        // --- ERROR 1 FIX ---
        // Compare the *values*, not the index
        if (arr[j] < arr[minIndex]) { 
            minIndex = j; // We found a new minimum, so save its index
        }
    }

    // --- ERROR 2 FIX ---
    // Swap logic goes *after* the inner loop is finished
    // We check if the minimum we found is different from our starting 'i'
    if (minIndex != i) {
        swap = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = swap;
    }
}

console.log(arr); //[1, 2, 3, 7, 9, 10] */