const conexao = require('../database/conexao');

const listarProdutos = (req, res) => {
    conexao.query(
        'SELECT * FROM produtos',
        (erro, resultados) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.status(200).json(resultados);
        }
    );
};

const cadastrarProduto = (req, res) => {
    const {
        nome,
        descricao,
        preco,
        categoria,
        imagem
    } = req.body;

    if (!nome || !preco) {
        return res.status(400).json({
            mensagem: 'Nome e preco sao obrigatorios'
        });
    }

    conexao.query(
        `INSERT INTO produtos
        (nome, descricao, preco, categoria, imagem)
        VALUES (?, ?, ?, ?, ?)`,
        [nome, descricao, preco, categoria, imagem],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.status(201).json({
                mensagem: 'Produto cadastrado com sucesso',
                id: resultado.insertId
            });
        }
    );
};

const atualizarProduto = (req, res) => {
    const { id } = req.params;

    const {
        nome,
        descricao,
        preco,
        categoria,
        imagem
    } = req.body;

    if (!nome || !preco) {
        return res.status(400).json({
            mensagem: 'Nome e preco sao obrigatorios'
        });
    }

    conexao.query(
        `UPDATE produtos
         SET nome = ?,
             descricao = ?,
             preco = ?,
             categoria = ?,
             imagem = ?
         WHERE id = ?`,
        [
            nome,
            descricao,
            preco,
            categoria,
            imagem,
            id
        ],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensagem: 'Produto nao encontrado'
                });
            }

            res.json({
                mensagem: 'Produto atualizado'
            });
        }
    );
};

const excluirProduto = (req, res) => {
    const { id } = req.params;

    conexao.query(
        'DELETE FROM produtos WHERE id = ?',
        [id],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensagem: 'Produto nao encontrado'
                });
            }

            res.json({
                mensagem: 'Produto excluido'
            });
        }
    );
};

module.exports = {
    listarProdutos,
    cadastrarProduto,
    atualizarProduto,
    excluirProduto
};
