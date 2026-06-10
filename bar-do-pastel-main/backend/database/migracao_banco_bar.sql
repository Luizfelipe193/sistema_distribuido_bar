USE bar;

ALTER TABLE pedidos
ADD COLUMN cliente_nome VARCHAR(100),
ADD COLUMN cliente_telefone VARCHAR(30),
ADD COLUMN cliente_endereco VARCHAR(255),
ADD COLUMN cliente_bairro VARCHAR(100),
ADD COLUMN data_pedido DATETIME;

UPDATE pedidos
SET data_pedido = data
WHERE data_pedido IS NULL
  AND data IS NOT NULL;

ALTER TABLE itens_pedido
MODIFY subtotal DECIMAL(10,2) NULL;
