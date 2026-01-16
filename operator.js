const sum = 5+3;
console.log(sum)


const diff = 6-3-2;
console.log(diff)

const mul =  6*3;
console.log(mul)

const div = 8/2;
 console.log(div)





 // Ternary Operator

const age = 25;
const status = age >= 18 ? "Adult" : "Minor";
console.log(status);
 

// Comma Operator
let n1,n2
const res = (n1 = 1, n2 = 2, n1+n2);
console.log(res);


//Object Call
const obj = {

    name: "Aman",
    address: {city:"Vadodara",PinCode: 390019}

}

console.log(obj.address)
console.log(obj.address?.PinCode)