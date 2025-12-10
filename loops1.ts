//Filter
const numbers: number[] = [10, 13, 20, 25, 38, 35, 40];
function filterGreaterThan25() {
//    numbers.filter (let numbers.filter ; numbers => 25; numbers++)
   numbers.filter((number) => number >= 25)
}
console.log (filterGreaterThan25())

function divisible() {
 numbers.filter((numbers) => numbers % 5)
    console.log (divisible())

}

// Transform
function squarredNumber() {
   numbers.map ((number) => number * number);
   console.log (squarredNumber())
}

function multipliedNumber() {
    numbers.map ((number) => number * 2 );
    console.log (multipliedNumber());
}