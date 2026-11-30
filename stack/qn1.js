/*Problem: Reverse a string using a stack

Task: write a function reverseString(str) that returns the string reversed, using a stack.

Examples:

reverseString("hello")  → "olleh"
reverseString("abc")    → "cba"
reverseString("")       → ""

Rules:

Use an array as your stack (only push and pop)
Don't use .reverse() or .split("").reverse()

Hint: push every character in order, then pop them all off. Since a stack is LIFO, they come out backwards. */


function reverseString(str){

    const stack = [];

    for(let i = 0; i < str.length; i ++){
        stack.push(str[i]);
    }

    let result = "";
    
    while(stack.length > 0){
        result = result + stack.pop();
    }

    return result

    
}


console.log(reverseString("hello"))