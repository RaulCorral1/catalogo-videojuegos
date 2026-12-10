const sqlite3 = require ('sqlite3').verbose();

const db = new sqlite3.Database('./catalogo.sqlite', (err) =>{
    if(err){
        console.error('Error al conectar con SQLite:', err.message);
    } else {
        console.log('Conectado a la base de datos SQLite');
    }
});
db.serialize(() => {

    db.run(`CREATE TABLE IF NOT EXISTS plataformas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        fabricante TEXT NOT NULL
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS videojuegos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        desarrolladora TEXT NOT NULL,
        personaje_principal TEXT NOT NULL,
        horas_jugadas INTEGER,
        precio_actual REAL,
        puntuacion_usuario REAL,
        fecha_compra TEXT,
        esta_completado INTEGER,
        plataforma_id INTEGER,
        FOREIGN KEY (plataforma_id) REFERENCES plataformas(id)
    )`);

});

module.exports = db;
