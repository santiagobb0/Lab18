function cargarUsuarioPromesa() {
fetch('https://jsonplaceholder.typicode.com/users/10')
.then(response => {
if (!response.ok) throw new Error('Error en la respuesta: ' + response.status);
return response.json();
})
.then(user => {
console.log('Ejercicio 3 - Promesas:');
console.log('name:', user.name);
console.log('username:', user.username);
console.log('email:', user.email);
})
.catch(err => console.error('Fetch (promesas) fallo:', err));
}

function listarNombresPromesa() {
fetch('https://jsonplaceholder.typicode.com/users')
.then(response => {
if (!response.ok) throw new Error('Error en la respuesta: ' + response.status);
return response.json();
})
.then(users => {
console.log('Ejercicio 5 - Nombres (promesas):');
users.forEach(u => console.log(u.name));
})
.catch(err => console.error('Fetch listar nombres (promesas) fallo:', err));
}

function cargarUsuario2Promesa() {
const cont = document.getElementById('usuario2-promesa');
cont.innerHTML = 'Cargando...';


fetch('https://jsonplaceholder.typicode.com/users/2')
.then(resp => {
if (!resp.ok) throw new Error('Error: ' + resp.status);
return resp.json();
})
.then(user => {
cont.innerHTML = `\n <p><strong>Nombre:</strong> ${user.name}</p>\n <p><strong>Email:</strong> ${user.email}</p>\n <p><strong>Ciudad:</strong> ${user.address.city}</p>\n `;
})
.catch(err => {
cont.innerHTML = 'Ocurrió un error al cargar.';
console.error(err);
});
}

document.addEventListener('DOMContentLoaded', () => {
document.getElementById('btn-cargar-usuario-promesa').addEventListener('click', cargarUsuarioPromesa);
document.getElementById('btn-lista-nombres-promesa').addEventListener('click', listarNombresPromesa);
document.getElementById('btn-usuario2-promesa').addEventListener('click', cargarUsuario2Promesa);
});