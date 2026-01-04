# Conecta Saberes - Plataforma Colaborativa Acadêmica (UFC)

O **Conecta Saberes** é uma plataforma web desenvolvida como Trabalho de Conclusão de Curso (TCC) para criar e gerenciar espaços de colaboração acadêmica na Universidade Federal do Ceará (UFC). Visa otimizar a comunicação e o suporte pedagógico (monitorias, grupos de estudo, etc.)

## 🚀 Como Executar o Projeto (Ambiente de Desenvolvimento)

Este projeto utiliza **Dev Containers** para padronizar o ambiente de desenvolvimento. Certifique-se de ter o **Docker** e o **VS Code** instalados.

### 1. Configuração Inicial

Na raiz do projeto, crie um arquivo chamado `.env` (baseado no exemplo abaixo). 

> **Nota:** As configurações abaixo estão alinhadas com o arquivo `docker-compose.yml`. Não altere as portas ou credenciais do banco se não souber o que está fazendo, pois isso pode quebrar a conexão entre os contêineres e o Nginx.

```bash
# Banco de Dados
POSTGRES_USER=teste
POSTGRES_PASSWORD=teste
POSTGRES_DB=teste
DATABASE_URL=postgresql://teste:teste@postgres:5432/teste

# Autenticação
JWT_SECRET=segredo_super_seguro_para_desenvolvimento

# Backend
SERVER_PORT=8500

# E-mail (MailHog)
SMTP_HOST=mailhog
SMTP_PORT=1025
SMTP_USER=teste
SMTP_PASS=teste
SMTP_SECURE=false
MAIL_FROM="Conecta Saberes <teste@gmail.com>"

# Frontend
FRONTEND_URL=http://localhost
NEXT_PUBLIC_API_URL=/api
```

### 2. Iniciando o Dev Container

1. Abra a pasta do projeto no **VS Code**.
2. Certifique-se de ter a extensão **Dev Containers** instalada.
3. Pressione `Ctrl+Shift+P` (ou `F1`) e execute o comando:
   `Dev Containers: Reopen in Container` (ou `Recompilar e Reabrir no Conteiner`).

O VS Code irá construir os contêineres e iniciar o ambiente. Isso pode levar alguns minutos na primeira vez.
O contêiner principal (`app`) já executa `pnpm install` ao iniciar, mas você pode rodar manualmente se necessário.

### 3. Preparando o Banco de Dados

Após o contêiner iniciar, abra um terminal integrado no VS Code (que já estará dentro do contêiner) e execute:

```bash
cd backend
pnpm install             # Garante que as dependências estão baixadas
pnpm migration:dev       # Roda as migrações do banco de dados (Prisma)
pnpm genclient           # Gera o cliente Prisma (Type Safety)
```

### 4. Preparando o Frontend

Volte para a raiz e configure o frontend:

```bash
cd ../frontend
pnpm install             # Instala dependências do frontend
```

### 5. Rodando a Aplicação

Para rodar o projeto, você precisará de **dois terminais** abertos dentro do VS Code (ambos no contêiner):

**Terminal 1 (Backend):**
```bash
cd backend
pnpm start:dev
```

**Terminal 2 (Frontend):**
```bash
# Gere o cliente da API (necessário que o backend esteja rodando ou ao menos compilado, mas o script tenta bater na URL do swagger)
# Nota: Se o backend ainda não estiver de pé, o comando abaixo pode falhar. Aguarde o backend iniciar.
cd frontend
pnpm gen:api-client      # Atualiza o cliente Axios com base no Swagger do backend
pnpm dev
```

### 6. Acessando a Plataforma

Acesse pelo navegador através do **Nginx** (que atua como Proxy Reverso):

👉 **http://localhost**

* O Nginx redireciona o tráfego da raiz `/` para o Frontend.
* O Nginx redireciona o tráfego de `/api` para o Backend.
* O **MailHog** (caixa de entrada de e-mails fake) está disponível em: **http://localhost:8025**

---

## 📚 Documentação do Projeto

### Arquitetura

O projeto adota uma abordagem **Monorepo** com **Clean Architecture** e **DDD (Domain-Driven Design)**.

* **Backend (NestJS)**:
    * Modularizado (`src/modules`) por contextos delimitados (User, Course, CollaborationSpace, etc.).
    * Camadas: Domain, Application, Infrastructure, Presentation.
    * Autenticação JWT e documentação via Swagger (`/swagger`).
    * Banco de dados PostgreSQL com Prisma ORM.

* **Frontend (Next.js)**:
    * App Router com estrutura baseada em features (`features/`).
    * UI com Material UI (MUI) e Tailwind CSS.
    * React Query para gerenciamento de estado assíncrono.
    * Cliente de API gerado automaticamente via OpenAPI.

### Tecnologias

* **Linguagem**: TypeScript
* **Backend**: NestJS, Prisma, PostgreSQL, Passport.js, ClassValidator.
* **Frontend**: Next.js, React, Material UI, Tailwind, React Hook Form, Axios.
* **Infra**: Docker, Docker Compose, Nginx, MailHog.

### Scripts Úteis

#### Backend
| Comando | Descrição |
|---------|-----------|
| `pnpm start:dev` | Inicia o servidor em modo watch |
| `pnpm migration:dev` | Aplica migrações pendentes no banco de dados |
| `pnpm genclient` | Regenera o cliente do Prisma |

#### Frontend
| Comando | Descrição |
|---------|-----------|
| `pnpm dev` | Inicia o servidor de desenvolvimento |
| `pnpm gen:api-client` | Atualiza a SDK de consumo da API baseada no Swagger |

## Estrutura de Diretórios

```
.
├── .devcontainer/      # Configuração do ambiente Docker
├── backend/            # API NestJS
├── frontend/           # Aplicação Next.js
├── nginx/              # Configuração do Proxy Reverso
└── ...
```