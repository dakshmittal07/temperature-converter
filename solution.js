function celsiusToFahrenheit(val){
    return (val * 9/5) + 32;
};

function fahrenheitToCelsius(val){
    return ((val-32) * 5)/9;
};
function formatTemperature(val,x){
    return `${val} ${x}`
}
const fahrenheit = celsiusToFahrenheit(25);
console.log(formatTemperature(fahrenheit, 'F'));
const celsius = fahrenheitToCelsius(68);
console.log(formatTemperature(celsius, 'C'));
const freezingFahrenheit = celsiusToFahrenheit(0);
console.log(formatTemperature(freezingFahrenheit, 'F'));
const freezingCelsius = fahrenheitToCelsius(32);
console.log(formatTemperature(freezingCelsius, 'C'));