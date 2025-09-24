class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    
    display() {
        console.log(`${this.name} costs $${this.price}.`);
    }
}

class Book extends Product {
    constructor(name, price, author) {
        super(name, price);
        this.author = author;
    }
    
    display() {
        super.display();
        console.log(`Written by ${this. author}.`);
    }
}

const product = new Product("Bike", 120000);
product.display();

const book = new Book("Harry Potter", 2500, "J.K.Rowling");
book.display();