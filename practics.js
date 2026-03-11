//// practics question 
//
//let input = prompt("What is your age?");
//
//if (input === "") {
//    console.log("You have to enter something");
//} 
//else {
//    let age = Number(input);
//    if (isNaN(age)) {
//        console.log("Wrong input");
//    }
//    else if (age >= 18) {
//        console.log("You can vote");
//    }
//    else {
//        console.log("You cannot vote");
//    }
//}
//
//// discount
//
//let amount =  Number(prompt("Enter the amount "));
//
//let dis ;
//
//if(amount>0 && amount <= 5000){
//dis=0;
//}
// else if(amount>5000 && amount <= 7000){
//dis=5;
//}
// else if(amount>7000 && amount <= 9000){
//dis=10;
//}
// else if(amount>9000){
//dis=20;
//}
//console.log(` discount is ${Math.trunc((dis*amount)/100)} `);
//console.log(` paying amount is ${amount -( Math.trunc((dis*amount)/100))}`);

// bill 

//let unit = Number(prompt("Enter the amount of bill in unit"));
//
//let billAmount=0 ;
//
//if(unit>400){
//billAmount = ( unit - 400) * 13;
//unit =400;
//}
// if( unit>200 && unit<=400){
//billAmount += ( unit - 200) * 8;
//unit =200;
//}
// if( unit>100 && unit<=200){
//billAmount += ( unit - 100) * 6;
//unit =100;
//}
//billAmount += unit*4;
//
//console.log(billAmount);

// money


//let money = Number(prompt("write the amount"));;
//console.log(money);
//
//
//if (money >= 5000) {
//    console.log(` 5000 notes :${(Math.floor(money / 5000))}`);
//    money = money % 5000;
//    console.log(`remaining amount :${money}`);
//}
//
//if (money >= 2000) {
//    console.log(`2000 notes :${Math.floor(money / 2000)}`);
//    money = money % 2000;
//    console.log(`remaining amount :${money}`);
//}
//
//if (money >= 1000) {
//    console.log(`1000 notes :${Math.floor(money / 1000)}`);
//    money = money % 1000;
//    console.log(`remaining amount :${money}`);
//}
//
//if (money >= 500) {
//    console.log(`500 notes :${Math.floor(money / 500)}`);
//    money = money % 500;
//    console.log(`remaining amount :${money}`);
//}
//
//if (money >= 200) {
//    console.log(`200 notes :${Math.floor(money / 200)}`);
//    money = money % 200;
//    console.log(`remaining amount :${money}`);
//}
//
//if (money >= 100) {
//    console.log(`100 notes :${Math.floor(money / 100)}`);
//    money = money % 100;
//    console.log(`remaining amount :${money}`);
//
//}
//if (money >= 50) {
//    console.log(`50 notes :${Math.floor(money / 50)}`);
//    money = money % 50;
//    console.log(`remaining amount :${money}`);
//
//}
//
//if (money >= 20) {
//    console.log(`20 notes :${Math.floor(money / 20)}`);
//    money = money % 20;
//    console.log(`remaining amount :${money}`);
//}
//
//if (money >= 10) {
//    console.log(`10 notes :${Math.floor(money / 10)}`);
//    money = money % 10;
//    console.log(`remaining amount :${money}`);
//}
//
//if (money >= 5) {
//    console.log(`5 notes :${Math.floor(money / 5)}`);
//    money = money % 5;
//    console.log(`remaining amount :${money}`);
//}
//
//if (money >= 2) {
//    console.log(`2 notes :${Math.floor(money / 2)}`);
//    money = money % 2;
//    console.log(`remaining amount :${money}`);
//}
//
//if (money === 1) {
//    console.log(`1 notes :${Math.floor(money / 1)}`);
//    money = money % 1;
//    console.log(`remaining amount :${money}`);
//}

//  do while

// let guess;
//do{
//guess = Number(prompt("guess the number"));
// console.log("hey");
//}while ( guess !== 0) ;

//let random = Math.floor(Math.random() * 101);
//let guess = 1;
//
//while (guess !== random) {
//    guess = Number(prompt("guess the number "));
//    if (isNaN(guess) || guess < 0 || guess > 101) {
//        console.log(" Try again , guess the number b/w 1 to 100");
//        continue;
//    }
//    if (guess > random) {
//        console.log(" too high ,try again ");
//    } else if (guess < random) {
//        console.log(" too low ,try again ");
//    } else {
//        console.log(" 🎉🎉🎉Congratulation 🎉🎉🎉");
//    }
//}


