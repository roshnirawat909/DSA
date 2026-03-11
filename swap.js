// 1st way
let a = 1;
let b = 2;
let c;
c = a;
a = b;
b = c;

console.log(a);
console.log(b);

//2nd  way
c = 3;
let d = 4;


c = c + d; // c =1+2 =3
d = c - d;// d = 3-2 =1
c = c - d; // c = 3-1 =2

console.log(c);
console.log(d);


// 3rd way 

// through destructure

[a, b] = [b, a];
[c, d] = [d, c];

console.log(a);
console.log(b);
console.log(c);
console.log(d);

//🎈🎈🎈🎈🎈🎈🎈🎈🎈

// we want to print or accces the last digit of any  number 

let e = 4356;

console.log(e % 10);

//we want to remove  the last digit of any  number 

let f = 34569;
console.log(f / 10);
console.log(Math.floor(f / 10));

//we want to remove the last 2 digits of any  number 

console.log(f / 100);
console.log(Math.floor(f / 100));

//we want to remove the last 2 digits of any  number 
console.log(f / 1000);
console.log(Math.floor(f / 1000));

//we want to remove the last 3 digits of any  number 
console.log(f / 10000);
console.log(Math.floor(f / 10000));

//we want to remove the last 4 digits of any  number 
console.log(f / 100000);
console.log(Math.floor(f / 100000));

//🎈🎈🎈🎈🎈🎈🎈🎈🎈

// increment and decrement operator

// pre increment
let  v =10 ;
 w = ++v;
console.log(v);
console.log(w);

//post increment 

let  u =10 ;
 t = u++;
console.log(u);
console.log(t);

// in javaScript  true keyword is taken as 1

let  p = true;//p =1
p++; 

console.log(p); //p=2

// in javaScript  false keyword is taken as 0

let q = false; //q =0
q++;

console.log(q);//q=1

// in javaScript , you cannot use unary operator  on constant value 
// if you use this  the compiler will generate the error 

//let r = 2++;
//console.log(r);

//let  y = 3;

//z = ++(y++); // (y++) = 3
            // ++(y++) = ++(3)  it will generate the  error 

//console.log(z);

//Uncaught SyntaxError: Invalid left-hand side expression in postfix operation (at swap.js:102:9)

// ❌💯➕➖✖️➗🟰mathematical operation ❌💯➕➖✖️➗🟰

//🍨 maths.round
// 🪼if  after the decimal value  greater than or or equal to  5 is occure 
// then the value  is increment by 1
// 🪼 if  after the decimal value  less than  5 is occure 
// then the  before the decimal value  is  accepted

console.log("Math.round")
console.log(Math.round(2.8));
console.log(Math.round(2.5));
console.log(Math.round(2.3));

console.log("Math.ceil")
//Math.ceil
//if you give the decimal value then it will increase the digit 
console.log(Math.ceil(5.1));

console.log("Math.floor")
//Math.floor
//if you give the decimal value then it will remove  the decimal 
console.log(Math.floor(2.3));

console.log("Math.trunc")
//if you give the decimal value then it will remove  the decimal 
console.log(Math.trunc(2.3));

console.log("Math.pow")
//it will take two values  
console.log("2^3");
console.log(Math.pow(2,3));

console.log("Math.sqrt")
//it  tell about the square root

console.log(Math.sqrt(25));

console.log("Math.cqrt")
//it  tell about the cube root

console.log(Math.cbrt(27));

console.log(Math.max(25,34,85));
console.log(Math.min(25,34,85));
//it is used to get the postive value
console.log(Math.abs(-25));
console.log(Math.random());
console.log(Math.random()*10);

//it is used to fix the decimal

let h= 3467.08987776;

console.log(h.toFixed(6));

// if we want to use pi
//Math.PI

