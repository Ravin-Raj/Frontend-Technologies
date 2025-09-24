function greet(name) {
    console.log(`Hello, ${name}`);
}

//HOF
function processUser(name, callback) {
    callback(name);
}

processUser("Alice", greet);


//Function Returns Another Function
//HOF
function createMultiplier(x) {
    return function (y) { 
        return y * x;
    }
}

const double = createMultiplier(2); // Returns a function to double numbers
console.log(double(5));

const triple = createMultiplier(3); // Returns a function to triple numbers
console.log(triple(5));