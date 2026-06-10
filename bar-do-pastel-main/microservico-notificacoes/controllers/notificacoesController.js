const notificacoes = [];

const listarNotificacoes = (req, res) => {
    res.json(notificacoes);
};

const registrarWhatsapp = (req, res) => {
    const { telefone, mensagem } = req.body;

    if (!telefone || !mensagem) {
        return res.status(400).json({
            mensagem: 'telefone e mensagem sao obrigatorios'
        });
    }

    const notificacao = {
        id: notificacoes.length + 1,
        canal: 'whatsapp',
        telefone,
        mensagem,
        data: new Date().toISOString()
    };

    notificacoes.push(notificacao);

    res.status(201).json({
        mensagem: 'Notificacao registrada',
        notificacao
    });
};

module.exports = {
    registrarWhatsapp,
    listarNotificacoes
};
