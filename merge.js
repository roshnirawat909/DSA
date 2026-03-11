//merge sort Time Complexity
// Time Complexity: O(nlog n)




function merging(arr, first, mid, last) {  // o(n)

    let temp = new Array(last - first + 1); // temporary array

    let i = first; // starting index for left subarray

    let j = mid + 1; // starting index for right subarray

    let k = 0; // starting index for temporary array

    while (i <= mid && j <= last) {
        if (arr[i] < arr[j]) {  // left subarray element is smaller
            temp[k++] = arr[i++];
        }
        else{
            temp[k++] = arr[j++]; // right subarray element is smaller
        }

    }

    while (i<=mid) {  // left subarray remaining elements
         temp[k++] = arr[i++];
    }

    while (j<=last) { // right subarray remaining elements
         temp[k++] = arr[j++];
    }

    let p= 0;
    let t = first ;

    while(p<temp.length){ // copy back to original array
        arr[t++] =temp[p++];
    }

}
 
function didide( arr, first ,last){  // o(log n)

    let mid = Math.floor((first + last)/2);

    if(first>=last) return ; //base case

    didide(arr,first,mid);
    didide(arr,mid+1,last);

    merging(arr,first,mid,last);

}

let arr = [38, 27, 43, 3, 9, 82, 10];

didide(arr, 0, arr.length - 1);
console.log(arr); // This will show the sorted array
