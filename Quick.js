//Quick sort Time Complexity

// best and average case 
// Time Complexity: O(nlog n)

// this is a worst case 
// if the arr is in ascending order or descending  order then the complexity of quick sort is o(n^2)


function findPivotIndex(arr, first, last) { //o(n)

    let pivot = arr[first]; // pivot element

    let i = first + 1;// pointer

    let j = last;  // pointer

    while (i <= j) {

        while (i <= last && arr[i] <= pivot) i++; // increment i until element greater than pivot is found

        while (j >= first && arr[j] > pivot) j--; // decrement j until element less than or equal to pivot is found

        if (i < j) {  
            Swap(arr, i, j); // swap elements at i and j 
            // calling swap
        }

    }

    // calling swap
    Swap(arr,j,first); // swap pivot with element at j 

    return j; // return pivot index

}

function quickSort(arr,first,last){  // o(log n)

    if(first >= last ) return ; //base case

    //  //  pivot index  is found

    let pivotIndex = findPivotIndex(arr, first, last) ; // calling findpivotIndex function

    quickSort(arr,first ,pivotIndex-1); // left subarray

    quickSort(arr,pivotIndex+1,last); // right subarray

}

function Swap(arr, i, j) {

    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;

}

let arr = [34, 7, 23, 8 , 32, 5, 62, 45 ,2];

quickSort(arr,0,arr.length-1); // calling quicksort

console.log(arr); 
// 2,  5,  7,  8, 23, 32, 34, 45, 62
