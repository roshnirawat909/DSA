//🍎method 
//let r = "roshni";
// 1️⃣concat()
//console.log(r.concat("","rawat")); // roshni rawat

// 2️⃣charAt()
// we find out the index of char 
//console.log(r.charAt(2)); //s

// 3️⃣charCodeAt()
//ASKY value 
//console.log(r.charCodeAt(4));//110

/*let rev ="";
for (let i = r.length; i >=0; i--) {
    rev = rev + r.charAt(i);
}
console.log(rev);//inhsor*/

/*let string = prompt("Enter the string ");
let i = 0;
let j = string.length - 1;
let isPallindrome = true;

while (i<j) {
    if (string.charAt[i] === string.charAt[j]) {
        i++;
        j--;
    }
    else {
        isPallindrome = false;
        break;
    }
 
if (isPallindrome) {
    console.log(`The string "${string}" is a pallindrome.`);
} else {
    console.log(`The string "${string}" is not a pallindrome.`);
}

}*/

/*let string = prompt("Enter the string ");
console.log(string);
let toggle ="";

for (let i = 0; i < string.length-1; i++) {
  let ch = string.charCodeAt(i);
    if(ch>= 66 && ch <= 90){
        toggle += String.fromCharCode(ch+32);
    }
    else if (ch>= 97 && ch <= 122){
        toggle += String.fromCharCode(ch-32);
    }
    
}

console.log(toggle);*/


