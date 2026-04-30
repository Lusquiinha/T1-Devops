# Como rodar sem Docker

Esta pasta contém a versão original da aplicação, executada localmente sem containers.

## Pré-requisitos

- Node.js
- npm
- PostgreSQL local em execução

## Execução com Makefile

Na raiz desta pasta, rode:

```bash
make setup
make up
```

O comando `make setup` copia os arquivos `.env` e faz o build do backend e do frontend.
O comando `make up` sobe o PostgreSQL via Docker Compose e inicia o backend e o frontend localmente.

Para parar:

```bash
make down
```

## Execução sem Makefile

Se preferir executar tudo manualmente, siga estes passos na ordem:

```bash
cp ./back-consultoria/.env.example ./back-consultoria/.env
cp ./front-consultoria/.env.example ./front-consultoria/.env
```

Depois instale e faça o build dos dois projetos:

```bash
cd back-consultoria
npm install
npm run build
cd ../front-consultoria
npm install
npm run build
```

Em seguida, inicie o banco com Docker Compose:

```bash
docker compose up -d
```

Por fim, abra dois terminais e suba as aplicações:

```bash
# terminal 1
cd back-consultoria
npm run start:prod
```

```bash
# terminal 2
cd front-consultoria
npm run start
```

Para encerrar:

```bash
docker compose down
```

## Acesso

- Backend: `http://localhost:3001`
- Frontend: `http://localhost:3000`
- Acesso padrão:
  - Cliente: `cliente@exemplo.com`
  - Consultor: `consultor@exemplo.com`
  - Senha: `teste123`
