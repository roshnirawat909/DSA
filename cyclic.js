// 1 - n 

/*let arr = [4,7,9,2,1,8,3,5,6];

let i =0;

while (i <= arr.length) {  //o(n)

    let correctIndex = arr[i] - 1 ;
    
    if (arr[i] !== arr[correctIndex]) {

        let temp = arr[i]; // swap
        arr[i] = arr[correctIndex];
        arr[correctIndex] = temp ;

    }
    else{
        i++;
    }
}

console.log(arr);
 //1, 2, 3, 4, 5, 6, 7, 8, 9 */


 // 0-n

 /*let arr1 = [4,7,9,2,0,1,8,3,5,6];

let j =0;

while (j <= arr1.length) {  //o(n)

    let correctIndex = arr1[j]  ;
    
    if (arr1[j] !== arr1[correctIndex]) {

        let temp = arr1[j]; // swap
        arr1[j] = arr1[correctIndex];
        arr1[correctIndex] = temp ;

    }
    else{
        j++;
    }
}

console.log(arr1);
 // 0,1, 2, 3, 4, 5, 6, 7, 8, 9 */


 

