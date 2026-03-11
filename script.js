//🔥 var let const 
/*

 var a;
 var b = 20;

 let c=50;
 let d;
 
// const e ; // This would be a syntax error - const must be initializedconst pi =3.14; // this is correct way to write constant

 //🔥declaration  
let  x;
var x;
//declaration is done by keywpods(var, let, const)  

//🔥re-declaration
var a;
var b;

 // re-declaration is not allowed in let and const


 //🔥initialization
let x=10;
var x =10;
// value assigne karna 

//reassignment
var x=20;
var x=24;// this is allowed in var
let x = 10;
x = 20; // this is allowed in let and var

//scope
🎈global
let a=29;
//kahi par bhi use kar sakte hai
🎈block
{
  let b = 20;
}
  //curly braces ke andar hi use kar sakte hai
  //curly braces ke bahar  use  nahi kar sakte hai
🎈functional

function abcd(){
    let a = 10;
}

//let a =10;  ko ham function ke andar use kar sakte hai
function abcd(){
 var b = 10;
}
//var b =10;  ko ham function ke bahar use kar sakte hai

// 🔥temporal dead zone 
line no. 1 se lekar  line n0. 54 tak tdz me hai
for var b =10;

//🔥 refference data type
//🔥 array

let  a= [1,2,3,4,5];
let b=a;
console.log(b.pop());
console.log(b);
console.log(a);

// in array  , if we use the pop method it will remove the last element from the array and return it
// if we assign the array to another variable and then use the pop method on that variable, it will also affect the original array
// because both variables are pointing to the same array in memory
// the value of both the array will be the same after using the pop method but we apply pop operation on second  variable so the value of second variable will be changed but the original array value will also changed

 //🔥dynamic typing
 //data type is dynamic
 let a=2;
 a="roshni";
 a=true;
 // the value of a is dynamic 

//🔥 truty and falsey value
 falsey value

 🎈NaN
🎈null
🎈undefined
🎈""
🎈''
🎈``
🎈0
🎈domcument.all

// rest all values are truety value

//🔥 arithmetic operators

+ 
1+2=3
"roshni"+"rawat"=roshnirawat
- 
1-2=-1

1*2=2
2/4=2
2**3=8(exponentical)

12%2=6

//🔥 arithmetic operators

let a=10;  value assigned karna


// 🔥assignment operator
let a =20;
a+=2;
a-=1;
a*2;
a/=2;
a%=4;



 // terary operator

 23>34 ? console.log("true"):console.log("false")



//🔥 early return pattern
function getGrade(score){
  if(score >=90 && score <=100){ 
     return "A+";
    }
  else if (score >=80 && score <=89){

   return "A";
  }
 else if(score >=70 && score <=79) {

 return "B";
}
 else if(score >=60 && score <=69){
   return "C";
 }
 else if(score >=33 && score <=59) {
   return "D";
 }
 else if(score >=0 && score <=32) {
   return "Fail";
 }
  else{
console.log("invalid marks");
  }

}

console.log(getGrade(6));
console.log(getGrade(97));
console.log(getGrade(64));
console.log(getGrade(30));
console.log(getGrade(39));
console.log(getGrade(95));
console.log(getGrade(27));

//this code is written in early  return pattern

function getGrade(score) {
  if (score >= 90 && score <= 100) return "A+";
  if (score >= 80 && score <= 89)return "A";
  if (score >= 70 && score <= 79) return "B";
  if (score >= 60 && score <= 69)return "C";
  if (score >= 33 && score <= 59) return "D";
  if (score >= 0 && score <= 32) return "Fail";
  return "invalid marks";
}

console.log(getGrade(6));
console.log(getGrade(97));
console.log(getGrade(64));
console.log(getGrade(30));
console.log(getGrade(39));
console.log(getGrade(95));
console.log(getGrade(27));

// rock paper scissor game

function rps(user,computer){
  if(user === computer) return "game is  over";
  if(user === "rock" && computer === "scissors")return "user win ";
  if(user === "paper" && computer === "rock")return "user win ";
  if(user === "scissors" && computer === "paper")return "user win ";
return "computer win";
}
console.log(rps("scissors","paper"));

//🔥 for loop

jab staring pata ho
ending pata ho
kaise chalna hai vo pata ho 
kitni steps lagengi is ko complete karne me 
ye bhi pata ho
tab for  loop use karenge

for(start;end;change){
}

//🔥while loop

jab staring pata ho
kaha rukna hai vo pata ho
kaise chalna hai vo pata ho 
kitni steps lagengi is ko complete karne me 
ye nahi  pata ho
tab while  loop use karenge

start
while(end){
change
}

//🔥 do while loop
  condition false hone ke bad bhi ek bar chalta hai
start 
do{
change
}
while(end){
}

//🔥 break loop

kisi bhi loop ko hame break karna ho to ham break ka use karte hai

console.log(" break hone ke pehle me console .log  use karne par:");
for(i=1;i<=10;i++){
console.log(i);

if(i===6){

break;
}
}

console.log(" break hone ke baad me console .log  use karne par:");
for(i=1;i<=10;i++){
if(i===6){
break;
}
console.log(i);
}


//🔥continue 
 jab hame kisi bhi value ko print nahi karvana ho but uske aage aur peche ki value ko print karvana ho to ham is loop ka use karte hai

for(i=1;i<=10;i++){
if(i===6){
continue;
}
console.log(i);
}



//practics questions
let i=10;
while(i>0){
  console.log(i);
i--;
}


let i=15;
while(i>0){
  if(i%2===0){
    console.log(i);
  }
  i--;
}



let i=1;
while(i<=15){
  if(i%2!==0){
  console.log(i);
  }
  i++;
}



for(let i=1;i<=10;i++){
  console.log( "5*"+i+"="+5*i);
}


let sum = 0;
for(let i=1;i<=100;i++){
  sum = sum +i;
}
console.log(` sum :${sum}`);



for(let i=1;i<=50;i++){
  if(i%3===0){
console.log(i);
  }
}


let n =prompt("number");
n =Number(n);
for(let i=1;i<=n;i++){
  if(i%2===0){
    console.log("even number:"+i);
  }
  else{
console.log("odd number:"+i);
  }
}



let count=0;
for(let i=1;i<=100;i++){
  if(i%3===0 && i%5===0){
    console.log(i);
  }
  count++;
}



for(let i=1; i<=100;i++){
  console.log(i);
  if(i%7==0){
    break;
  }
}



for(let i=1; i<=100;i++){
  if(i%3===0){
    continue;
  }
  console.log(i);
}

// early return pattern

for(let i=1; i<=100;i++){
  if(i%3===0) continue;
  console.log(i);
}


let count =0;
for(let i=1; i<=100;i++){
  if(i%2!==0){
count++;
console.log(i);
  }
if(count===5)break;
}


//🔥   function declaration  or function statement
 function abcd(){

}

// 🔥 function  expression
let fnc = function(){

};

//🔥fat arrow function 
let fnc =()=>{
  };



let i=10;
while(i>0){
  console.log(i);
  i--;
}


let sum=0;
for(let i=1;i<=5;i++){
  sum =sum +i;
  console.log(sum);
}

  console.log(sum);

  //🔥 rest operator
  ...

   function kisi bhi parameter me ... lagaye to vo rest operator hota hai

function abcd(...val){
console.log(val);
}

abcd(1,2,3,4,5,6,7,8,92,3);


function abcd(a,b,c,...val){
console.log( a,b,c,val);
}

abcd(1,2,3,4,5,6,7,8,92,3);

//🔥spread operator

kisi bhi (array ya object ) ke  parameter me ... lagaye to vo spread operator hota hai

//🔥 return

function abcd(){
  return 19;
}

 let val =abcd();
 console.log(val);

function add(v){
  return 29+v;
}
 let sum =add(1);
 console.log(sum);

 //🔥first class function
  function ko value ki tarah treat karna 

function abcd(val){
  val();
}
 abcd(function(){
 console.log("Roshni");
 });

 //🔥high order function
high order function :- function ke parameter me function ko accept kar 
ya to 
function ko return kare to vo function high order function hoga

🎈function ke parameter me function ko accept kar
 vo function high order function hoga

function abcd(val){
val();
}

abcd(function(){
console.log("Gamini");
})

abcd() is a high order function

🎈function ko return kare to vo function high order function hoga

function abcd(){
return function(){
console.log("Hey");
};
}
abcd()();
 //🔥pure function
 jo function bahar ki value ko na badal de

 let a=45;
  function abcd(){
  console.log("Happy");
  }
  abcd();
 //🔥 impure function
jo function bahar ki value ko  badal de

let a=45;
function abcd(){
a++;
}
abcd();

 //🔥 closures function

 ek esa function(parent  function) jiske andar  ek function (child  function)return ho 
 parent function ka koi bhi variable child function me use hona chahiye

 function parent(){
 let a=23;
 return function(){
console.log(a);
 }
 }

  //🔥 immediately invoked function  expressions function 
  bina call kiye ye function immediately chal jata hai
 ( function(){
  console.log("Hello");
})();

 //🔥 hoisting in function
 hoisting is possible in statement or declaration function
 hoisting is not  possible in expression   function

 abcd();



 function abcd(){
 console.log("hey");
 }

function ko declare karne ke pehle agar hum function ko call karte hai to bhi function chalenga


function totalScore(...score){
  let total =0;
score.forEach(function(val){
  total =total+val;
});
return total;
}

console.log(totalScore(1,2,3,43,4,5,5));



 👉function checkAge(age){
  if(age<18) return "Too young";
  return "allowed";
}

 console.log(checkAge(20));



👉👉function age(val){
val();
}
 age(function(){
  console.log("go");
 })


//👉👉  BMI calculator
 function BMI(weight,height){
return  weight/ (height*height);
 }

console.log(BMI(45,1.3).toFixed(2));

//.toFixed() is used to get a 2 digit after the decimal 
56.672443764587.toFixed(2)
56.67
56.672443764587.toFixed(5)
56.67244





//🔥 discount calculator
function cal(dis){
  return function(price){
return price - price* (dis/100);
  };
}

let ten = cal(10);
let twenty = cal(20);

console.log(Math.floor(ten(25666)));
console.log(Math.floor(twenty(25666)));

//🔥 Array

🎈create 
let arr =[1,2,3,4,5,6,7,8];
console.log(arr);

//🎈modify
 arr[4]=23;
console.log(arr);

//🎈push 
arr.push(2345);
console.log(arr);

//🎈 pop

arr.pop();
console.log(arr);

🎈 shift
remove the 1st element of array

arr.shift();
console.log(arr);

🎈 unshift
add the  element in array in the starting at zeroth index
arr.unshift(45);
console.log(arr);
🎈splice
bich me se element ko remove kar deti hai
arr.splice(index,how many element have to remove);
arr.splice(1,2);
console.log(arr);
🎈slice
main array  me koi bhi change nahi aata hai ek new array create ho jata hai
arr.slice(kaha se , kaha tak);

console.log(arr.slice(0,4));

🎈reverse
 let reverse=arr.reverse();
console.log(reverse);
🎈sort
isme ek function banana padhta hai 
🎈🎈Ascending order

let arr =[2,3,5,8];
let sort=arr.sort(function(a,b){
return a-b;
})
console.log(sort);

🎈🎈descending order

 let sort=arr.sort(function(a,b){
return b-a;
})
console.log(sort);

🎈 foreach
isme ek function banana padhta hai 

let arr =[2,3,5,8];
 arr.forEach(function(val){
 console.log(val);
 });

  arr.forEach(function(val){
 console.log(val+4);
 });

🎈map
isme ek function banana padhta hai 
return karna padhta hai
map tab use karna hai jab hame pechle array  ke basis par new array banana ho
array ek har ek element me same value chaliye to ham map ka use kar sakte hai

let arr =[2,3,5,8];
 let m = arr.map(function(val){
return 4;
});

console.log(m);

//return nahi karonge to console par undefined aayenga

let arr =[2,3,5,8,5,43,68,9,4,5,3];
 let m = arr.map(function(val){
  if(val>4) return val ;
});

console.log(m);
🎈filer
isme ek function banana padhta hai 
return karna padhta hai


 let fil=arr.filter(function(val){
  if(val>4)return val;
 });
 console.log(fil);

🎈reduce
isme ek function banana padhta hai 
return karna padhta hai


 
let red=arr.reduce(function(accumulator,val){
return accumulator+val;
},0);
console.log(red);


let arr=["apple","mango","banana"];
arr[1];

arr
(3) ['apple', 'mango', 'banana']
arr[1]
'mango'
arr.push("mango")
4
arr
(4) ['apple', 'mango', 'banana', 'mango']
arr.unshift("pineapple")
5
arr
(5) ['pineapple', 'apple', 'mango', 'banana', 'mango']
arr[3]="kivi"
'kivi'
arr
(5) ['pineapple', 'apple', 'mango', 'kivi', 'mango']
arr.pop();
'mango'
arr
(4) ['pineapple', 'apple', 'mango', 'kivi']
arr
(4) ['pineapple', 'apple', 'mango', 'kivi']
arr.splice(1,0,"banana","orange");

arr
(6) ['pineapple', 'banana', 'orange', 'apple', 'mango', 'kivi']
arr.splice(1,0,"banana","orange")

arr
(8) ['pineapple', 'banana', 'orange', 'banana', 'orange', 'apple', 'mango', 'kivi']




let arr = [1,2,3,4];
let m= arr.map(function(val){
  return val*val;
});
console.log(m);

let arr =[5,12,8,20,3];
let f=arr.filter(function(val){
  if(val>10) return true;
});

console.log(f);


let arr=[10,20,30];
 let red=arr.reduce(function(accumulator,val){
return accumulator+val;
  }, 0);
  console.log(red);

 let arr = [12,15,3,8,20];
  let f=arr.find(function(val){
    return val<10;
  });
  console.log(f);

  let score=[45,60,28,90];
 let scr= score.some(function(s){
return s<35;
 });
   console.log(scr);

   let even=[2,4,6,8,10];
   let eve=even.every(function(e){
return e%2===0;
   });
     console.log(eve);


     let fullName=["harsh ","sharma"];
[firstname,lastname]=fullName;
console.log(firstname);
console.log(lastname);
//🔥 object

 let object ={
  name:"Roshni Rawat",
  class:"CSIT",
  age:21
 };

 console.log(object.age);
 console.log(object.name);
 console.log(object.class);

 for(let key in object){
  console.log(key);
 }
 
 for(let key in object){
  console.log(object[key]);
 }
 
 for(let key in object){
  console.log(key +":",object[key]);
 }
 */

let obj ={
  name:"Roshni",
  age:21,
  isEnrolled:true
};
console.log(obj.name);
console.log(obj.age);
console.log(obj.isEnrolled);
/*
for(let key in obj){
  console.log(key,":"+obj[key]);
}

const user={
"first-name":"roshni",
};

console.log(user["first-name"]);

let key ="age";

const user ={
age:21
};
console.log(user[key]);

const locations ={
city:"Bhopal",
coordinates:{
  lat:23.2,
  lng:77.4
}
};

console.log(locations.coordinates.lat);
let {lat} = locations.coordinates;
console.log(locations.coordinates);


let {city}= locations;
console.log(locations);


let course={
  title:"javaScript",
  duration:"4 weeks"
};

for(let key in course){
console.log(key,":"+course[key]);
}
*/
//practice
//student manager app
//address book with optional chaining
//object flatterner (strech goal)