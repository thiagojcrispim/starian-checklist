# StariaN Checklist

Refatoracao fullstack de uma checklist simples com Angular 17 e Laravel 11.

O objetivo deste projeto nao foi adicionar novas funcionalidades, mas reorganizar a aplicacao original para melhorar estrutura, legibilidade, manutencao, testes, responsividade e previsibilidade de execucao.

## Stack

- Backend: PHP 8.2+, Laravel 11, SQLite, PHPUnit, Laravel Pint
- Frontend: Angular 17, TypeScript strict, SCSS, Karma/Jasmine
- Infra: Docker Compose

## Principais Melhorias

- Remocao de closures e funcoes globais das rotas Laravel.
- Separacao da API em `routes/api.php`, sem misturar rotas web e API.
- Persistencia migrada de `storage/tarefas.json` para SQLite/Eloquent.
- Criacao de `TaskController`, `StoreTaskRequest`, `TaskResource`, `TaskService`, `Task` model, migration, factory e testes.
- CORS configurado pelo mecanismo padrao do Laravel.
- Frontend separado em model, service e componentes de feature.
- Remocao de `any`, URL hardcoded no componente, estilos inline e fallback com dados falsos.
- Inclusao de estados de carregamento, vazio, erro, criacao, conclusao e remocao.
- Docker corrigido com `WORKDIR` e volumes coerentes.
- Documentacao de setup, arquitetura, endpoints e testes.

## Decisoes Tecnicas

A arquitetura foi mantida propositalmente enxuta. O projeto original e pequeno, entao foi evitado um desenho enterprise com muitas camadas, interfaces e repositories sem necessidade real.

No backend, a regra de aplicacao ficou em `TaskService`, enquanto entrada HTTP, validacao e serializacao ficaram em classes especificas:

```text
backend/app/
  Http/
    Controllers/Api/TaskController.php
    Requests/StoreTaskRequest.php
    Resources/TaskResource.php
  Models/Task.php
  Services/TaskService.php
```

No frontend, a tela foi organizada por feature:

```text
frontend/src/app/
  core/
    models/task.model.ts
    services/task.service.ts
  features/tasks/
    task-page/
    task-form/
    task-list/
    task-item/
```

Essa divisao melhora testabilidade e manutencao sem exagerar no tamanho da solucao.

## Como Rodar Com Docker

Na raiz do projeto:

```bash
docker compose up --build
```

Servicos:

- Frontend: `http://localhost:4200`
- Backend: `http://localhost:8000`
- API: `http://localhost:8000/api/tarefas`

O container do backend instala dependencias, cria `.env` quando necessario, cria `database/database.sqlite`, executa migrations, seeders e sobe o servidor Laravel.

## Como Rodar Localmente

Backend:

```bash
cd backend
composer install
cp .env.example .env
touch database/database.sqlite
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

Frontend:

```bash
cd frontend
npm ci
npm run start
```

Por padrao o Angular consome `http://localhost:8000/api`, configurado em `frontend/src/environments/environment.ts`.

## API

### Listar tarefas

```http
GET /api/tarefas
```

Resposta:

```json
{
  "data": [
    {
      "id": 1,
      "title": "Tarefa 1",
      "completed": false,
      "createdAt": "2026-07-05T00:00:00+00:00",
      "updatedAt": "2026-07-05T00:00:00+00:00"
    }
  ]
}
```

### Criar tarefa

```http
POST /api/tarefas
Content-Type: application/json
```

Payload:

```json
{
  "title": "Nova tarefa"
}
```

Status esperado: `201 Created`.

### Atualizar status de conclusão

```http
PATCH /api/tarefas/{id}
Content-Type: application/json
```

Payload:

```json
{
  "completed": true
}
```

Status esperado: `200 OK`. Se a tarefa nao existir, a API retorna `404`.

### Remover tarefa

```http
DELETE /api/tarefas/{id}
```

Status esperado: `204 No Content`.

Se a tarefa nao existir, a API retorna `404`.

## Testes E Qualidade

Backend:

```bash
cd backend
composer test
vendor/bin/pint --test
```

Ou via Docker, na raiz:

```bash
docker compose run --rm laravel composer test
docker compose run --rm laravel vendor/bin/pint --test
```

Frontend:

```bash
cd frontend
npm run build
npm run test:ci
```

`npm run test:ci` usa `ChromeHeadless`; em ambientes sem Chrome/Chromium, defina `CHROME_BIN` ou instale um navegador compativel.

## Verificacoes Realizadas

- `docker compose build laravel`
- `docker compose run --rm laravel composer test` (12 testes, incluindo o fluxo de conclusao de tarefa)
- `docker compose run --rm laravel vendor/bin/pint --test`
- `cd frontend && npm ci`
- `cd frontend && npm run build`
- `cd frontend && npm run test:ci` (8 testes, com ChromeHeadless via container com Chromium)

Observacao: `npm run test:ci` compilou os bundles de teste, mas nao iniciou no host atual porque Chrome/Chromium nao esta instalado.
