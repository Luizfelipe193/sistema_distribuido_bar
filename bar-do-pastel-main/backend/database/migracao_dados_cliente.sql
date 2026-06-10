USE bardopastel;

ALTER TABLE pedidos
ADD COLUMN cliente_nome VARCHAR(100),
ADD COLUMN cliente_telefone VARCHAR(30),
ADD COLUMN cliente_endereco VARCHAR(255),
ADD COLUMN cliente_bairro VARCHAR(100);
