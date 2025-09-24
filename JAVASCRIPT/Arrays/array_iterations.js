// Array Iterations

let fu = ["apple", "banana", "cherry"];
fu.forEach(fruit => console. log(fruit));

let nums = [1, 2, 3];
let squared = nums.map(num => num * num);
console.log(squared);

let number = [1, 2, 3, 4, 5];
let evenNumbers = number. filter(num => num % 2 === 0);
console.log(evenNumbers);

let numbers = [1, 2, 3, 4];
let sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum);

let arr1 = [1, 2];
let arr2 = [3, 4];
let combined = arr1.concat(arr2);
console.log(combined);

let words = ["Hello", "world"];
let sentence = words. join(" ");
console.log(sentence);