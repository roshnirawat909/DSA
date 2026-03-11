/*💯 Nested looping
for (let i = 1; i < 5; i++) {
    console.log("execution", i);

    for (let j = 1; j < 4; j++) {
        console.log("Roshni");
    }
}
execution 1
3Array.js:143 Roshni
Array.js:140 execution 2
3Array.js:143 Roshni
Array.js:140 execution 3
3Array.js:143 Roshni
Array.js:140 execution 4
3Array.js:143 Roshni*/

// 🎉Write a program that takes
//  an integer n and prints an 
// n x n square of asterisks (*).

//let n = Number(prompt("please enter the number"));

/*for (let i = 1; i <=n; i++) {
    console.log("Execution",i);
    
    for (let j = 1; j <=n*n; j++) {
        console.log("*");
    }
    
}*/

/*function star(n){

    for (let i = 1; i <=n; i++) {
       console.log("Execution",i);
       let row ="";
        for (let j = 1; j <=n; j++) {
            console.log("*");
            
        }
    }
}

star(n);*/

//💕 rotation


//let arr = [1, 2, 3, 4, 5];
//n = n % arr.length;
/* for (let i = n; i >0; i--) {
    let copy = arr[arr.length - 1];
    for (let j = arr.length - 1; j > 0; j--) {
        arr[j] = arr[j - 1];
    }
    arr[0] = copy;
}*/


/*for (let i = 0; i <n; i++) {
    let copy = arr[0];
    for (let j = 0; j < arr.length-1; j++) {
        arr[j] = arr[j + 1];
    }
    arr[arr.length - 1] = copy;


console.log(arr)
let temp = new Array(arr.length);*/

/*for (let i = 0; i < arr.length; i++) {
    temp[i] = arr[(i+n)%arr.length] ;

}

console.log(temp);*/

/*for (let i = 0; i <arr.length ; i++) {
   temp[(i+n)%arr.length]= arr[i] ;

}

console.log(temp);*/

// this is the best approach for rotate  elements by n  

/*function reverse(i,j) {
    while (i<j) {
      let   temp =  arr[i];
      arr[i]=arr[j];
      arr[j]=temp ;
      i++;
      j--;
    }
    
}

reverse(0,n-1);
reverse(n,arr.length-1);
reverse(0,arr.length-1);

console.log(arr);*/

/*function reverse(i,j) {
    while (i<j) {
      let   temp =  arr[i];
      arr[i]=arr[j];
      arr[j]=temp ;
      i++;
      j--;
    }
    
}

reverse(0,arr.length-1);
reverse(0,n-1);
reverse(n,arr.length-1);

console.log(arr);*/

// Step 1: Define and SORT the input arrays.
// The merge algorithm only works on sorted inputs.
/*let nums1 = [2, 5, 6];
let nums2 = [1, 3, 4, 7, 8]; // Corrected: Sorted and no empty elements.

// Step 2: Initialize variables
let temp = new Array(nums1.length + nums2.length);
let m = 0; // pointer for nums1
let n = 0; // pointer for nums2
let k = 0; // pointer for temp

console.log("Input Array 1:", nums1);
console.log("Input Array 2:", nums2);

// --- Main Merge Logic ---

// Loop as long as there are elements in BOTH arrays to compare
while (m < nums1.length && n < nums2.length) {
    
    if (nums1[m] < nums2[n]) {
        temp[k] = nums1[m];
        m++; // Move to the next element in nums1
    } else {
        temp[k] = nums2[n];
        n++; // Move to the next element in nums2
    }
    k++; // Always move to the next position in temp
}

// --- Cleanup Logic ---

// If there are remaining elements in nums1, copy them over.
// This happens if nums2 was exhausted first.
while (m < nums1.length) {
    temp[k] = nums1[m];
    m++;
    k++;
}

// If there are remaining elements in nums2, copy them over.
// This happens if nums1 was exhausted first.
while (n < nums2.length) {
    temp[k] = nums2[n];
    n++;
    k++;
}

// --- Final Result ---
console.log("Merged and Sorted Array:", temp);*/

