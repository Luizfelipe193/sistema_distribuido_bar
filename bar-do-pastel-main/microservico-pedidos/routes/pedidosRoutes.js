const express = require('express');
const router = express.Router();

const {
    listarPedidos,
    criarPedido,
    atualizarStatus
} = require('../controllers/pedidosController');

router.get('/', listarPedidos);
router.post('/', criarPedido);
router.put('/:id/status', atualizarStatus);

module.exports = router;
