const db = require('../config/database');

const obtenerTodos = (callback) => {
    const sql = 'SELECT * FROM videojuegos';
    db.all(sql, [], (err, rows) => {
        callback(err, rows);
    });
};

const obtenerPorId = (id, callback) => {
    const sql = 'SELECT * FROM videojuegos WHERE id = ?';
    db.get(sql, [id], (err, row) => {
        callback(err, row);
    });
};

const crear = (videojuego, callback) => {
    const sql = `INSERT INTO videojuegos (
titulo, desarrolladora, personaje_principal, horas_jugadas, precio_actual, puntuacion_usuario, fecha_compra, esta_completado, plataforma_id
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const params = [
        videojuego.titulo,
        videojuego.desarrolladora,
        videojuego.personaje_principal,
        videojuego.horas_jugadas,
        videojuego.precio_actual,
        videojuego.puntuacion_usuario,
        videojuego.fecha_compra,
        videojuego.esta_completado,
        videojuego.plataforma_id
    ];

    db.run(sql, params, function (err) {
        callback(err, { id: this.lastID, ...videojuego });
    });
};

const actualizar = (id, videojuego, callback) => {
    const sql = `UPDATE videojuegos SET
titulo = ?,
desarrolladora = ?,
personaje_principal = ?,
horas_jugadas = ?,
precio_actual = ?,
puntuacion_usuario = ?,
fecha_compra = ?,
esta_completado = ?,
plataforma_id = ?
WHERE id = ?`;

    const params = [
        videojuego.titulo,
        videojuego.desarrolladora,
        videojuego.personaje_principal,
        videojuego.horas_jugadas,
        videojuego.precio_actual,
        videojuego.puntuacion_usuario,
        videojuego.fecha_compra,
        videojuego.esta_completado,
        videojuego.plataforma_id,
        id
    ];

    db.run(sql, params, function (err) {
        callback(err, { cambios: this.changes });
    });
};

const eliminar = (id, callback) => {
    const sql = 'DELETE FROM videojuegos WHERE id = ?';
    db.run(sql, [id], function (err) {
        callback(err, { cambios: this.changes });
    });
};

module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};
