/*Problem: Reverse the order of words using a stack

Task: write a function reverseWords(sentence) that reverses the order of the words in a sentence, but keeps each word itself unchanged. Use a stack.

Examples:

reverseWords("hello world")           → "world hello"
reverseWords("I love coding")         → "coding love I"
reverseWords("stack")                 → "stack"
reverseWords("one two three four")    → "four three two one"

Rules:

Use an array as your stack (only push and pop)
Don't use .reverse()
Assume words are separated by a single space, with no extra spaces at the start or end

Hint:

Use sentence.split(" ") to break the sentence into an array of words.
Push each word onto the stack.
Pop the words one by one and join them back together with spaces. */


function reverseWords(sentence){
    let stack = [];
    let words = sentence.split(' ');

    for(let i = 0; i < words.length; i++){
        stack.push(words[i])
    }
    let result = "";

    while(stack.length > 0){
        result = result + stack.pop()

        if(stack.length > 0){
            result = result + " ";
        }
    }
    

    return result
}

console.log(reverseWords("Hello how are you"))