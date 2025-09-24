class Details {
    constructor(name, age, country) {
        this.name = name;
        this.age = age;
        this.country = country
    }
}

const person1 = new Details("Ravin Raj", 22, "India"); //Objects
const person2 = new Details("Steve Roger", 125, "America");

console.log("Name:", person1.name, "\nAge:", person1.age, "\nCountry:" , person1.country);

console.log("Name:", person2.name, "\nAge:", person2.age, "\nCountry:" , person2.country);