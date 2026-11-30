# Sistemas Monolíticos: API e Testes End-to-End

API (Express + TypeScript) para expor o fluxo completo de compra do monólito, com testes End-to-End usando Supertest.

## Requisitos

- Node.js
- npm

## Instalação

```bash
npm install
```

## Execução dos testes

O comando padrão executa a checagem TypeScript, os testes unitários e os testes E2E:

```bash
npm run test
```

## Execução da API (opcional)

```bash
npx ts-node src/infrastructure/api/server.ts
```

A API sobe por padrão na porta `3000` (ou na porta definida em `PORT`).

## Endpoints

### Products

- `POST /products` — Cadastro de produto.

Exemplo de body:

```json
{
  "name": "Product 1",
  "description": "Product 1 description",
  "purchasePrice": 100,
  "salesPrice": 150,
  "stock": 10
}
```

### Clients

- `POST /clients` — Cadastro de cliente.

Exemplo de body:

```json
{
  "name": "Client 1",
  "email": "client@user.com",
  "document": "12345678900",
  "address": {
    "street": "Street 1",
    "number": "123",
    "complement": "Apt 1",
    "city": "City 1",
    "state": "State 1",
    "zipCode": "12345678"
  }
}
```

### Checkout

- `POST /checkout` — Realização da compra (processa o pedido, pagamento e geração de invoice quando aprovado).

Exemplo de body:

```json
{
  "clientId": "<CLIENT_ID>",
  "products": [
    { "productId": "<PRODUCT_ID>" }
  ]
}
```

### Invoice

- `GET /invoice/{id}` — Consulta de uma Nota Fiscal gerada.

Exemplo:

```bash
curl http://localhost:3000/invoice/<INVOICE_ID>
```

## Testes E2E

Os testes End-to-End com Supertest estão em:

- `src/infrastructure/api/__tests__/checkout.e2e.spec.ts`

Eles cobrem o fluxo completo de compra: cadastro de cliente, cadastro de produto, checkout e consulta da invoice gerada, validando status code e corpo da resposta.
