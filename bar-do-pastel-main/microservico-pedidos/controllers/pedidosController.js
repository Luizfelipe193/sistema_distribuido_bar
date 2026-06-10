const conexao = require('../../shared/conexao');
const servicos = require('../../shared/servicos');

const listarPedidos = (req, res) => {
    const sql = `
        SELECT
            p.id,
            p.valor_total,
            p.forma_pagamento,
            p.status,
            COALESCE(p.data_pedido, p.data) AS data_pedido,
            p.cliente_nome,
            p.cliente_telefone,
            p.cliente_endereco,
            p.cliente_bairro,
            ip.id AS item_id,
            ip.produto_id,
            ip.quantidade,
            pr.nome AS produto_nome,
            pr.preco AS produto_preco
        FROM pedidos p
        LEFT JOIN itens_pedido ip ON ip.pedido_id = p.id
        LEFT JOIN produtos pr ON pr.id = ip.produto_id
        ORDER BY COALESCE(p.data_pedido, p.data) DESC, p.id DESC
    `;

    conexao.query(sql, (erro, linhas) => {
        if (erro) {
            return res.status(500).json(erro);
        }

        const pedidos = [];
        const indice = new Map();

        linhas.forEach((linha) => {
            if (!indice.has(linha.id)) {
                const pedido = {
                    id: linha.id,
                    valor_total: linha.valor_total,
                    forma_pagamento: linha.forma_pagamento,
                    status: linha.status,
                    data_pedido: linha.data_pedido,
                    cliente: {
                        nome: linha.cliente_nome,
                        telefone: linha.cliente_telefone,
                        endereco: linha.cliente_endereco,
                        bairro: linha.cliente_bairro
                    },
                    itens: []
                };

                indice.set(linha.id, pedido);
                pedidos.push(pedido);
            }

            if (linha.item_id) {
                indice.get(linha.id).itens.push({
                    id: linha.item_id,
                    produto_id: linha.produto_id,
                    nome: linha.produto_nome,
                    preco: linha.produto_preco,
                    quantidade: linha.quantidade
                });
            }
        });

        res.status(200).json(pedidos);
    });
};

const criarPedido = (req, res) => {
    const { forma_pagamento, cliente, itens } = req.body;

    if (!forma_pagamento || !cliente || !Array.isArray(itens) || itens.length === 0) {
        return res.status(400).json({
            mensagem: 'forma_pagamento, cliente e itens sao obrigatorios'
        });
    }

    if (!cliente.nome || !cliente.telefone || !cliente.endereco || !cliente.bairro) {
        return res.status(400).json({
            mensagem: 'nome, telefone, endereco e bairro sao obrigatorios'
        });
    }

    const itensNormalizados = itens.map((item) => ({
        produto_id: Number(item.produto_id || item.id),
        quantidade: Number(item.quantidade || item.qtd)
    }));

    const itemInvalido = itensNormalizados.some((item) =>
        !item.produto_id || !item.quantidade || item.quantidade <= 0
    );

    if (itemInvalido) {
        return res.status(400).json({
            mensagem: 'Todos os itens precisam ter produto_id e quantidade validos'
        });
    }

    conexao.getConnection((erroConexao, connection) => {
        if (erroConexao) {
            return res.status(500).json(erroConexao);
        }

        const ids = [...new Set(itensNormalizados.map((item) => item.produto_id))];

        connection.query(
            'SELECT id, preco FROM produtos WHERE id IN (?)',
            [ids],
            (erroProdutos, produtos) => {
                if (erroProdutos) {
                    connection.release();
                    return res.status(500).json(erroProdutos);
                }

                if (produtos.length !== ids.length) {
                    connection.release();
                    return res.status(400).json({
                        mensagem: 'Um ou mais produtos do pedido nao foram encontrados'
                    });
                }

                const precos = new Map(produtos.map((produto) => [
                    produto.id,
                    Number(produto.preco)
                ]));

                const valorTotal = itensNormalizados.reduce((total, item) => (
                    total + (precos.get(item.produto_id) * item.quantidade)
                ), 0);

                const itensComSubtotal = itensNormalizados.map((item) => ({
                    ...item,
                    subtotal: precos.get(item.produto_id) * item.quantidade
                }));

                salvarPedido(connection, {
                    cliente,
                    forma_pagamento,
                    itens: itensComSubtotal,
                    valor_total: valorTotal
                }, res);
            }
        );
    });
};

const salvarPedido = (connection, pedido, res) => {
    connection.beginTransaction((erroTransacao) => {
        if (erroTransacao) {
            connection.release();
            return res.status(500).json(erroTransacao);
        }

        connection.query(
            `INSERT INTO pedidos
            (valor_total, forma_pagamento, status, data_pedido,
             cliente_nome, cliente_telefone, cliente_endereco, cliente_bairro)
            VALUES (?, ?, ?, NOW(), ?, ?, ?, ?)`,
            [
                pedido.valor_total,
                pedido.forma_pagamento,
                'Recebido',
                pedido.cliente.nome,
                pedido.cliente.telefone,
                pedido.cliente.endereco,
                pedido.cliente.bairro
            ],
            (erroPedido, resultadoPedido) => {
                if (erroPedido) {
                    return desfazerTransacao(connection, res, erroPedido);
                }

                const pedidoId = resultadoPedido.insertId;
                const itensPedido = pedido.itens.map((item) => [
                    pedidoId,
                    item.produto_id,
                    item.quantidade,
                    item.subtotal
                ]);

                connection.query(
                    `INSERT INTO itens_pedido
                    (pedido_id, produto_id, quantidade, subtotal)
                    VALUES ?`,
                    [itensPedido],
                    (erroItens) => {
                        if (erroItens) {
                            return desfazerTransacao(connection, res, erroItens);
                        }

                        connection.commit((erroCommit) => {
                            if (erroCommit) {
                                return desfazerTransacao(connection, res, erroCommit);
                            }

                            connection.release();
                            registrarNotificacao(pedidoId, pedido);

                            res.status(201).json({
                                mensagem: 'Pedido criado com sucesso',
                                id: pedidoId,
                                valor_total: pedido.valor_total
                            });
                        });
                    }
                );
            }
        );
    });
};

const atualizarStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
        return res.status(400).json({
            mensagem: 'Status e obrigatorio'
        });
    }

    conexao.query(
        'UPDATE pedidos SET status = ? WHERE id = ?',
        [status, id],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensagem: 'Pedido nao encontrado'
                });
            }

            res.json({
                mensagem: 'Status atualizado'
            });
        }
    );
};

const registrarNotificacao = async (pedidoId, pedido) => {
    try {
        await fetch(`${servicos.notificacoes}/notificacoes/whatsapp`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                telefone: pedido.cliente.telefone,
                mensagem: `Pedido #${pedidoId} recebido. Total: R$ ${pedido.valor_total.toFixed(2)}`
            })
        });
    } catch (erro) {
        console.log('Notificacao nao enviada:', erro.message);
    }
};

const desfazerTransacao = (connection, res, erro) => {
    connection.rollback(() => {
        connection.release();
        res.status(500).json(erro);
    });
};

module.exports = {
    listarPedidos,
    criarPedido,
    atualizarStatus
};
