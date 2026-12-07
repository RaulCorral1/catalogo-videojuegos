const express = require('express');
const router = express.Router();
const plataformaController = require('../controller/plataformasController');

router.get('/plataformas', plataformaController.getPlataformas);
router.get('/plataformas/:id', plataformaController.getPlataformaPorId);
router.post('/plataformas', plataformaController.postPlataforma);
router.put('/plataformas/:id', plataformaController.putPlataforma);
router.delete('/plataformas/:id', plataformaController.deletePlataforma);

module.exports = router;
