# Warehouse — Система учёта склада

Warehouse - веб-приложение для учёта складских товаров, управления поставщиками, категориями, поставками и движением товаров.

## Возможности

- Авторизация и регистрация пользователей.
- Разграничение прав доступа по ролям `USER` и `ADMIN`.
- Управление товарами и категориями.
- Управление поставщиками и поставками.
- Учёт складских остатков.
- История движения товаров.
- Управление пользователями.
- Архивирование и восстановление пользователей.

## Технологии

**Backend:** Node.js, Express.js, PostgreSQL, Prisma ORM, JWT, bcrypt.

**Frontend:** HTML, CSS, JavaScript (ES Modules).

## Установка и запуск

### 1. Клонирование проекта

```bash
git clone <repository-url>
cd cursovaya
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Настройка окружения

Создайте файл `.env` в корне проекта:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE_NAME?schema=public"
JWT_SECRET="your_secret_key"
JWT_EXPIRES_IN="1d"
PORT=3000
```

Укажите свои данные PostgreSQL.

### 4. Настройка базы данных

```bash
npx prisma generate
npx prisma migrate deploy
```

### 5. Запуск приложения

```bash
npm run dev
```

После запуска приложение будет доступно по адресу:

http://localhost:3000

## Автор

Учебный проект, разработанный в рамках курсовой работы.
