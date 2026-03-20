const db = require('./db');

async function getusuarios() {
    try {
        const [rows] = await db.execute('SELECT * FROM usuarios');
        console.log('usuarios: ', rows);
    } catch (error) {
        console.error('Error al obtener usuarios:', errorexecute)
}
}
getusuarios();