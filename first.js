console.log("Hello World");
console.log("This is the first.js file.");

//JavaScript is a single-threaded language that executes one task at a time.
console.log("-------------------------var------------------------------")

var a = 10;
console.log(a);
var a = 30; // redeclaration is allowed
console.log(a);
a = 50; // reassignment
console.log(a);
// var is function-scoped and can be redeclared and reassigned.

console.log("-------------------------let------------------------------")

let c = 20;
console.log(c);
c = "This is a string"; // redeclaration is not allowed but reassignment is allowed
console.log(c);

console.log("-----------------------------const--------------------------------")

const d = 40;
console.log(d);
// d = 60; // reassignment is not allowed and redeclaration is not allowed
// const e; // declaration without initialization is not allowed        


let sym = Symbol('unique');
console.log(sym);
