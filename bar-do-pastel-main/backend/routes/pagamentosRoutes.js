const express = require('express');
const router = express.Router();

const {
    gerarPix
} = require('../controllers/pagamentosController');

router.post('/gerar-pix', gerarPix);

module.exports = router;
