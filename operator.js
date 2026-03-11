//ternary operator
//?:

//let value = Number(prompt("Enter the any number"));
//console.log(value > 0 ? "positive" : value < 0 ? "Negative" : "Zero");

//switch 

//let day = prompt("Enter the day name").toLowerCase();
//
//switch (day) {
//    case "monday":
//        console.log("Monday");
//        break;
//    case "tuesday":
//        console.log("Tuesday");
//        break;
//    case "wednesday":
//        console.log("Wednesday");
//        break;
//    case "thursday":
//        console.log("Thursday");
//        break;
//    case "friday":
//        console.log("Friday");
//        break;
//    case "saturday":
//        console.log("Saturday");
//        break;
//    case "sunday":
//        console.log("Sunday");
//        break;
//    default:
//        console.log("Invalid");
//}

//let month = Number(prompt("enter the month"));
//
//switch (month) {
//    case 1:
//    case 2:
//    case 3:
//        console.log("salary :2000");
//        break
//    case 4:
//    case 5:
//    case 6:
//
//        console.log("salary :4000");
//        break
//    case 7:
//    case 8:
//    case 9:
//
//        console.log("salary :6000");
//
//        break
//
//    default:
//
//        console.log("Invalid");
//
//}


//switch (true) {
//    case 19 < 12: console.log("wrong");
//        break
//    case 19 > 12: console.log("right");
//        break
//    default: console.log("invalid");
//
//}

//switch (true) {
//    case 11 < 9:
//    case 102 < 1:
//    case 12 < 10:
//    case 19 < 9:
//        console.log("wrong");
//        break
//    case 19 > 12:
//    case 102 >1:
//    case 12  >10:
//    case 19  >9:
//        console.log("right");
//        break
//    default: console.log("invalid");
//
//}



//let num = 0.3;
//const EPSILON = 0.000001;
//
//if (Math.abs(num - 0.3) < EPSILON) {
//    console.log("hello");
//} else if (Math.abs(num - 0.5) < EPSILON) {
//    console.log("hey");
//} else {
//    console.log("invalid");
//}

//😊😊😊😊😊😊😊😊😊 loops 😊😊😊😊😊😊😊😊😊

//  🦚🦚🦚🦚🦚🦚🦚🦚 these are the valid codes which run infinite time 🦚🦚🦚🦚🦚🦚🦚

//  for(; ;){
//  console.log("hello");
//  }

//  for( let i =1; i<10; ){
//  console.log("hello");
//  }

//let i =1;
//  for( ; i<10; i++ ){
//  console.log("hello");
//  }
//console.log("hello");

//this code will not run infinite time  
// inner console will print the hello at 9 time 
// outer console will print the hello  at one more time 

// 🥗🥗🥗🥗🥗🥗🥗🥗🥗🥗invalid code 🥗🥗🥗🥗🥗🥗🥗

//  for(; ){
//  console.log("hello");
//  }

// if you will remove at least  one semicolumn  then it will give an error


//let n = Number(prompt("enter any natural  number"));
//let sum =0;
//for(let i = 1 ; i<=n ; i++ ){
//sum =sum + i ;
//}
//
//console.log(sum);

//let num = Number(prompt("enter any natural  number"));
//
//let fact =1 ;
//
//for(let i =1;  i<=num; i++){
//fact = fact *i;
//}
//
//console.log( fact);

//💕💕💕💕💕💕💕💕💕 natural number 💕💕💕💕💕💕💕💕💕

//let a = Number(prompt("enter any natural  number"));
//
//for(let i =1 ; i<=a ; i++){
//    if(a % i === 0)
//console.log(i);
//}

//let a = Number(prompt("enter any natural  number"));
//
//for(let i =1 ; i<= Math.floor(a/2) ; i++){
//  if(a % i === 0)
//console.log(i);
//}

//💯💯💯💯💯💯💯💯  prime number 💯💯💯💯💯💯💯💯

//let a = Number(prompt("enter any prime   number"));
//
// let primeHai = true;
//
//for(let i =2 ; i<=( Math.floor(a/2)); i++){
//
// if( a % i === 0){
//    primeHai = false;
//     break;
// }
//
//console.log(primeHai);
//}


//  ek number agar 2  se us number ke square root tak
//  divisible nahi ho pata hai 
// to vo number aagr bhi divisible nahi hoga

//let n = Number(prompt("Enter any number"));
//
//function isPrime(n) {
//    if (n <= 1) return false;
//    if (n == 2) return true;
//    if (n % 2 === 0) return false;
//    for (let i = 3; i <= Math.floor(Math.sqrt(n)); i += 2) {
//        if (n % i === 0) return false;
//    }
//    return true;
//}
//
//console.log(isPrime(n));

//🍎🍎🍎🍎🍎🍎🍎 sum of digit 🍎🍎🍎🍎🍎🍎🍎🍎🍎

let n = Number(prompt("Enter any number"));
//let sum = 0;
//let i = 1;
//while(i<=n){
// sum = sum +i;
//i++;
//}
//
//console.log(`sum: ${sum}`);

//let rem;
//
//while(n>0){
//    rem = n % 10;
//    sum = sum +rem ;
//    n = Math.floor(n/10);
//}
//
//console.log( sum);

//8️⃣7️⃣6️⃣5️⃣4️⃣3️⃣2️⃣1️⃣0️⃣ reversing  0️⃣1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣

//let rev =0;
let rem;
//
//while (n>0) {
//    rem = n % 10 ;
//    rev = rev *10 + rem ;
//    n = Math.floor(n/10 )   ;
//}
//
//console.log(rev);

//🔥🔥🔥🔥🔥🔥🔥🔥 Strong number 🔥🔥🔥🔥🔥🔥🔥🔥
//if(n>0){
//  let sum =0;
//let copy =n;
//while (n>0) {
//    let fact = 1;
//    rem = n % 10 ;
//for ( let i = 1;i<=rem ; i++) {
//    fact = fact * i ;
//}
//sum = sum +fact;
//n = Math.floor(n/10);
//}
// console.log(sum);
// if(copy === sum){
//    console.log("this is a strong number");
// }
// else{
//    console.log("this is a not strong number");
//}
//}




