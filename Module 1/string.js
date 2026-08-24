// let দিয়ে একই variable একই scope-এ দ্বিতীয়বার declare করা যায় না।

let firstName = "Ayesha";
let lastName = "Siddika";

let fullName = firstName + lastName;
console.log(fullName); // Output: AyeshaSiddika
let fullNameWithSpace = firstName + " " + lastName;
console.log(fullNameWithSpace); // Output: Ayesha Siddika

// Full name using template literals

let fullNamemy = `${firstName} ${lastName}`;
console.log(fullNamemy); // Output: Ayesha Siddika

// template literals diye nam er modde space add kora jay.
/*** last name er ager $ sign er ager space bariye  komiye 
     first name and last name er modde space add kora jay. ***/


let fullNamemyInna = `${firstName} ${lastName} \nKishoreganj`;
console.log(fullNamemyInna); // Output: Ayesha Siddika Kishoreganj

// \n diye new line add kora jay.

let randomstring = "This is a random \"string\"";
console.log(randomstring); // Output: This is a random "string"

// \ diye string er modde double quote add kora jay.

let randomstring2 = 'This is a random "string"';
console.log(randomstring2); // Output: This is a random "string"

// single quote diye string er modde double quote add kora jay.


let address = "kishoreganj";
console.log(address.toUpperCase()); // Output: KISHOREGANJ

// toUpperCase() diye string ke capital letter e convert kora jay.
// toLowerCase() diye string ke small letter e convert kora jay.
// toUpperCase() and toLowerCase() method er modde kono parameter pass kora jay na.
// toCamelCase() diye string ke camel case e convert kora jay.


console.log(randomstring.includes("string")); // Output: true
// includes() method diye string er modde kono word ache kina check kora jay.

console.log(randomstring.length); // Output: 25 