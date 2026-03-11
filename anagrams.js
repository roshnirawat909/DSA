/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
    
  
  let obj  = {} ;

  for(let str of strs ){
     let key = str.split("").sort().join("");

     if( !obj[key]){
        obj[key ] =  [];
        obj[key].push(str);
     }

     return Object.values(obj);

  }

    }


//   Step-by-step:
//- str.split('')
//Turns the string into an array of characters.
//Example: "eat" → ["e","a","t"]
//- .sort()
//Sorts the array alphabetically.
//Example: ["e","a","t"] → ["a","e","t"]
//- .join('')
//Joins the sorted array back into a string.
//Example: ["a","e","t"] → "aet"
//So "eat", "tea", and "ate" all produce the same key "aet". That’s why they get grouped together.


        


// anagrams are words that have the same characters but in different order.

// example: "eat", "tea", and "tan" are anagrams of each other, while "nat" is not an anagram of "tan".