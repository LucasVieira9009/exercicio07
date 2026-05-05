const readline = require("readline-sync")

let número = readline.question("Digite um número para saber a sua tabuada de 0 a 10: ")

for(let i = 1; i <= 10; i++){
console.log(`${número} x ${i} = ${i * número}`)
}
