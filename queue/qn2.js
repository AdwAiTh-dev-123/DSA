/*Task: write a function sumQueue(numbers) that puts all the numbers into a queue, then removes them one by one from the front and returns their sum.

Examples:

sumQueue([1, 2, 3])      → 6
sumQueue([10, 20])       → 30
sumQueue([5])            → 5
sumQueue([])             → 0

Rules:

Use an array as your queue.
Add with push (enqueue) and remove with shift (dequeue).
Put all numbers into the queue first, then dequeue until the queue is empty. */

function sumQueue(numbers){
    let queue = [];

    for(let i = 0; i < numbers.length; i++){
        queue.push(numbers[i])
    }

    let sum = 0;

    while(queue.length > 0){
         sum = sum + queue.shift();
    }

    return sum

   
}

console.log(sumQueue([1,2,3]))