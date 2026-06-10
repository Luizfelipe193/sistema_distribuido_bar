require('../shared/dependencias');

const express = require('express');
const cors = require('cors');
const temperaturaRoutes = require('./routes/temperaturaRoutes');

const app = express();
const PORTA = process.env.PORT || 3005;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        servico: 'microservico-temperatura',
        status: 'online'
    });
});

app.use('/temperatura', temperaturaRoutes);

app.listen(PORTA, () => {
    console.log(`Microservico de temperatura rodando na porta ${PORTA}`);
});
