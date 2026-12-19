# Nginx como Proxy Reverso com Node.js

Projeto do desafio Full Cycle: Nginx recebe as requisições na porta 8080, encaminha para Node.js, que grava nomes no MySQL e retorna uma lista HTML.

## Pré-requisitos

- Docker Engine ou Docker Desktop
- Docker Compose v2
- Porta 8080 disponível

## Executar

Na raiz do projeto, execute **apenas**:

```bash
docker compose up
```

Aguarde a inicialização dos contêineres e acesse [a aplicação](http://localhost:8080).

Cada acesso à rota `/` insere um nome `Visitante <data-hora>` na tabela `people` e exibe todos os nomes cadastrados sob o título **Full Cycle Rocks!**.

## Estrutura

- `docker-compose.yml`: orquestra MySQL, Node.js e Nginx.
- `node/index.js`: aplicação e criação automática da tabela `people`.
- `node/Dockerfile`: imagem Node.js com dependências instaladas no build.
- `node/package.json`: dependências da aplicação.
- `nginx/nginx.conf`: proxy reverso para `app:3000`.

O código da aplicação é montado por bind mount (`./node:/app`) e as dependências ficam em um volume separado (`node_modules`). Os dados do MySQL persistem no volume `mysql_data`.

O banco possui um healthcheck; o Node só inicia após o banco estar saudável. A tabela é criada automaticamente pelo Node.js antes de abrir a porta HTTP.

## Encerrar

Use `Ctrl+C` ou, em outro terminal, `docker compose down`. Para remover também os dados, use `docker compose down -v` (apaga o banco).

## Publicar

Crie um repositório público e envie estes arquivos para a branch `main`. O link do repositório deve ser fornecido ao avaliador. As senhas no Compose são **apenas para desenvolvimento local** e não devem ser usadas em produção.
