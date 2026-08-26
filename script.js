// Ejercicio #1
let salario = 1500000; 
let salud = salario * 0.04;
let pension = salario * 0.07;
let salarioNeto = salario - (salud + pension);

console.log("Salario base:", salario);
console.log("Descuento salud (4%):", salud);
console.log("Descuento pensión (7%):", pension);
console.log("Salario neto a recibir:", salarioNeto);

// Ejercicio #2
let base = 10;
let altura = 5;
let area = (base * altura) / 2;

console.log("Base:", base);
console.log("Altura:", altura);
console.log("El área del triángulo es:", area);

// Ejercicio #3
let num1 = 20;
let num2 = 6;

let suma = num1 + num2;
let resta = num1 - num2;
let multiplicacion = num1 * num2;
let division = num1 / num2;
let modulo = num1 % num2;

console.log("Suma:", suma);
console.log("Resta:", resta);
console.log("Multiplicación:", multiplicacion);
console.log("División:", division);
console.log("Módulo (residuo):", modulo);

// Ejercicio #4
let horasNormales = 160;
let valorHoraNormal = 10000;
let horasExtras = 10;
let valorHoraExtra = 15000;

let sueldoTotal = (horasNormales * valorHoraNormal) + (horasExtras * valorHoraExtra);

console.log("Sueldo por horas normales:", horasNormales * valorHoraNormal);
console.log("Sueldo por horas extras:", horasExtras * valorHoraExtra);
console.log("Sueldo mensual total:", sueldoTotal);

// Ejercicio #5
let precioSinIva = 50000;
let iva = precioSinIva * 0.19; // IVA del 19%
let totalPagar = precioSinIva + iva;

console.log("Precio del producto sin IVA:", precioSinIva);
console.log("IVA agregado (19%):", iva);
console.log("Total a pagar:", totalPagar);

// Ejercicio #6
let hombres = 15;
let mujeres = 25;
let totalAlumnos = hombres + mujeres;

let porcentajeHombres = (hombres / totalAlumnos) * 100;
let porcentajeMujeres = (mujeres / totalAlumnos) * 100;

console.log("Total de alumnos:", totalAlumnos);
console.log("Porcentaje de hombres:", porcentajeHombres.toFixed(2) + "%");
console.log("Porcentaje de mujeres:", porcentajeMujeres.toFixed(2) + "%");

// Ejercicio #7
let nota1 = 4.2;
let nota2 = 3.8;
let nota3 = 4.5;

let promedio = (nota1 + nota2 + nota3) / 3;

console.log("Nota 1:", nota1);
console.log("Nota 2:", nota2);
console.log("Nota 3:", nota3);
console.log("El promedio final es:", promedio.toFixed(2));