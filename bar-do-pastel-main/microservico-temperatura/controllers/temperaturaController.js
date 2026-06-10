const leituras = [];

const listarTemperaturas = (req, res) => {
    res.json(leituras);
};

const ultimaTemperatura = (req, res) => {
    res.json(leituras[leituras.length - 1] || null);
};

const registrarTemperatura = (req, res) => {
    const { temperatura } = req.body;

    if (temperatura === undefined || temperatura === null || Number.isNaN(Number(temperatura))) {
        return res.status(400).json({
            mensagem: 'temperatura numerica e obrigatoria'
        });
    }

    const leitura = {
        id: leituras.length + 1,
        temperatura: Number(temperatura),
        data: new Date().toISOString()
    };

    leituras.push(leitura);

    res.status(201).json({
        mensagem: 'Temperatura registrada',
        leitura
    });
};

module.exports = {
    registrarTemperatura,
    listarTemperaturas,
    ultimaTemperatura
};
