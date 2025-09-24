//Global Scope
let globalvar = "I'm Global";

function outerFunction() {
    //Local Scope
    let outervar = "I'm Outer Variable";

    function innerFunction() {
        //Block Scope
        let innervar = "I'm Inner Variable";
        console.log("Inner Loop");
        console.log(globalvar);
        console.log(outervar);
        console.log(innervar);
        console.log("----------------");
    }
    innerFunction();
    console.log("Mid Loop");
    console.log(globalvar);
    console.log(outervar);
    // console.log(innervar);
    console.log("----------------");
}
outerFunction();
console.log("Outer Loop");
console.log(globalvar);
// console.log(outervar);
// console.log(innervar);
console.log("----------------");