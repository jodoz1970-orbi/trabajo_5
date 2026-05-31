// Ejercicio N°1

//Mostrar la secuencia de Fibonacci entre 0 y 1000, indicando cuáles son pares e impares.

// Función base que genera la secuencia hasta un valor limite dado

function generarFibonacciHasta(limite) {
  let serie = [0, 1];
  let siguiente = 1;

  while (siguiente <= limite) {
    serie.push(siguiente);

    // El siguiente número es la suma de los dos últimos del arreglo

    siguiente = serie[serie.length - 1] + serie[serie.length - 2];
  }
  return serie;
}

const fibonacciHasta1000 = generarFibonacciHasta(1000);


// a. Entre los números 0 y 1000.

console.log("a. Secuencia completa:", fibonacciHasta1000);


// b. Mostrar números pares entre 0 y 1000.

const pares = fibonacciHasta1000.filter(num => num % 2 === 0);
console.log("b. Números pares:", pares);


// c. Mostrar números impares entre 0 y 1000.

const impares = fibonacciHasta1000.filter(num => num % 2 !== 0);
console.log("c. Números impares:", impares);



// Ejercicio N°2

// Dado el siguiente arreglo de nombres de Pokémon:
const pokemon =
[
 'Pikachu',
 'Charmander',
 'Bulbasaur',
 'Squirtle'
];

// Mostrar el nombre de cada Pokémon en mayúscula.

const pokemonMayuscula = pokemon.map( pokemon => pokemon.toUpperCase());
console.log("Pokémon en mayúscula:", pokemonMayuscula);


// Ejercicio N°3

// Mostrar los pokemones tipo fuego.

const pokemones = [

 {
 nombre: 'Pikachu',
 tipo: 'Electrico'
 },
 {
 nombre: 'Charmander',
 tipo: 'Fuego',
 },
 {
 nombre: 'Bulbasaur',
 tipo: 'Planta'
 },
 {
 nombre: 'Squirtle',
 tipo: 'Agua'
 },
 {
 nombre: 'Charmeleon',
 tipo: 'Fuego'
 },
 {
 nombre: 'Weedle',
 tipo: 'bicho'
 },
 {
 nombre: 'Charizard',
 tipo: 'Fuego'
 }
]
 
const pokemonFuego = pokemones.filter(p => p.tipo === 'Fuego');
console.log("Pokémon tipo fuego:", pokemonFuego);