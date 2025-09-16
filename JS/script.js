//Clase 1
let persona = {
    nombre: "Juan",
    edad: 10,
    altura: 1.92,
    casado: false,
    sueldo: 1000000
};

//Clase 1
document.write(
    `Nombre: ${persona.nombre}<br>` +
    `Edad: ${persona.edad}<br>` +
    `Altura: ${persona.altura} m<br>` +
    `Casado: ${persona.casado ? "Sí" : "No"}<br>` +
    'Sueldo: $' + persona.sueldo.toLocaleString() + '<br>'
);

//Ejercicio
let nombre;
let edad;
let num1;
let num2;

nombre = prompt("Ingrese su nombre");
edad = prompt("Ingrese su edad");
num1 = parseInt(prompt("Ingrese un numero"));
num2 = parseInt(prompt("Ingrese otro numero"));

document.write(
    `Hola ${nombre}<br>` +
    `Tienes ${edad} años` +
    `<br>La suma de ${num1} + ${num2} es ${num1 + num2}` +
    `<br>El producto de ${num1} * ${num2} es ${num1 * num2}`
);

//Ejercicio 1
let longitud = parseInt(prompt("Ingrese la longitud de un cuadrado"));
let perimetro = 4 * longitud;
document.write(`<br>El perímetro de un cuadrado de longitud ${longitud} es ${perimetro}`);

let num3;
let num4;
let num5;
let num6;

//Ejercicio 2
num3 = parseInt(prompt("Ingrese un número"));
num4 = parseInt(prompt("Ingrese otro número"));
num5 = parseInt(prompt("Ingrese un número"));
num6 = parseInt(prompt("Ingrese otro número"));

let suma = num3 + num4;
let producto = num5 * num6;

document.write(`<br>La suma de ${num3} + ${num4} es ${suma}`);
document.write(`<br>El producto de ${num5} * ${num6} es ${producto}`);

//Ejercicio 3
let num7;
let num8;
let num9;
let num10;

num7 = parseInt(prompt("Ingrese un número"));
num8 = parseInt(prompt("Ingrese otro número"));
num9 = parseInt(prompt("Ingrese un número"));
num10 = parseInt(prompt("Ingrese otro número"));

let suma2 = num7 + num8 + num9 + num10;
let producto2 = num7 * num8 * num9 * num10;

document.write(`<br>La suma de ${num7} + ${num8} + ${num9} + ${num10} es ${suma2}`);
document.write(`<br>El producto de ${num7} * ${num8} * ${num9} * ${num10} es ${producto2}`);

//Ejercicio 4
let precio;
let cantidad;

precio = parseFloat(prompt("Ingrese el precio del producto"));
cantidad = parseInt(prompt("Ingrese la cantidad de productos"));

let total = precio * cantidad;

document.write(`<br>El total a pagar por ${cantidad} productos de $${precio.toFixed(2)} es $${total.toFixed(2)}`);