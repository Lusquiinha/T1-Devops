# Como rodar com Docker

Esta pasta contém a versão da aplicação preparada para subir com Docker e Docker Compose.

## Pré-requisitos

- Docker
- Docker Compose

## Execução com Makefile

Na raiz desta pasta, rode:

```bash
make setup
make up
```

O comando `make setup` copia os arquivos `.env` e monta as imagens. O comando `make up` sobe os containers.

Para parar a aplicação:

```bash
make down
```

Para reiniciar:

```bash
make restart
```

## Execução sem Makefile

Se preferir não usar o Makefile, execute os comandos manualmente:

```bash
cp ./back-consultoria/.env.example ./back-consultoria/.env
cp ./front-consultoria/.env.example ./front-consultoria/.env
docker compose build
docker compose up -d
```

Para encerrar:

```bash
docker compose down
```

## Acesso

- Frontend: `http://localhost`
- Acesso padrão:
  - Cliente: `cliente@exemplo.com`
  - Consultor: `consultor@exemplo.com`
  - Senha: `teste123`
