// Projeto acadêmico desenvolvido no Bootcamp Starter da SoulCode viabilizado pela Johnson & Johnson e Hospital Israelita Albert Einstein, para praticar conceitos de desenvolvimento Full Stack, TypeScript, APIs REST e integração com banco de dados. //

# Página 2 — Minha estante de histórias

Uma aplicação Full Stack para organizar livros físicos e digitais, acompanhar leituras e registrar avaliações.

## Funcionalidades

- Cadastro, edição e exclusão de livros.
- Organização de livros físicos e digitais em estantes separadas.
- Registro de gênero, editora, status de leitura e avaliação.
- Atualização automática do status para **LIDO** quando um livro recebe uma avaliação.
- Busca por título e autoria.
- Filtros por gênero e status.
- Exibição dos livros em cards com capas.
- Carregamento progressivo de livros.
- API REST com operações CRUD.
- Persistência dos livros físicos em PostgreSQL.
- Armazenamento temporário dos livros digitais em memória.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- TypeScript
- Node.js
- Express
- PostgreSQL
- API REST

## Como executar o projeto

### 1. Pré-requisitos

- Node.js e npm instalados.
- PostgreSQL instalado e em execução.

### 2. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
cd pagina2
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o banco de dados

Crie um banco de dados no PostgreSQL e execute o arquivo `pagina2_tab-livros.sql` para criar e popular a tabela de livros.

### 5. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, seguindo o modelo:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=seu_banco
```

Substitua os valores pelos dados da sua instalação do PostgreSQL.

**Importante:** o arquivo `.env` contém credenciais e não deve ser enviado ao GitHub.

### 6. Iniciar o servidor

```bash
npx tsx watch server.ts
```

A aplicação ficará disponível em:

```text
http://localhost:3000
```

### 7. Verificar os tipos TypeScript

```bash
npx tsc
```

## Estrutura do projeto

```text
pagina2/
├── capas/
├── .env
├── .gitignore
├── api.js
├── api.ts
├── conexao.ts
├── index.html
├── package.json
├── package-lock.json
├── pagina2_tab-livros.sql
├── script.js
├── server.ts
├── style.css
└── tsconfig.json
```

## Observações

- Os livros físicos são armazenados no PostgreSQL.
- Os livros digitais são mantidos em memória no servidor e são reiniciados quando o servidor é reiniciado.
- As imagens das capas ficam na pasta `capas/`.

---
