# Projeto de DevOps - Consultoria

Este repositório reúne duas versões da mesma aplicação de consultoria para a disciplina de DevOps:

- `sem-docker/`: versão para execução local, sem uso de containers.
- `com-docker/`: versão preparada para subir com Docker e Docker Compose.

A aplicação é composta por um backend em NestJS, um frontend em Next.js e um banco PostgreSQL. O objetivo do trabalho foi pegar uma aplicação que funcionava sem Docker e adaptá-la para rodar de forma containerizada.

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
