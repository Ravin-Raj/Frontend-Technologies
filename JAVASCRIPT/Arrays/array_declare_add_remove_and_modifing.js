// Declaring Array

let name = ["Ravin", "Jerry", "Tom"];
console.log(name[0]);

// Adding Array

let numbers = [1, 2, 3];
numbers.push(4); // Adds 4 to the end
console.log(numbers);

let number = [1, 2, 3];
number.unshift(0); // Adds 0 at the beginning
console.log(number);

// Removing Array

let fruit= ["apple", "banana", "cherry"];
fruit.pop(); // Removes "cherry"
console.log(fruit);

let fruits = ["apple", "banana", "cherry"];
fruits.shift(); // Removes "apple"
console.log(fruits);

// Modifing Array

let colors = ["red", "green", "blue"];
console.log(colors[1]);

let color = ["red", "green", "yellow", "pink"];
color.splice(1, 2, "Blue");
console.log(color);

let num = [1, 2, 3, 4, 5];
let part = num.slice(1, 3); // Extracts from index 1 to index 3 (exclusive)
console.log(part);
