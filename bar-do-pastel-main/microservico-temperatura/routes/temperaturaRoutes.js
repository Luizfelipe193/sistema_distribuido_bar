const express = require('express');
const router = express.Router();

const {
    registrarTemperatura,
    listarTemperaturas,
    ultimaTemperatura
} = require('../controllers/temperaturaController');

router.get('/', listarTemperaturas);
router.get('/ultima', ultimaTemperatura);
router.post('/', registrarTemperatura);

module.exports = router;
