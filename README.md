# Projeto da Faculdade - LDDM & PDM2

Este projeto é um Simulador de Kanban com Frontend em React e Backend em TypeScript, implementado seguindo TDD e Design Patterns.

## 🚀 Instruções de Configuração (Execução Local)

**Pré-requisitos:**
- Node.js instalado
- Nenhuma conexão com a internet necessária para execução (após `npm install`)

### 1. Configuração do Backend
```bash
cd backend
npm install
npx prisma generate
npx prisma db push  # Cria o banco de dados SQLite local
npm run dev
```
O backend rodará em `http://localhost:3000`.

### 2. Configuração do Frontend
```bash
cd frontend
npm install
npm run dev
```
O frontend rodará em `http://localhost:5173` (ou similar).

## 🧪 Procedimentos de TDD
Seguimos o Desenvolvimento Orientado a Testes (TDD) para os serviços do backend.
1.  **Red**: Escrevemos testes unitários para `AuthService` e `KanbanService` antes da implementação.
    -   Veja `backend/tests/auth.service.spec.ts`
    -   Veja `backend/tests/kanban.service.spec.ts`
2.  **Green**: Implementamos os serviços para passar nos testes.
3.  **Refactor**: Estruturamos o código usando Design Patterns.

Para rodar os testes:
```bash
cd backend
npm test
```

## 🏗️ Design Patterns Utilizados

### 1. Repository Pattern (Padrão Repositório)
-   **Uso**: `UserRepository`, `ColumnRepository`, `CardRepository`.
-   **Propósito**: Desacopla a lógica de negócios do acesso a dados (Prisma). Permite fácil simulação (mocking) em testes.
-   **Localização**: `backend/src/repositories/`

### 2. Service Layer (Camada de Serviço)
-   **Uso**: `AuthService`, `KanbanService`.
-   **Propósito**: Encapsula a lógica de negócios e regras.
-   **Localização**: `backend/src/services/`

### 3. Controller Pattern (Padrão Controlador)
-   **Uso**: `AuthController`, `KanbanController`.
-   **Propósito**: Lida com requisições HTTP, analisa entradas e envia respostas.
-   **Localização**: `backend/src/controllers/`

### 4. Singleton Pattern (Padrão Singleton)
-   **Uso**: `PrismaSingleton`.
-   **Propósito**: Garante uma única instância da conexão do Cliente de Banco de Dados.
-   **Localização**: `backend/src/prisma/client.ts`

### 5. Factory Pattern (Padrão Fábrica - Implícito)
-   **Uso**: Em testes para criar objetos simulados e entidades.

## 📱 Funcionalidades
-   **Implementação de API**: Express + TypeScript.
-   **Autenticação**: Autenticação baseada em JWT.
-   **Banco de Dados**: SQLite (Arquivo local).
-   **CRUD**: Usuários (Atualização/Exclusão de Perfil), Colunas, Cartões.
-   **Permissões**: Middleware protege rotas do Kanban e Usuário.
-   **Simulador de Kanban**: Interface de arrastar e soltar (Drag and Drop).
-   **Responsividade**: Media Queries CSS para suporte móvel.

## 📂 Estrutura do Projeto
-   `backend/`: API, Banco de Dados, Testes.
-   `frontend/`: App React, Componentes de UI.
