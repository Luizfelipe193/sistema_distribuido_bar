CREATE DATABASE IF NOT EXISTS bardopastel;

USE bardopastel;

CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    descricao TEXT,
    preco DECIMAL(10,2),
    categoria VARCHAR(50),
    imagem VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    valor_total DECIMAL(10,2),
    forma_pagamento VARCHAR(30),
    status VARCHAR(30),
    data_pedido DATETIME,
    cliente_nome VARCHAR(100),
    cliente_telefone VARCHAR(30),
    cliente_endereco VARCHAR(255),
    cliente_bairro VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS itens_pedido (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pedido_id INT,
    produto_id INT,
    quantidade INT,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
    FOREIGN KEY (produto_id) REFERENCES produtos(id)
);
