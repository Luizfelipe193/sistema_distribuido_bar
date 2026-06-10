require('../shared/dependencias');

const express = require('express');
const cors = require('cors');
const notificacoesRoutes = require('./routes/notificacoesRoutes');

const app = express();
const PORTA = process.env.PORT || 3004;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        servico: 'microservico-notificacoes',
        status: 'online'
    });
});

app.use('/notificacoes', notificacoesRoutes);

app.listen(PORTA, () => {
    console.log(`Microservico de notificacoes rodando na porta ${PORTA}`);
});
