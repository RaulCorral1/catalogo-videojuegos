const videojuegoService = require('../service/videojuegoService');

const getVideojuegos = (req, res) => {
    videojuegoService.obtenerTodos((err, filas) => {
        if (err) {
            return res.status(500).json({ error: 'Error al obtener los videojuegos' });
        }
        res.status(200).json(filas);
    });
};

const getVideojuegoPorId = (req, res) => {
    const id = req.params.id;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'El ID debe ser un numero valido' });
    }

    videojuegoService.obtenerPorId(id, (err, juego) => {
        if (err) {
            return res.status(500).json({ error: 'Error al buscar el videojuego' });
        }
        if (!juego) {
            return res.status(404).json({ error: 'Videojuego no encontrado' });
        }
        res.status(200).json(juego);
    });
};

const postVideojuego = (req, res) => {
    const nuevoJuego = req.body;

    if (!nuevoJuego.titulo || !nuevoJuego.desarrolladora || !nuevoJuego.personaje_principal) {
        return res.status(400).json({ error: 'El titulo, la desarrolladora y el personaje principal son obligatorios' });
    }

    if (nuevoJuego.precio_actual !== undefined && (isNaN(nuevoJuego.precio_actual) || nuevoJuego.precio_actual < 0)) {
        return res.status(400).json({ error: 'El precio debe ser un numero positivo' });
    }

    if (nuevoJuego.puntuacion_usuario !== undefined && (isNaN(nuevoJuego.puntuacion_usuario) || nuevoJuego.puntuacion_usuario < 0 || nuevoJuego.puntuacion_usuario > 10)) {
        return res.status(400).json({ error: 'La puntuacion debe estar entre 0 y 10' });
    }

    videojuegoService.crear(nuevoJuego, (err, juegoCreado) => {
        if (err) {
            return res.status(500).json({ error: 'Error al guardar el videojuego' });
        }
        res.status(201).json(juegoCreado);
    });
};

const putVideojuego = (req, res) => {
    const id = req.params.id;
    const datosActualizados = req.body;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'El ID debe ser un numero valido' });
    }

    if (!datosActualizados.titulo || !datosActualizados.desarrolladora !datosActualizados.personaje_principal) {
        return res.status(400).json({ error: 'El titulo, la desarrolladora y el personaje principal son obligatorios' });
    }

    videojuegoService.actualizar(id, datosActualizados, (err, resultado) => {
        if (err) {
            return res.status(500).json({ error: 'Error al actualizar el videojuego' });
        }
        if (resultado.cambios === 0) {
            return res.status(404).json({ error: 'Videojuego no encontrado para actualizar' });
        }
        res.status(200).json({ mensaje: 'Videojuego actualizado correctamente' });
    });
};

const deleteVideojuego = (req, res) => {
    const id = req.params.id;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'El ID debe ser un numero valido' });
    }

    videojuegoService.eliminar(id, (err, resultado) => {
        if (err) {
            return res.status(500).json({ error: 'Error al eliminar el videojuego' });
        }
        if (resultado.cambios === 0) {
            return res.status(404).json({ error: 'Videojuego no encontrado para eliminar' });
        }
        res.status(200).json({ mensaje: 'Videojuego eliminado correctamente' });
    });
};

module.exports = {
    getVideojuegos,
    getVideojuegoPorId,
    postVideojuego,
    putVideojuego,
    deleteVideojuego
};
