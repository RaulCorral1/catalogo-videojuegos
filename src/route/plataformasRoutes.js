const express = require('express');
const router = express.Router();
const plataformaController = require('../controller/plataformasController');

router.get('/plataforma', plataformaController.getPlataformas);
router.get(`/plataforma/:id`, plataformaController.getPlataformaPorId);
router.post(`/plataforma`,plataformaController.postPlataforma);
router.put(`/plataforma/:id`, plataformaController.putPlataforma);
router.delete(`/plataforma/:id`, plataformaController.deletePlataforma);

module.exports = router;
