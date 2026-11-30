/*Task: write a function processTickets(customers) that simulates a ticket counter. Customers arrive in order and are served one at a time, first come first served. The function returns an array of strings describing the order in which they were served.

Examples:

processTickets(["Anu", "Ravi", "Meera"])
→ ["Served Anu", "Served Ravi", "Served Meera"]

processTickets(["Sam"])
→ ["Served Sam"]

processTickets([])
→ []

Rules:

Use an array as your queue.
Add customers with push (enqueue) and remove them with shift (dequeue).
Don't just loop over the original array. Put every customer into the queue first, then keep dequeuing until the queue is empty.
Don't use .reverse().

Hint:

Create an empty queue and an empty served array.
Enqueue each customer with queue.push(...).
While the queue is not empty, shift() the front customer and push "Served " + name into served.
Return served. */


/* After completing Try the bonus

Make the function return "Queue is empty" when customers has no one in it. Hint: check customers.length === 0 at the very start and return early. */



function processTickets(customers){

    if(customers.length === 0){
        return "Queue is empty"
    }

    let queue = [];
    let served = [];

    for(let i = 0; i < customers.length; i++){
        queue.push(customers[i])
    }

   while(queue.length > 0){
    const name = queue.shift();
    served.push("Served " + name)
    }

    return served

}

console.log(processTickets(["Anu", "Ravi", "Meera"]));