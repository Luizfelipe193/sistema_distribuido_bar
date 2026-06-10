const express = require('express');
const router = express.Router();

const {
    registrarWhatsapp,
    listarNotificacoes
} = require('../controllers/notificacoesController');

router.get('/', listarNotificacoes);
router.post('/whatsapp', registrarWhatsapp);

module.exports = router;
