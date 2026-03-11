
//let arr = new Array(5);
//for (let i = 0; i <arr.length; i++) {
//    arr[i] = Number(prompt("Enter number"));
//}
//console.log(arr);

//let sum = 0;
//let arr = new Array(5);
//for (let i = 0; i < arr.length; i++) {
//    arr[i] = Number(prompt(" enter number"));
//    sum = sum + arr[i];
//}
//
//console.log(sum);

//let array = [20,30,40,87,544];
//let max = array[0];
//for (let i = 0; i < array.length; i++) {
//    if (max < array[i]) {
//        max = array[i];
//    }
//}
//
//console.log(max);

//let array = new Array(7);
//let max;
//
//for (let i = 0; i < array.length; i++) {
//    array[i] = Number(prompt("Enter a number"));
//    // Set max only once, after the first input
//    if (i === 0) {
//        max = array[i];
//    } else if (array[i] > max) {
//        max = array[i];
//    }
//}
//
//console.log("Maximum value is:", max);

//let array = new Array(7);
//let firstMax;
//let secondMax;
//
//for (let i = 0; i < array.length; i++) {
//    array[i] = Number(prompt("Enter a number"));
//    
//    if (i === 0) {
//        firstMax = array[i];
//    } else if (array[i] >firstMax ) {
//      firstMax  = array[i];
//    }
//      if (i === 1) {
//        secondMax = array[i];
//    } else if (array[i] >  secondMax  && array[i] < firstMax) {
//         secondMax = array[i];
//    }
//}
//
//console.log(" 1st Maximum value is:", firstMax);
//console.log(" 2nd Maximum value is:", secondMax);


//let array = [20, 30, 40, 87, 544];
//let i = 0;
//let j = array.length - 1;
//while (i < j) {
//    let temp = array[i];
//    array[i] = array[j];
//    array[j] = temp;
//    i++;
//    j--;
//}
//
//console.log("Reversed array:", array);
//

//let arr = [1,0,1,0 ,1,0,1];
//let i =0;
//let j =0;
//while (i = arr.length) {
//   if (arr[i] === 0) {
//       let temp = arr[i];
//        arr[i]=arr[j];
//       arr[j]=temp;
//       j++;
//   }    
//   i++;
//}
//console.log(arr);

//😊 this is a wrong approach to move the element by 1 in  right  

//let arr = [1, 2, 3, 4, 5, 6];

//let copy = arr[0];
//
//for (let i = 0; i < (arr.length - 2); i++) {
//    arr[i] = arr[i + 1];
//
//}
//
//arr[arr.length - 1] = copy;
//
//console.log(arr);//[2, 3, 4, 5, 5, 1]

// 😶‍🌫️this is a wrong approach to move the element by 1 in  right  

//let arr = [1,2,3,4,5,6];
//
//let copy = arr[arr.length-1];
//
//for(let i=0;i>(arr.length-2);i--){
//    arr[i+1] = arr[i];
//}
// 
//arr[0] = copy;
//
//console.log(arr);

//😶‍🌫️ this is a wrong approach to move the element by 1 in  right  

//let copy = arr[arr.length-1];
//
//for (let i = (arr.length-1); i >=arr[0]; i--) {
//   
//    arr[i] = arr[i-1];
//    
//}
//
//arr[0]=copy;
//
//console.log(arr); //[6, 1, 2, 3, 4, 5]
//

