//let, var, const
//Global Scope
let x = 12;
var y = 5;
const z = 10;

//Local Scope
//Block Scope
{
    let a = 4;
    let b = 6;

    console.log(a);
    console.log(b);
}

//Function Scope
function age() {
    const d = 8;
    console.log(d);

}
console.log(z);
console.log(x);
console.log(y);

//Arrays
const myNum = [12, 67, 98, 100];
const myNames = ["Newton", "Boy", "cow"];

myNum.push(78);
myNum.shift(12);
myNum.reverse();
console.log(myNum);

myNames.unshift("David");
console.log(myNames);

console.log(myNames.includes("cow"));

