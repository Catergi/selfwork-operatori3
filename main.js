// Chiedo due numeri all'utente (prompt() ritorna sempre stringhe. Converto stringhe in numeri con Number())

let num1 = Number(prompt("Inserisci il primo numero"));
let num2 = Number(prompt("Inserisci il secondo numero"));

// Calcoli sui due numeri

let somma = num1 + num2;
let sottrazione = num1 - num2;
let moltiplicazione = num1 * num2;
let divisione = num1 / num2;
let potenza = num1 ** num2;

// Stampo i risultati in console

console.log(`Primo numero: ${num1}`);
console.log(`Secondo numero: ${num2}`);
console.log(somma);
console.log(sottrazione);
console.log(moltiplicazione);
console.log(divisione);
console.log(potenza);

// Stampo la frase in console

console.log(`Con i numeri da te scelti ${num1} e ${num2}, i risultati delle operazioni sono: somma: ${somma}, sottrazione: ${sottrazione}, moltiplicazione: ${moltiplicazione}, divisione: ${divisione}, potenza: ${potenza}`);