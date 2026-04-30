# Projeto de DevOps - Consultoria

Este repositório reúne duas versões da mesma aplicação de consultoria para a disciplina de DevOps:

- `sem-docker/`: versão para execução local, sem uso de containers.
- `com-docker/`: versão preparada para subir com Docker e Docker Compose.

A aplicação é composta por um backend em NestJS, um frontend em Next.js e um banco PostgreSQL. O objetivo do trabalho foi pegar uma aplicação que funcionava sem Docker e adaptá-la para rodar de forma containerizada.

## Stack da aplicação

### Backend

- NestJS para a API principal.
- TypeORM para acesso ao banco e modelagem das entidades.
- PostgreSQL como banco relacional.
- JWT e Passport para autenticação e autorização.
- AdminJS para painel administrativo.
- Mailer e Nodemailer para envio de e-mails.

### Frontend

- Next.js para a interface web.
- React como base de componentes.

### Infraestrutura

- Docker e Docker Compose para empacotamento e orquestração.
- Makefile para simplificar comandos de setup, build, subida e parada.
- Nginx no frontend containerizado para servir a aplicação.

### Organização do projeto

- `com-docker/` contém a versão preparada para executar com containers.
- `sem-docker/` contém a versão executada localmente, sem Docker na aplicação principal.

## Acesso padrão

Use os seguintes dados para testar a aplicação:

- Cliente: `cliente@exemplo.com`
- Consultor: `consultor@exemplo.com`
- Senha: `teste123`

## Estrutura

- `com-docker/back-consultoria/`: backend preparado para Docker.
- `com-docker/front-consultoria/`: frontend preparado para Docker.
- `sem-docker/back-consultoria/`: backend para execução local.
- `sem-docker/front-consultoria/`: frontend para execução local.

## Como usar

Para cada versão existe um README com os comandos de execução:

- [Como rodar com Docker](com-docker/README.md)
- [Como rodar sem Docker](sem-docker/README.md)
