let stack = [ 1,6,-4,-15,5];

let min  = stack[0];

for (let i = 0; i < stack.length; i++) {
    if(stack[i] < min)  {
        min = stack[i];
    }
    
}

console.log(min);
