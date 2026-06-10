const express = require('express');
const cors = require('cors');
const produtosRoutes = require('./routes/produtosRoutes');
const pedidosRoutes = require('./routes/pedidosRoutes');
const pagamentosRoutes = require('./routes/pagamentosRoutes');

const app = express();
const PORTA = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensagem: 'API Bar do Pastel funcionando'
    });
});

app.use('/produtos', produtosRoutes);
app.use('/pedidos', pedidosRoutes);
app.use('/pagamentos', pagamentosRoutes);

app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`);
});
