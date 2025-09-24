let person = {
    name : "Ravin",
    age : 22,
    country : "Indian"
};

for(let key in person) {
    console.log(key + ": " + person[key]);
}