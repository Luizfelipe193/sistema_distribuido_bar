require('../shared/dependencias');

const express = require('express');
const cors = require('cors');

const app = express();
process.env.PORT = process.env.PORT || '3001';
const PORTA = process.env.PORT;
const produtosRoutes = require('./routes/produtosRoutes');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        servico: 'microservico-produtos',
        status: 'online'
    });
});

app.use('/produtos', produtosRoutes);

app.listen(PORTA, () => {
    console.log(`Microservico de produtos rodando na porta ${PORTA}`);
});
