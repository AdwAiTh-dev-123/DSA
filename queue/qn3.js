/*Problem: Keep only the even numbers
Task: write a function evenNumbers(numbers) that puts all the numbers into a queue, dequeues them one by one, and returns a new array containing only the even numbers, in the same order they arrived.

Examples:

evenNumbers([1, 2, 3, 4, 5, 6])  → [2, 4, 6]
evenNumbers([7, 9, 11])          → []
evenNumbers([8])                 → [8]
evenNumbers([])                  → []
evenNumbers([10, 3, 4, 7, 2])    → [10, 4, 2]

Rules:

Use an array as your queue.
Add with push (enqueue) and remove with shift (dequeue).
Put all numbers into the queue first, then dequeue until the queue is empty.
Don't use .filter().
*/

function evenNumbers(numbers){

    let queue = [];

    for(let i =0; i < numbers.length; i++){
        queue.push(numbers[i])
    }

    let result = []

    while(queue.length > 0){

        let num = queue.shift()
         if(num % 2 === 0){
            result.push(num)
         }
    }

    return result
}

console.log(evenNumbers([1, 2, 3, 4, 5, 6]))