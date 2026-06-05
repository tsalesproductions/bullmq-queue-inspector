# redis-check-database

Aplicacao Node.js simples para inspecionar uma fila do Redis usando `BullMQ` e a interface web do `bull-board`.

Ao iniciar o servidor, o projeto conecta em uma fila Redis configurada por variaveis de ambiente e expoe o painel em:

`/admin/queues`

Exemplo:

`http://localhost:3000/admin/queues`

## O que o projeto faz

- Conecta a uma fila BullMQ pelo nome definido em `REDIS_QUEUE_NAME`
- Usa as credenciais do Redis informadas no `.env`
- Sobe uma aplicacao Express com o painel do `bull-board`

## Requisitos

- Node.js
- NPM
- Acesso a uma instancia Redis

## Instalacao

Instale as dependencias:

```bash
npm install
```

Crie seu arquivo de ambiente a partir do exemplo:

```bash
cp .env.example .env
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

## Configuracao

As variaveis usadas pelo projeto sao:

- `REDIS_HOST`: host do Redis
- `REDIS_PORT`: porta do Redis
- `REDIS_USERNAME`: usuario do Redis, se houver
- `REDIS_PASSWORD`: senha do Redis, se houver
- `REDIS_DB`: indice do banco Redis
- `REDIS_QUEUE_NAME`: nome da fila BullMQ a ser exibida
- `PORT`: porta HTTP da aplicacao. Se nao for definida, o padrao e `3000`

## Como executar

Como nao ha script definido em `package.json`, a forma atual de iniciar o projeto e:

```bash
node index.js
```

Depois disso, abra no navegador:

```text
http://localhost:3000/admin/queues
```

Se `PORT` estiver definido no `.env`, use a porta configurada.

## Estrutura atual

- `index.js`: inicializa o servidor Express e registra o `bull-board`
- `.env`: guarda as credenciais e configuracoes locais

## Observacoes

- `REDIS_USERNAME` e `REDIS_PASSWORD` sao opcionais no codigo
- `REDIS_DB` usa `0` como fallback quando nao informado
- O painel mostra apenas a fila configurada em `REDIS_QUEUE_NAME`
