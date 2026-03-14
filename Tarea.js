// qué son las higher-order functions en JS
// Una función de orden superior usa otras funciones para hacer su trabajo.
// Las Higher-Order Functions en JavaScript se aplican en arreglos porque muchos métodos de los arrays reciben una función como parámetro para operar sobre cada elemento.
// Es decir, el arreglo ejecuta una función que tú le pasas para procesar sus datos.
// En lugar de usar un for, el arreglo usa una función callback.

let instrumentos = [
{nombre: "Piano", color: "negro", precio: 40500},
{nombre: "Guitarra", color: "Vino", precio: 4500},
{nombre: "Bajo", color: "Blanco", precio: 5000},
{nombre: "Violin", color: "Cafe", precio: 4800},
{nombre: "Ukulele", color: "Cafe claro", precio: 1000},
{nombre: "Kalimba", color: "transparente", precio: 800}
];

//foreach
// hacer algo con cada elemento del arreglo, pero no crea un nuevo arreglo.
instrumentos.forEach(function(instrumento){
    console.log(instrumento.nombre + " color " + instrumento.color + " con precio de: " + instrumento.precio);
});

//Map
// se usa cuando quieres transformar los datos.
let nombres = instrumentos.map(function(instrumento){
    return instrumento.nombre;
});

console.log(nombres);

//Filter
//sirve para quedarte solo con algunos elementos según una condición.
let preciomenor = instrumentos.filter(function(instrumento){
    return instrumento.precio <= 4500;
});

console.log(preciomenor);

//some
// verificar si al menos un elemento cumple una condición.
let colortransparente = instrumentos.some(function(instrumentos){
    return instrumentos.color == "transparente";
});

console.log(colortransparente);

//sort
// ordenar los elementos.
instrumentos.sort(function(a, b){
    return a.precio - b.precio;
});

console.log(instrumentos);