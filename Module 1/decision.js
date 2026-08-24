// if else, switch, ternary operator, logical operators, and nullish coalescing operator


let age =18;

if(age>=18){
    console.log("You are eligible to vote.");
}else{
    console.log("You are not eligible to vote.");
}


let marks = 80;

// if(marks >= 80){
//     console.log("You got an A grade.");
// }else if(marks >= 70){
//     console.log("You got a B grade.");
// }else{
//     console.log("You need to work harder.");
// }
if(marks >= 80 && marks <= 100){
    console.log("You got an A grade."); 
}else if(marks >= 70){
    console.log("You got a B grade.");
}else{
    console.log("You need to work harder.");
}

/****if we use && operator, it will check both conditions 
     and return true only if both conditions are true. 
     If we use || operator, it will return true 
     if at least one of the conditions is true.
****/


switch (marks) {
    case marks>= 80:
        console.log("You got an A grade.");
        break;
    case marks>= 70:
        console.log("You got a B grade.");
        break;
    default:
        console.log("You need to work harder.");
}

/***key te always true or false value thakbe, 
    jodi true hoy tahole case ta run hobe,
    jodi false hoy tahole case ta run hobe na. ***/

// and case value te rakhbo condition ta mainly
// default case ta use korbo jodi kono case match na kore tahole default case ta run hobe.



// ternary operator (condition ? true case : false case;)

age >= 18 ? console.log("You are eligible to vote.") : console.log("You are not eligible to vote.");
