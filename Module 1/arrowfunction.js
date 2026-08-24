// function total(price, quantity){
//     const grandTotal = price * quantity;
//     return grandTotal;
// }


// () holo parameter newar jaiga, ar => holo function er body.

const total = (price, quantity) => {
    const grandTotal = price * quantity;
    return grandTotal;
}

const spend = total(10, 12);

console.log(spend); // Output: 120

// one line arrow function

const total2 = (price, quantity) => price * quantity;

const spend2 = total2(14, 12);
console.log(spend2); // Output: 168

/** arrow function er advantage: shorter syntax, implicit return */
/** one line arrow function automatically returns the result */
