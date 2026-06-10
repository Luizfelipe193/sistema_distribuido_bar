require('../shared/dependencias');

const express = require('express');
const cors = require('cors');
const servicos = require('../shared/servicos');

const app = express();
const PORTA = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        servico: 'api-gateway',
        status: 'online',
        rotas: {
            produtos: '/produtos',
            pedidos: '/pedidos',
            pagamentos: '/pagamentos',
            notificacoes: '/notificacoes',
            temperatura: '/temperatura'
        }
    });
});

app.use('/produtos', encaminharPara(servicos.produtos));
app.use('/pedidos', encaminharPara(servicos.pedidos));
app.use('/pagamentos', encaminharPara(servicos.pagamentos));
app.use('/notificacoes', encaminharPara(servicos.notificacoes));
app.use('/temperatura', encaminharPara(servicos.temperatura));

function encaminharPara(urlServico) {
    return async (req, res) => {
        const destino = `${urlServico}${req.originalUrl}`;

        try {
            const resposta = await fetch(destino, {
                method: req.method,
                headers: montarHeaders(req),
                body: ['GET', 'HEAD'].includes(req.method)
                    ? undefined
                    : JSON.stringify(req.body)
            });

            const tipo = resposta.headers.get('content-type') || '';
            const conteudo = await resposta.text();

            res.status(resposta.status);

            if (tipo) {
                res.setHeader('content-type', tipo);
            }

            res.send(conteudo);
        } catch (erro) {
            res.status(502).json({
                mensagem: 'Servico indisponivel',
                destino,
                erro: erro.message
            });
        }
    };
}

function montarHeaders(req) {
    const headers = {};

    if (req.headers['content-type']) {
        headers['content-type'] = req.headers['content-type'];
    } else {
        headers['content-type'] = 'application/json';
    }

    return headers;
}

app.listen(PORTA, () => {
    console.log(`API Gateway rodando na porta ${PORTA}`);
});
