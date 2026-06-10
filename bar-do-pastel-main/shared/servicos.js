const urls = {
    produtos: process.env.PRODUTOS_SERVICE_URL || 'http://localhost:3001',
    pedidos: process.env.PEDIDOS_SERVICE_URL || 'http://localhost:3002',
    pagamentos: process.env.PAGAMENTOS_SERVICE_URL || 'http://localhost:3003',
    notificacoes: process.env.NOTIFICACOES_SERVICE_URL || 'http://localhost:3004',
    temperatura: process.env.TEMPERATURA_SERVICE_URL || 'http://localhost:3005'
};

module.exports = urls;
