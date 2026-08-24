const weight= process.argv[2];
const height= process.argv[3];

function calculateBMI(weight, height) {
    const bmi = weight /(height * height);
    return bmi;
}

const bmi = calculateBMI(weight, height);
console.log(`Your BMI is:${bmi}`);
if(bmi < 18.5){
    console.log("You are Underweight");
}
else if(bmi >= 18.5 && bmi < 24.9){
    console.log("You are Fit");
}
else if(bmi >= 25 && bmi < 29.9){
    console.log("You are Overweight");
}
else{
    console.log("You are Obese");
}


const weightA = process.argv[2];
const heightA = process.argv[3];

const calculateBMI = (weightA, heightA) => weightA / (heightA * heightA);
const bmiA = calculateBMI(weightA, heightA);

console.log(`Your BMI is: ${bmiA}`);

if (bmiA < 18.5) {
    console.log("You are Underweight");
    } 
    else if (bmiA >= 18.5 && bmiA < 24.9) {
        console.log("You are Fit");
    }
    else if (bmiA >= 25 && bmiA < 29.9) {
        console.log("You are Overweight");
    }
    else {
        console.log("You are Obese");
    }