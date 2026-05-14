//defino variable const invoco palabra reservada de node REQUIRE Y LA RUTA donde se encuentra nuestros modulos
const calculadora = require("./2-calculadora")

console.log(`Suma de dos numeros: ${calculadora.suma(5,8)}`);
console.log(`Resta de dos numeros: ${calculadora.resta(12,8)}`);
