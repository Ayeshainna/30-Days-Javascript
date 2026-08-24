// scope

let age;

function sayAge() {
    age = 25;
}
sayAge();
console.log(age); // Output: 25

// variable age ta royeche global scope e, tai function er bahireo age variable ta access kora jabe.
/**{} er modhye je variable declare kora hoy, sheta local scope e thake.
   ata k functional scope o bola hoy. sheta function er bahire access kora jabe na.
**/