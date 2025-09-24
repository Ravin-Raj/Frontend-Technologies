class Car {
    constructor(brand, price) {
        this.brand = brand;
        this.price = price;
    }

    //Method
    start(brand, price) {
        console.log(`${brand} car value of ${price} is Started!...`);
    }
}

const car1 = new Car("Tesla", 9500000);
const car2 = new Car("Land Rover", 9000000);

console.log(car1.brand);
console.log(car1.price);
car2.start("Tesla", 9500000);
console.log(car2.brand);
console.log(car2.price);
car2.start("Land Rover", 9000000);