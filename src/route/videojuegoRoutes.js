const express = require('express');
const router = express.Router();
const videojuegoController = require('../controller/videojuegoController');

router.get('/videojuegos', videojuegoController.getVideojuegos);
router.get(`/videojuegos/:id`, videojuegoController.getVideojuegoPorId);
router.post(`/videojuegos`,videojuegoController.postVideojuego);
router.put(`/videojuegos/:id`, videojuegoController.putVideojuego);
router.delete(`/videojuegos/:id`, videojuegoController.deleteVideojuego);

module.exports = router;
