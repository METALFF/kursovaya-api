# Warehouse — модульный frontend

Frontend на нативных HTML/CSS/JavaScript ES modules. Внешний вид выдержан в выбранном референсе: светлая минималистичная тема, двухуровневая навигация, карточки статистики, таблицы и компактные действия.

## Структура
- `index.html` — оболочка документа.
- `css/styles.css` — дизайн и адаптивность.
- `js/main.js` — маршрутизация между разделами.
- `js/core/api.js` — fetch, JWT, обработка ошибок.
- `js/core/config.js` — базовый URL API и конфигурация.
- `js/core/utils.js` — форматирование и общие функции.
- `js/components/` — layout, модальные окна, уведомления.
- `js/pages/` — отдельные модули страниц.

## Установка в проект
Скопируй содержимое папки frontend в `public` проекта. В Express добавь:
```js
import path from "node:path";
import { fileURLToPath } from "node:url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "../public")));
```
Размести static middleware после `express.json()` и перед API routers. Открывай `http://localhost:3000`.

## Обязательно сверить с backend
В `js/core/config.js` выставлен `http://localhost:3000/api`.
Предполагаемые endpoints:
- `POST /auth/login` возвращает `token` или `accessToken`; пользователь загружается через `GET /auth/me` (если endpoint отсутствует, UI продолжит работать с JWT).
- Products: `/products`, `/:id`, `/:id/archive`, `/:id/restore`.
- Categories, suppliers, users: стандартные GET/POST/PATCH `/:id`.
- Supplies: `POST /supplies`, `POST /supplies/:id/items`, `PATCH /supplies/:id/post`, `PATCH /supplies/:id/cancel`.
- Movements: `GET /stock-movements`.

Сопоставь endpoints и поля с фактическими routers/controllers курсовой. Нельзя гарантировать интеграцию без проверки твоего текущего кода API: если endpoint или response shape отличается, правится соответствующий модуль страницы или `config.js`.

Пользовательские роли: API продолжает быть источником прав доступа; не полагайся только на скрытие кнопок в браузере. Все защищённые запросы отправляют `Authorization: Bearer JWT`, если токен сохранён в localStorage как `token` или `accessToken`.
