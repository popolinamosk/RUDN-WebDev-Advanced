# Proposal: protect-cards

## Контекст

Доска переехала на PostgreSQL. У карточек есть поле `owner_id`, но автором любой карточки становится один и тот же пользователь из константы `CURRENT_USER_ID` в сервисе. Удалить карточку может кто угодно — запрос на `DELETE /cards/:id` не проверяет ни владельца, ни авторизацию.

Вход в приложение уже написан: `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`. Токен JWT хранится в httpOnly cookie `token`. Пользователи имеют роль `user` или `moderator`.

## Проблема

- Создание карточки не привязано к конкретному пользователю.
- Удаление карточки открыто для всех — любой запрос `DELETE` удаляет карточку без проверки владельца.
- Нет разделения прав между пользователями и модераторами.
- PATCH /cards/:id и POST /cards не требуют авторизации.

## Решение

1. **requireAuth** — промежуточная функция, извлекает токен из cookie `token`, проверяет подпись и срок действия. Если токена нет, он невалиден или истёк — 401. При успехе заполняет `req.user = { id: Number(payload.sub), role: payload.role }`. Тип `user` объявляется отдельным файлом через `declare global` (namespace Express, поле необязательное).
2. **GET /cards** — остаётся открытым, без requireAuth.
3. **POST /cards** — требует requireAuth. Автор берётся из `req.user.id`. Константа `CURRENT_USER_ID` удаляется.
4. **DELETE /cards/:id** — требует requireAuth. Владелец удаляет — 204. Чужая карточка — 403 (карточка в базе остаётся). Роль `moderator` — 204. Несуществующая карточка — 404. Негодный id — 400.
5. **PATCH /cards/:id** — требует requireAuth.

В роутах `requireAuth` стоит перед валидацией и перед контроллером. Проверка владения в файле роутов не упоминается.

## Scope

### In scope

- **Сервер**
  - Файл `server/middleware/requireAuth.ts` — чтение cookie `token`, валидация JWT (подпись и срок действия), 401 при отсутствии, невалидности или истечении токена. Заполняет `req.user = { id: Number(payload.sub), role: payload.role }`.
  - Файл типов `server/types/express.d.ts` — `declare global` с `namespace Express` и необязательным полем `user?: { id: number; role: Role }`.
  - `server/routes/cards.routes.ts` — requireAuth на POST, DELETE, PATCH, перед валидацией и контроллером.
  - `server/controllers/cards.controller.ts` — чтение `req.user.id` и `req.user.role`, проверка владельца при удалении, перевод ответа сервиса в статус-коды.
  - `server/services/cards.service.ts` — `create(title, ownerId)` вместо `create(title)`, `remove(id, userId, role)` с проверкой владельца. Константа `CURRENT_USER_ID` удаляется.
  - `server/repositories/cards.repository.ts` — `removeByIdAndCheckOwner(id, ownerId)` — DELETE + проверка владельца, возвращает `true`/`false`.
  - `server/types/card.ts` — добавить поля `ownerId` и `createdAt`.

### Out of scope

- Клиентские изменения (не трогаем).
- Эндпоинт `GET /auth/me`.
- Изменение секрета JWT, настроек cookie, роутов auth.
- PATCH-валидация по владельцу (в следующей теме).

## Impact

- **Новые файлы:** `server/middleware/requireAuth.ts`, `server/types/user.ts` (расширение через `declare global`).
- **Изменённые файлы:** `cards.routes.ts`, `cards.controller.ts`, `cards.service.ts`, `cards.repository.ts`, `types/card.ts`.
- **GET /cards** — без изменений (открытый).
- **Клиент** — без изменений.
