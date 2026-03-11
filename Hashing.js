// 🎈  what is hashing 

// hashing is process or techinque  which is used to convert any value into unique size code(hash code ) 
// with the help of it we can access the data quickly and also store the data quickly

// 🎈why  we need hashing 

// because the hashing will imporve the algorithm complexity (average o(1))

//🎈 which type of data struchure use hashing 

// object 
// map
//set

//🎈 set 

// it is linear data structure which store the unique data 

// decleartion 

/*let set = new Set();

// insertion
//method

set.add(1);
set.add(2);
set.add(5);
set.add(3);
set.add(6);

console.log(set);
//Set(5) { 1, 2, 5, 3, 6 }

// iteration 

for (let a of set) {
 
   console.log(a);
   //1
   //2
   //5
   //3
   //6
   
}



//deletion 
//method

set.delete(3);

console.log(set);
//Set(4) { 1, 2, 5, 6 }

// size of set 
//property

console.log(set.size); //4

// to find any value 
// when we have to check the value is present in the set or not 

console.log(set.has(2)); //true
console.log(set.has(3)); //false

*/


/* //🎈 find the unique elment 
let arr =[1,4,6,1,8,4,1,1,6];
let set = new Set();

for (let i = 0; i < arr.length; i++) {
    if(set.has(arr[i])){
        set.delete(arr[i]);
    }else{
         set.add(arr[i]);
    }
    
}

console.log(set); //Set(1) { 8 }
*/

// 🎈 remove the duplicate

/*let arr =[1,4,6,1,8,4,1,1,6];
let set = new Set(arr);
console.log(set);*/ //Set(4) { 1, 4, 6, 8 }


/*let sentence = "qwertyuiopasdfhjklzxcvbnmqfgvbsbnqhbs";

let set = new Set(sentence);

console.log(set);
console.log(set.size);*/

/*function p(sentence) {

     sentence = "qwertyuiopasdfhjklzxcvbnmqfgvbsbnqhbs";

    let set = new Set(sentence);

    if (set.size === 26) return true;
    else return false;
}
console.log(p("qwertyuiopasdfhjklzxcvbnmqfgvbsbnqhbs"));


*/


 
 







