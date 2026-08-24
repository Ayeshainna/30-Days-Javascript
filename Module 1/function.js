/****functions are reusable blocks of code that 
   can be called and executed when needed. 
   They help in organizing code, reducing redundancy, 
   and improving readability. Functions can take inputs (parameters),
    perform operations, and return outputs (results). ****/



function total(price, quantity){
    const grandTotal = price * quantity;
    return grandTotal;
}

const  spend = total(10, 12);

/**function e price and quantity er sequence anujayi
   value serially pass korte hobe like price er jonno 10 
   and quantity er jonno 12 pass kora hobe*/

/**return value store hbe spend variable e */

const save = 200-spend;

console.log(spend); // Output: 120
console.log(save); // Output: 80


// Function call without return value

function sayHello(name){
    console.log(`Hello ${name}`);
}

sayHello("Ayesha"); // Output: Hello Ayesha

/**ai dhoroner function call e return value nai,
   tader void function bola hoy. karon tader return value nai.
   ai function call e sudhu console e output dekhabe. ***/