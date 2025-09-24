// Higher Order Function (Waiter)
function waiter(orderCallback) {
    console.log("Waiter: Welcome to the restaurant!");
    console.log("Waiter: Taking your order...");
    
    // Execute the callback (the customer's order)
    orderCallback();
    console.log("Waiter: Order is being processed and served!");
}

// Callback functions (Customer orders)
function orderPizza() {
    console.log("Customer: I would like a Pizza, Pizza Ready!");
}
function orderPasta() {
    console.log("Customer: I would like a Pasta, Pasta Ready!");
}
function orderCoffee() {
    console.log("Customer: I would like a Coffee, Coffee Ready!");
}

// Use HOF with different callbacks
waiter(orderPizza);
console.log(" ---- ");
waiter(orderPasta);
console.log(" ---- ");
waiter(orderCoffee);
