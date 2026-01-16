function greet(Mood){
    console.log(Mood)
}

greet("Good Morning! Have a great day")




function num(a = 10){
    console.log(a)
}
num()
num(20)


// Opertations

function add(a,b){
    return a+b;
}

let result = add(10,30);
console.log("Result: "+result)


// Anonymous Function

let name = function(){
    return "Hi";
}

console.log(name());



// Arrow Function

const age_status = age => {
    if(age>=18){
        console.log("Adult")
    }
    else{
        console.log("Minor")
    }
}

age_status(17.9)

// short arrow Function
const opt = (n,m) => n+m;
 
console.log(opt(10,20)) 