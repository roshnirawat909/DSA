//🎈 what is map 

// map is work like object 
// it works on the bases of key value-pair 
// it is used when the  two or more key has   same 
//like  name            sem
//       Roshni          5th
//       Gamini           5th
//        Sahil           5th
//         Shivpal        5th


const map = new Map();

// Add entries
map.set("Roshni", "5th");
map.set("Gamini", "5th");
map.set("Sahil", "5th");
map.set("Shivpal", "5th");

console.log(map);

//Map(4) {
//  'Roshni' => '5th',
//  'Gamini' => '5th',
//  'Sahil' => '5th',
//  'Shivpal' => '5th'
//}

// Access a value
console.log(map.get("Roshni")); // Output: "5th"

// Check if a key exists
console.log(map.has("Sahil")); // true

// Loop through the map
for (let [name, sem] of map) {
    console.log(`${name} is in ${sem} semester`);
}

true
//Roshni is in 5th semester
//Gamini is in 5th semester
//Sahil is in 5th semester
//Shivpal is in 5th semester

//key
for (let key of map.keys()) {
    console.log(key);
}

//Roshni
//Gamini
//Sahil
//Shivpal

//value

for (let value of map.values()) {
    console.log(value);
}
//5th
//5th
//5th
//5th

// value can be duplicate but the key can not be duplicate 
// this will not consider

//like                 sem                     name           
//                      5th                  Roshni         
//                      5th                  Gamini          
//                      5th                   Sahil          
//                      5th                    Shivpal            

const myMap = new Map();

// Add key-value pairs
myMap.set('name', 'Roshni');
myMap.set('age', 25);
myMap.set(true, 'Boolean key');

// Get values
console.log(myMap.get('name')); // Roshni

// Check existence
console.log(myMap.has('age')); // true

// Size of the map
console.log(myMap.size); // 3

// Iterate over entries
for (const [key, value] of myMap) {
    console.log(`${key} => ${value}`);
}//name => Roshni
//age => 25
//true => Boolean key


let arr = [1, 5, 8, 9, 7, 5, 2, 1, 3, 4, 8, 5];
let map1 = new Map();

for (let i = 0; i < arr.length; i++) {
   /* if (map1.has(arr[i])) {
        map1.set(arr[i], map1.get(arr[i]) + 1);
    } else {
        map1.set(arr[i], 1);
    }*/

     map1.set(arr[i],( map1.get(arr[i]) || 0 ) + 1);

}

console.log(map1);

//Map(8) {
//  1 => 2,
//  5 => 3,
//  8 => 2,
//  9 => 1,
//  7 => 1,
//  2 => 1,
//  3 => 1,
//  4 => 1
//}


