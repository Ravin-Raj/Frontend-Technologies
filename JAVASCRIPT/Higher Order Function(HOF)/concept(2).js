function x() {
    let a = 30;
    function y() {
        console.log(a);
    }
    return y;
}

let res = x();
console.log(res());
res();