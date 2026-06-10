require('../shared/dependencias');

const express = require('express');
const cors = require('cors');
const pagamentosRoutes = require('./routes/pagamentosRoutes');

const app = express();
const PORTA = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        servico: 'microservico-pagamentos',
        status: 'online'
    });
});

app.use('/pagamentos', pagamentosRoutes);

app.listen(PORTA, () => {
    console.log(`Microservico de pagamentos rodando na porta ${PORTA}`);
});
