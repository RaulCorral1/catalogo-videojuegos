const plataformasService = require('../service/plataformasService');

const getPlataformas = (req, res) => {
    plataformasService.obtenerTodos((err, filas) => {
        if (err) {
            return res.status(500).json({ error: 'Error al obtener las plataformas' });
        }
        res.status(200).json(filas);
    });
};

const getPlataformaPorId = (req, res) => {
    const id = req.params.id;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'El ID debe ser un numero valido' });
    }

    plataformasService.obtenerPorId(id, (err, plataforma) => {
        if (err) {
            return res.status(500).json({ error: 'Error al buscar la plataforma' });
        }
        if (!plataforma) {
            return res.status(404).json({ error: 'plataforma no encontrada' });
        }
        res.status(200).json(plataforma);
    });
};

const postPlataforma = (req, res) => {
    const nuevaPlataforma = req.body;

    if (!nuevaPlataforma.nombre || !nuevaPlataforma.fabricante) {
        return res.status(400).json({ error: 'El nombre y el fabricante son obligatorios' });
    }

    plataformasService.crear(nuevaPlataforma, (err, plataformaCreada) => {
        if (err) {
            return res.status(500).json({ error: 'Error al guardar la plataforma' });
        }
        res.status(201).json(plataformaCreada);
    });
};

const putPlataforma = (req, res) => {
    const id = req.params.id;
    const datosActualizados = req.body;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'El ID debe ser un numero valido' });
    }

    if (!datosActualizados.nombre || !datosActualizados.fabricante) {
        return res.status(400).json({ error: 'El nombre y el fabricante son obligatorios' });
    }

    plataformasService.actualizar(id, datosActualizados, (err, resultado) => {
        if (err) {
            return res.status(500).json({ error: 'Error al actualizar la plataforma' });
        }
        if (resultado.cambios === 0) {
            return res.status(404).json({ error: 'Plataforma no encontrada para actualizar' });
        }
        res.status(200).json({ mensaje: 'Plataforma actualizada correctamente' });
    });
};

const deletePlataforma = (req, res) => {
    const id = req.params.id;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'El ID debe ser un numero valido' });
    }

    plataformasService.eliminar(id, (err, resultado) => {
        if (err) {
            return res.status(500).json({ error: 'Error al eliminar la plataforma' });
        }
        if (resultado.cambios === 0) {
            return res.status(404).json({ error: 'Plataforma no encontrada para eliminar' });
        }
        res.status(200).json({ mensaje: 'Plataforma eliminada correctamente' });
    });
};

module.exports = {
    getPlataformas,
    getPlataformaPorId,
    postPlataforma,
    putPlataforma,
    deletePlataforma
};
