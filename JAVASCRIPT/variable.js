var a = 10; // an older way of declaring variable
const b = 20; //constant that cannot be reassigned
let c = a + b; // variable that can be change later

console.log(c);

b = c;

c = a + b;

console.log(c);