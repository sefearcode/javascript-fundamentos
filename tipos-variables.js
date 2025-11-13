console.log("=== VAR, LET Y CONST ===");

// 1. Contexto Global
var globalVar = "Soy var global";
let globalLet = "Soy let global";
const globalConst = "Soy const global";

console.log(globalVar);   // visible
console.log(globalLet);   // visible
console.log(globalConst); // visible

// En Node.js solo var se pega al objeto global (en navegador sería window)
console.log(globalThis.globalVar);   // aparece
console.log(globalThis.globalLet);   // undefined
console.log(globalThis.globalConst); // undefined


// 2. Scope de función
function probarScope() {
  var funcionVar = "Soy var dentro de una función";
  let funcionLet = "Soy let dentro de una función";
  const funcionConst = "Soy const dentro de una función";

  console.log("\n--- Dentro de la función ---");
  console.log(funcionVar);
  console.log(funcionLet);
  console.log(funcionConst);
}

probarScope();

// fuera de la función no existen
// console.log(funcionVar);   // ReferenceError
// console.log(funcionLet);   // ReferenceError
// console.log(funcionConst); // ReferenceError


// 3. Scope de bloque
{
  var bloqueVar = "Soy var en bloque";
  let bloqueLet = "Soy let en bloque";
  const bloqueConst = "Soy const en bloque";

  console.log("\n--- Dentro del bloque ---");
  console.log(bloqueVar);
  console.log(bloqueLet);
  console.log(bloqueConst);
}

console.log("\n--- Fuera del bloque ---");
console.log(bloqueVar);   // visible (var no respeta el bloque)
// console.log(bloqueLet); // ReferenceError
// console.log(bloqueConst); // ReferenceError


// 4. Hoisting y TDZ
console.log("\n=== HOISTING Y TDZ ===");

console.log(variableVar); // undefined (por el hoisting)
// console.log(variableLet); // ReferenceError (TDZ)
// console.log(variableConst); // ReferenceError (TDZ)

var variableVar = "Inicializada var";
let variableLet = "Inicializada let";
const variableConst = "Inicializada const";

console.log(variableVar);   // "Inicializada var"
console.log(variableLet);   // "Inicializada let"
console.log(variableConst); // "Inicializada const"


// 5. Redeclaración y reasignación
console.log("\n=== REDECLARACIÓN Y REASIGNACIÓN ===");

// var -> se puede redeclarar y reasignar (poco recomendable)
var x = 10;
var x = 20;
console.log("var x:", x); // 20

// let -> no se puede redeclarar, pero sí reasignar
let y = 10;
// let y = 20; // error
y = 30;
console.log("let y:", y); // 30

// const -> ni redeclarar ni reasignar
const z = 10;
// const z = 20; // error
// z = 30; // error
console.log("const z:", z); // 10

console.log("\n✅ Listo! Ejercicio completado 😁");
