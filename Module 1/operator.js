// Arithmetic operators  +, - , *, /, %, ++, --
// Assignment operators =, +=, -=, *=, /=, %=
// Comparison operators ==, ===, !=, !==, >, <, >=, <=
// Logical operators &&, ||, !
// Bitwise operators &, |, ^, ~, <<, >>, >>>

const a = 10;
const b = 3;

const sum = a + b; // Addition
console.log(sum); // Output: 13

const divide = a / b; // Division
console.log(divide.toFixed(3)); // Output: 3.333

/***** toFixed() method is used to format
  the number to a specified number of decimal places.
  In this case, we are formatting the result of
  the division to 3 decimal places. *****/
console.log(typeof (divide)); // Output: number

const remainder = a % b; // Modulus
console.log(remainder); // Output: 1

/*** % is the modulus operator, which returns 
   the remainder of a division operation.
   In this case, 10 divided by 3 is 3
   with a remainder of 1, so the output is 1.
 ***/

//  a + b - (c+f) * d / e
// in this expression (javascript), the order of operations is as follows:
// 1. Parentheses
// 2. Multiplication and Division (from left to right)
// 3. Addition and Subtraction (from left to right)

// sum = sum + 5; // Assignment operator 
// sum += 5; // This is a shorthand for the above line


/***  == is the equality operator, which checks 
  if two values are equal,
  but it does not check for type equality. *****/

/***  === is the strict equality operator, which checks 
  if two values are equal and of the same type. ****/


 /***!= is the inequality operator,
   which checks if two values are not equal,
   but it does not check for type equality. ***/

/***  !== is the strict inequality operator,
       which checks if two values are not equal
       and of different types. ***/

/**  < is the less than operator, which checks
     if the value on the left is less than
    the value on the right. ***/


/***  > is the greater than operator, which checks
      if the value on the left is greater
       than the value on the right ***/


/*** <= is the less than or equal to operator,
     which checks if the value on the left is
     less than or equal to the value on the right. ***/


/*** >= is the greater than or equal to operator,
      which checks if the value on the left is
       greater than or equal to the value on the right ***/


const d = a>b; // Greater than
console.log(d); // Output: true

const e = a<b; // Less than
console.log(e); // Output: false

const f = a>=b; // Greater than or equal to
console.log(f); // Output: true

const g = a<=b; // Less than or equal to
console.log(g); // Output: false


// logical operators 

const c= a|b && 10;
console.log(c); // Output: 10

/**This uses the bitwise OR operator (|) 
   and the logical AND operator (&&) **/


const h = a<b && 10; // Logical AND
console.log(h); // Output: false

const i = !(a<b) && 10; // Logical NOT and AND
console.log(i); // Output: 10


/*** here, the logical NOT operator (!) negates
     the result of the comparison a<b, which is false.
     Therefore, !(a<b) evaluates to true, and the logical 
     AND operator (&&) returns the second operand (10) 
     since the first operand is true. ***/
