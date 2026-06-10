# Bar do Pastel - Cardapio Digital

Sistema web monolitico para cardapio digital, pedidos e administracao de produtos.

## Funcionalidades prontas

- Cliente visualiza o cardapio.
- Cliente adiciona produtos ao carrinho.
- Carrinho fica salvo no navegador com LocalStorage.
- Cliente finaliza pedido informando nome, telefone, endereco, bairro e forma de pagamento.
- Backend calcula o valor total usando os precos cadastrados no banco.
- Pedido e itens do pedido sao salvos no MySQL.
- Pagamento PIX gera codigo demonstrativo e QR Code.
- Administrador cadastra, edita e exclui produtos.
- Administrador visualiza pedidos com dados do cliente, entrega, itens, total, pagamento e status.
- Administrador altera o status do pedido.

## Tecnologias

- HTML
- CSS responsivo
- JavaScript
- Node.js
- Express
- MySQL

## Estrutura

```text
backend/
  controllers/
  database/
  routes/
  server.js

frontend/
  index.html
  admin.html
```

## Banco de dados

Crie o banco e as tabelas executando:

```text
backend/database/schema.sql
```

Se voce ja tinha criado a tabela `pedidos` antes, execute tambem:

```text
backend/database/migracao_dados_cliente.sql
```

Para cadastrar alguns produtos de exemplo, execute:

```text
backend/database/dados_iniciais.sql
```

## Configuracao

Edite o arquivo:

```text
backend/.env
```

Exemplo:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=bardopastel
```

## Como rodar

Entre na pasta do backend:

```powershell
cd backend
npm start
```

Depois abra no navegador:

```text
frontend/index.html
```

Area administrativa:

```text
frontend/admin.html
```

## Rotas principais

Produtos:

```text
GET    /produtos
POST   /produtos
PUT    /produtos/:id
DELETE /produtos/:id
```

Pedidos:

```text
GET  /pedidos
POST /pedidos
PUT  /pedidos/:id/status
```

Pagamentos:

```text
POST /pagamentos/gerar-pix
```

## Proxima fase: sistema distribuido

O projeto tambem possui uma versao distribuida em:

```text
frontend/
api-gateway/
microservico-produtos/
microservico-pedidos/
microservico-pagamentos/
microservico-notificacoes/
microservico-temperatura/
```

Para iniciar a versao distribuida:

```powershell
.\iniciar-distribuido.ps1
```

Para abrir uma janela para cada microservico:

```powershell
.\iniciar-distribuido-janelas.ps1
```

Para parar:

```powershell
.\parar-distribuido.ps1
```

Mais detalhes em:

```text
arquitetura-distribuida.md
```
