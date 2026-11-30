/*Problem: Palindrome check using a stack

Task: write a function isPalindrome(str) that returns true if the string reads the same forwards and backwards, otherwise false. Use a stack.

Examples:

isPalindrome("racecar")  → true
isPalindrome("hello")    → false
isPalindrome("a")        → true
isPalindrome("")         → true
isPalindrome("abba")     → true
isPalindrome("abca")     → false

Rules:

Use an array as your stack (only push and pop)
Don't use .reverse()
Assume the input is lowercase letters only, with no spaces

Hint:Reverse the string using a stack, then compare the reversed string with the original using ===. */

function isPalindrome(str){
    const stack = [];

    for(let i = 0; i < str.length; i++){
        stack.push(str[i]);
    }

    let reversed = ""

    while(stack.length > 0){
        reversed = reversed + stack.pop()
    }

    if(str === reversed){
        return true
    }
    return false
}

console.log(isPalindrome("racecar"))