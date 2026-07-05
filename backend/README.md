# Backend

API Laravel 11 para gerenciamento de tarefas.

## Comandos

```bash
composer install
cp .env.example .env
touch database/database.sqlite
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

## Testes

```bash
composer test
vendor/bin/pint --test
```

## Endpoints

- `GET /api/tarefas`
- `POST /api/tarefas`
- `PATCH /api/tarefas/{id}` (`{ "completed": true|false }`)
- `DELETE /api/tarefas/{id}`
