//Crear un programa que reciba dos argumentos y me genere el nro aleatorio entre esos dos valores, si no me pasan los argumentos entonces por defecto usare el valor del 1 al 100.

const argumentos = process.argv;

const args = argumentos.slice(2)

console.log(argumentos);
console.log(args);


let min = 1;

let max = 100;

if (args.length === 2) {
    const minParse = parseInt(args[0]);
    const maxParse = parseInt(args[1]);

    if (!isNaN(minParse) && !isNaN(maxParse) && minParse < maxParse) {
        min = minParse;
        max = maxParse;
    } else {
        console.log("Rango invalido. Usaremos los datos por defecto min=1 y max=100");
    }
}

const aleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(`El numero aleatorio entre ${min} y ${max} es: ${aleatorio}`);

