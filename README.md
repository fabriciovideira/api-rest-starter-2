# 🚀 API Rest Starter 2

Uma base sólida e moderna para construir APIs com Node.js.

Essa starter foi criada para evitar o retrabalho de sempre configurar tudo do zero.
Aqui você já começa com autenticação, validação, documentação e boas práticas prontas.

---

## 🧠 Stack utilizada

- ⚡ Fastify
- 🧪 Zod (validação)
- 🗄️ Prisma ORM
- 🔐 Better Auth
- 📚 Swagger + Scalar
- 🧹 ESLint + Prettier
- 📦 pnpm
- 🐳 Docker

---

## 📦 O que já vem pronto

- Estrutura modular (modules)
- Padrão de resposta da API
- Tratamento global de erros
- Validação de `.env` com Zod
- Autenticação com Better Auth
- Rotas protegidas
- Health check da aplicação e banco
- Documentação automática (Swagger + Scalar)
- Organização automática de imports

---

## 🚀 Como rodar o projeto

### 1. Instalar dependências

```bash
pnpm install
```

---

### 2. Configurar ambiente

```bash
cp .env.example .env
```

Preencha as variáveis conforme necessário.

---

### 3. Prisma

Gerar client:

```bash
pnpm prisma:generate
```

Rodar migrations:

```bash
pnpm prisma:migrate
```

---

### 4. Better Auth

Gerar schema do auth:

```bash
pnpm dlx auth@latest generate
```

Depois rode novamente:

```bash
pnpm prisma:generate
pnpm prisma:migrate
```

---

### 5. Rodar aplicação

```bash
pnpm dev
```

---

## 📚 Documentação

Após subir o projeto:

- Swagger UI:
  👉 http://localhost:3333/docs

- OpenAPI JSON:
  👉 http://localhost:3333/docs/json

---

## 🔐 Rotas base

Essa starter já vem com algumas rotas prontas:

- `GET /health` → saúde da aplicação
- `GET /health/db` → saúde do banco
- `GET /me` → usuário autenticado
- `GET /system/protected` → rota protegida de exemplo

💡 A rota `/system/protected` é apenas exemplo e pode ser removida sem impacto.

---

## 🧩 Estrutura do projeto

```bash
src/
 ├ app/
 ├ config/
 ├ hooks/
 ├ modules/
 ├ plugins/
 ├ shared/
```

- **modules/** → funcionalidades da API
- **shared/** → utilitários e padrões
- **plugins/** → plugins do Fastify
- **hooks/** → error handler, not found, etc

---

## ⚙️ Variáveis de ambiente

- `DATABASE_URL` → conexão principal com o banco
- `DB_*` → variáveis auxiliares (Docker/scripts)
- `BETTER_AUTH_SECRET` → segredo do auth
- `BETTER_AUTH_URL` → URL base da API

⚠️ `DATABASE_URL` é a fonte principal.
Se usar `DB_*`, mantenha consistência.

---

## 🐳 Docker

Subir com Docker:

```bash
docker-compose up -d
```

Build da imagem:

```bash
pnpm docker:build
```

Push da imagem:

```bash
pnpm docker:push
```

---

## 🧠 Filosofia da starter

Essa base foi pensada para:

- ser simples de entender
- evitar overengineering
- acelerar novos projetos
- manter padrão consistente

👉 A ideia é você clonar e começar a construir, não lutar com configuração.

---

## 📌 Observações

- Remova qualquer rota de exemplo antes de ir para produção
- Ajuste o `.env` conforme seu ambiente
- Customize os módulos conforme o projeto

---

## 👊 Conclusão

Se você já sofreu configurando API do zero, essa starter é pra você.

Agora é só clonar, rodar e começar a construir 🚀
