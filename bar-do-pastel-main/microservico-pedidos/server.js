require('../shared/dependencias');

const express = require('express');
const cors = require('cors');

const app = express();
process.env.PORT = process.env.PORT || '3002';
const PORTA = process.env.PORT;
const pedidosRoutes = require('./routes/pedidosRoutes');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        servico: 'microservico-pedidos',
        status: 'online'
    });
});

app.use('/pedidos', pedidosRoutes);

app.listen(PORTA, () => {
    console.log(`Microservico de pedidos rodando na porta ${PORTA}`);
});
