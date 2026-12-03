const db = require('../config/database');

const obtenerTodos = (callback) => {
    const sql = 'SELECT * FROM plataformas';
    db.all(sql, [], (err, rows) => {
        callback(err, rows);
    });
};

const obtenerPorId = (id, callback) => {
    const sql = 'SELECT * FROM plataformas WHERE id = ?';
    db.get(sql, [id], (err, row) => {
        callback(err, row);
    });
};

const crear = (plataformas, callback) => {
    const sql = `INSERT INTO plataformas (
nombre, fabricantes
) VALUES (?, ?)`;

    const params = [
        plataformas.nombre,
        plataformas.fabricante,

    ];

    db.run(sql, params, function (err) {
        callback(err, { id: this.lastID, ...plataformas });
    });
};

const actualizar = (id, plataformas, callback) => {
    const sql = `UPDATE plataformas SET
nombre = ?,
fabricante = ?,
WHERE id = ?`;

    const params = [
        plataformas.nombre,
        plataformas.fabricante,
        id
    ];

    db.run(sql, params, function (err) {
        callback(err, { cambios: this.changes });
    });
};

const eliminar = (id, callback) => {
    const sql = 'DELETE FROM plataformas WHERE id = ?';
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
