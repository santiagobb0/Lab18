export async function cargarUsuarioAsync() {
try {
const resp = await fetch('https://jsonplaceholder.typicode.com/users/10');
if (!resp.ok) throw new Error('Error en la respuesta: ' + resp.status);
const user = await resp.json();
console.log('Ejercicio 4 - async/await:');
console.log('name:', user.name);
console.log('username:', user.username);
console.log('email:', user.email);
} catch (err) {
console.error('Fetch (async) fallo:', err);
}
}


// Ejercicio 6: fetch con async/await (todos los usuarios)
export async function listarNombresAsync() {
try {
const resp = await fetch('https://jsonplaceholder.typicode.com/users');
if (!resp.ok) throw new Error('Error en la respuesta: ' + resp.status);
const users = await resp.json();
console.log('Ejercicio 6 - Nombres (async):');
users.forEach(u => console.log(u.name));
} catch (err) {
console.error('Fetch listar nombres (async) fallo:', err);
}
}


// Ejercicio 8: actualizar DOM con async/await (usuario 2)
export async function cargarUsuario2Async() {
const cont = document.getElementById('usuario2-async');
cont.innerHTML = 'Cargando...';
try {
const resp = await fetch('https://jsonplaceholder.typicode.com/users/2');
if (!resp.ok) throw new Error('Error: ' + resp.status);
const user = await resp.json();
cont.innerHTML = `\n <p><strong>Nombre:</strong> ${user.name}</p>\n <p><strong>Email:</strong> ${user.email}</p>\n <p><strong>Ciudad:</strong> ${user.address.city}</p>\n `;
} catch (err) {
cont.innerHTML = 'Ocurrió un error al cargar.';
console.error(err);
}
}


// Conectar botones desde este módulo (al cargarse el documento)
document.addEventListener('DOMContentLoaded', () => {
document.getElementById('btn-cargar-usuario-async').addEventListener('click', () => cargarUsuarioAsync());
document.getElementById('btn-lista-nombres-async').addEventListener('click', () => listarNombresAsync());
document.getElementById('btn-usuario2-async').addEventListener('click', () => cargarUsuario2Async());
});