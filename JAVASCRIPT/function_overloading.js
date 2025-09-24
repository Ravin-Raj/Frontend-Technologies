function greet() {
    console.log("Hello");
}

function greet(name) {
    console.log(`Hello! ${name}`);
}

greet();
greet("Ravin");


function add(...args) {
    if (arguments.length === 2) {
        return arguments[0] + arguments[1];
    } else if (arguments.length === 3) {
        return arguments[0] + arguments[1] + arguments[2];
    } else {
        return "Invalid number of arguments.";
    }
}

console.log(add(1, 2));
console.log(add(1, 2, 3));
console.log(add(1));


function describePerson( ... args) {
    if (args.length === 1) {
        let name = args[0];
        return "Name: " + name;
    } else if (args.length === 2) {
        let name = args[0];
        let age = args[1];
        return "Name: " + name + ", Age: " + age;
    } else if (args.length === 3) {
        let name = args[0];
        let age = args[1];
        let city = args[2];
        return "Name: " + name + ", Age: " + age + ", City: " + city;
    } else {
        return "Invalid input";
    }
}

console.log(describePerson("Ravin", 22));
console.log(describePerson("Ravin", 22, "Theni"));
console.log(describePerson("Ravin"));