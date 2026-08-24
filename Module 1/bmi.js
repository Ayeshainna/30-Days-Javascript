// input from terminal

const weight = process.argv[2];
const height = process.argv[3];

function calculateBMI(weight, height) {
    const bmi = weight / (height * height);
    return bmi;
}

console.log(calculateBMI(weight, height));

/** process.argv[2] and process.argv[3] are arrays that contain 
    the command-line arguments passed to the Node.js script. 
    process.argv[0] is the path to the Node.js executable, 
    process.argv[1] is the path to the JavaScript file being executed, and 
    process.argv[2] and process.argv[3] are the first and second command-line arguments, respectively. **/





/**bmi er upor depend kore bmi koto hole take underweight,fit,overweight. either the person is underweight or fit or overweight */




/*****************alt+Z use kore boro lone k vengle choto choto kora jai .like lomba line seta paragraph er moto kore asbe **************/