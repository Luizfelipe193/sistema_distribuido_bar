# Arquitetura distribuida

Nesta fase, o sistema deixa de ser apenas um backend unico e passa a ser dividido em servicos independentes.

## Servicos

```text
frontend/
api-gateway/                 porta 3000
microservico-produtos/       porta 3001
microservico-pedidos/        porta 3002
microservico-pagamentos/     porta 3003
microservico-notificacoes/   porta 3004
microservico-temperatura/    porta 3005
```

## Fluxo principal

```text
Cliente
  |
  v
Frontend
  |
  v
API Gateway
  |
  +--> microservico-produtos
  +--> microservico-pedidos
  +--> microservico-pagamentos
  +--> microservico-notificacoes
  +--> microservico-temperatura
```

## Rotas pelo API Gateway

Produtos:

```text
GET    http://localhost:3000/produtos
POST   http://localhost:3000/produtos
PUT    http://localhost:3000/produtos/:id
DELETE http://localhost:3000/produtos/:id
```

Pedidos:

```text
GET  http://localhost:3000/pedidos
POST http://localhost:3000/pedidos
PUT  http://localhost:3000/pedidos/:id/status
```

Pagamentos:

```text
POST http://localhost:3000/pagamentos/gerar-pix
```

Notificacoes:

```text
GET  http://localhost:3000/notificacoes
POST http://localhost:3000/notificacoes/whatsapp
```

Temperatura:

```text
GET  http://localhost:3000/temperatura
GET  http://localhost:3000/temperatura/ultima
POST http://localhost:3000/temperatura
```

Exemplo de envio de temperatura:

```json
{
  "temperatura": 29.5
}
```

## Como iniciar

Pare o backend monolitico se ele estiver rodando na porta 3000.

Depois execute, na pasta principal do projeto:

```powershell
.\iniciar-distribuido.ps1
```

Se quiser ver cada servico em uma janela separada durante a apresentacao:

```powershell
.\iniciar-distribuido-janelas.ps1
```

Para parar:

```powershell
.\parar-distribuido.ps1
```

## Observacao para apresentacao

O frontend continua chamando `http://localhost:3000`, mas agora esse endereco e o API Gateway. O Gateway encaminha cada requisicao para o microservico correto.
