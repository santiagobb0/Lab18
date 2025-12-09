// Ejercicio 11: contraseña fuerte - mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1 número
const rePassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
// Ejemplos
console.log(rePassword.test('Abcdef12')); // true
console.log(rePassword.test('abcdef12')); // false (sin mayúscula)


// Ejercicio 12: URLs seguras (https://...)
const reSecureURL = /https:\/\/[\w\-]+(\.[\w\-]+)+([\w\-.,@?^=%&:/~+#]*[\w\-@?^=%&/~+#])?/g;
// Ejemplo
console.log('Visita https://example.com y https://sub.domain.com'.match(reSecureURL));

const reStripH1 = /<\/?h1>/gi;
const ejemploH1 = '<h1>Hola</h1>';
console.log(ejemploH1.replace(reStripH1, ''));


// Ejercicio 14: dividir en oraciones (split)
// Dividir por punto, signo de interrogación o exclamación, manteniendo el texto sin eliminarlos del contenido resultado.
const reSentencesSplit = /(?<=[\.\?\!])\s*/;
// Uso: una solución simple (podría ajustarse para abreviaturas)
const texto = 'Hola. Cómo estás? Bien!';
const partes = texto.split(/(?<=[\.\?\!])\s*/).map(s => s.replace(/[\.\?\!]$/,'') );
console.log(partes); // ['Hola', 'Cómo estás', 'Bien']


// Ejercicio 15: detectar fecha dd/mm/yyyy
const reFecha = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
console.log(reFecha.test('09/12/2025'));