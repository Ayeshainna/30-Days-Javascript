// falsy value false 0 "" " "null" undefined NaN


// let age = 25;
// if (age) {
//     console.log("Age is exists."); // Output: Age is exists.
// }
let age = 0;
if (age) {
    console.log("Age is exists."); // Output: Age is exists.
} else {
    console.log("Age is not exists."); // Output: Age is not exists.
}


// falsy value diye mainly bujhai value 0 mane kicu nai, empty string mane kicu nai, null mane kicu nai, undefined mane kicu nai, NaN mane kicu nai.


console.log(age*"hello"); // Output: NaN

console.log(typeof NaN); // Output: number
console.log(typeof null); // Output: object