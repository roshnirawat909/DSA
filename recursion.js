
/*function sum(n) {
    if (n === 1) return  n;//base condition
   return n + sum(n-1);
}

console.log(sum(5)); //15*/

/*function fact(val) {
    if(val === 1) return n;
    return val * fact(val-1);
}

console.log(fact(5)); //120*/

// fibonici series

/*let a =10;

let fir = 0;
let sec = 1;
process.stdout.write(fir+" "+sec+" ");

for(let i=1 ; i<=a-2;i++){
    let third = fir + sec;
    fir = sec ;
    sec = third ;
    process.stdout.write(third+" ");
}*/

 /*function fiboTerm(n,fir,sec){
if(n===0)return ;
let third  = fir + sec;
process.stdout.write(third+" ");
fiboTerm(n-1,sec,third);

}

let n = 10 ;
process.stdout.write(0+" "+1+" ");
fiboTerm(n-2,0,1);
*/

/*function fibo(n){
if(n==0 || n==1) return n;
return fibo(n-1)+fibo(n-2);
}

let n  = 6;

console.log(fibo(n));*/

/*let a =20 ;
let b= 32 ;

while (a!==b) {
if(a>b){
    a = a-b;
}else{
    b = b-a;
} 
}

console.log(a);*/

/*function HCF(a,b){
if(a===b) return  a;
if(a>b){
  return   HCF( a-b ,b);
}else{
  
return HCF( a,b-a);
}

}
console.log(HCF(20,30));*/

/*function abc(a,b){
    if(b === 0 ) return a;
    return abc(b,a%b);
}

console.log(abc(20,30)); //10*/

/*let n = 100;
for (let i = 0; i <= (Math.floor(Math.sqrt(n))); i++) {
    if(n%i ===0){
        process.stdout.write(i+" ");
    }
}

for (let i = (Math.floor(Math.sqrt(n))); i >= 0; i--) {
    if(n%i ===0){
        if(n/i !== i){
        process.stdout.write( " " + n/i+" ");
        }
    }
}*/

/*let n = 100 ;

let arr = new Array(n+1).fill(true);
for (let i = 2; i <Math.floor( Math.sqrt(n)); i++) {
  
    if(arr[i]) {
for (let j = i*i; j <=n ; j+=i) {
    
    arr[j]= false;
}
    }
}
 console.log( "prime number");
 
for (let i = 2; i < arr.length; i++) {
    if(arr[i]){
    process.stdout.write(i+" ");
    }
}*/

/*function temp(x,n){
    if(n===0)return 1;
    let ans = power(x,n);
   return (n<0)?1/ans :ans;
}

function power(x,n){
     if(n===0)return 1;
    let ans = power(x,parseInt(n/2));
    if(n%2 === 0){
        return ans *ans;
    }else{
        return ans* ans *x;
    }
}

console.log(power(2,4));

*/

