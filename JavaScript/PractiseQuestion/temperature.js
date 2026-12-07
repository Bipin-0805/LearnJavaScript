 /* Showing the temperature */ 
const prompt = require("prompt-sync")();

function temp(t){
    const fT = (t*9/5)+32;
    return (fT + " ℉")

}


let tempCelcius = Number(prompt("Enter the temperature in Celcius : "));

let passedString = Number(prompt(`Select the scale in which you want to see the temperature :
    1. Fehrenheit
    2. Kelvin
    3. Celcius : \n`))


if(passedString === 1){
        let result = temp(tempCelcius);
        console.log(result);
    }
    else if(passedString === 2){

        console.log("this is in Kelvin")
    }
    else{

        console.log(tempCelcius+" ℃")

    }
