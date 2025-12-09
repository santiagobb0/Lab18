import multiplicar from './multiplicacionDivision.js';
import { sumar, restar } from './sumaResta.js';
import { dividir } from './multiplicacionDivision.js';
import './regex_examples.js';


function ejecutarOperaciones() {
const a = 12;
const b = 4;


console.log('Suma:', sumar(a, b));
console.log('Resta:', restar(a, b));
console.log('Multiplicación:', multiplicar(a, b));


try {
console.log('División:', dividir(a, b));
} catch (err) {
console.error('Error en división:', err.message);
}
}
ejecutarOperaciones();