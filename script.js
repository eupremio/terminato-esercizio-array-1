// !descrizione! //
// Ho creato un array di numeri casuali e ho utilizzato il metodo sort()
// per ordinarli prima in modo crescente e poi in modo decrescente.
// Poiché sort() modifica l'array originale, tutte le variabili fanno 
// riferimento allo stesso array; quindi nei console.log finali
// viene mostrato sempre l'array ordinato in modo decrescente.

// let numbers = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4, 12, 25]
// console.log("numeri casuali",  numbers );

// let increasingNumbers = numbers.sort((a, b) => a - b)
// console.log("numeri crescenti", increasingNumbers );

// let descendingNumbers = numbers.sort((a,b) => b - a)
// console.log("numeri decrescenti", descendingNumbers );

// console.log( numbers );
// console.log( increasingNumbers );
// console.log( descendingNumbers );

// !descrizione! // 
//ho creato anche questa versione se non volessi modificare l`array originale
let numbers = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4, 12, 25]
console.log("numeri casuali",  numbers );

let increasingNumbers = numbers.slice().sort((a, b) => a - b)
console.log("numeri crescenti", increasingNumbers );

let descendingNumbers = numbers.slice().sort((a,b) => b - a)
console.log("numeri decrescenti", descendingNumbers );

console.log("casuali", numbers );
console.log("crescenti", increasingNumbers );
console.log("decrescenti", descendingNumbers );