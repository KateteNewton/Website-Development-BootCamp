//Loops
//For Loop


for(let i=0; i<=5; i++){
    console.log(i)
}

//while
let x = 20
while (x < 25){
    console.log(x)
    x++;
}

//Do while
let y=16;
do {
    console.log(y);
    y++;
} while(y <= 15);

//Functions and Methods
//Method
console.log(Math.random());

//Functions

let num1 = 0;
let num2 = 0;
function addSum(num1, num2){
    let sum = num1 + num2
    return sum;
}

console.log(addSum(21, 22));

//arrow function
const substract = (num3, num4) => {
    return differ = num3 - num4;
};

console.log(substract(30, 28));