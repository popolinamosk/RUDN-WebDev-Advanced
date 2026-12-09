# Отчёт о работе с агентом: protect-cards

**Ветка:** feature/protect-cards · **Коммитов:** 5 · **Период:** 2026-12-08 — 2026-12-09

| Шаг | Что сделал агент | Что я правил руками и почему |
| --- | --- | --- |
| 1.1 | Создан `server/types/express.d.ts` с расширением `Express.Request` (`user?: { id, role }`) | — |
| 1.2 | Создан `server/middleware/requireAuth.ts` — middleware `requireAuth` (cookie → readToken → 401 / req.user) | — |
| 1.3 | В том же файле добавлена функция `currentUser(req)` | — |
| 1.4 | Удалена константа `CURRENT_USER_ID` из `server/services/cards.service.ts` | — |
| 1.5 | Функция `create` в сервисе теперь принимает `ownerId: number` | — |
| 1.6 | Контроллер `createCard` берёт автора через `currentUser(req).id`, тело запроса не читает поля автора | — |
| 1.7 | В `cards.routes.ts` добавлен `requireAuth` перед валидацией и контроллером на `POST /cards` и `PATCH /cards/:id` | — |
| 1.8 | `GET /cards` оставлен без `requireAuth` | — |
| 1.9 | В `cards.repository.ts` добавлена функция `findById(id)` с возвратом `ownerId` | — |
| 1.10 | В сервис добавлен тип `RemoveResult` и функция `remove(id, userId, role)` с проверкой владельца/модератора | — |
| 1.11 | Контроллер `deleteCard` вызывает `remove` и переводит результат в HTTP-коды (204 / 404 / 403) | — |
| 1.12 | В `cards.routes.ts` добавлен `requireAuth` на `DELETE /cards/:id` | — |
| 2 | curl-тесты: GET 200, POST/PATCH/DELETE без входа → 401, чужая карточка → 403, модератор → 204, id 999 → 404, abc → 400, подделанный токен → 401, автор из токена, CURRENT_USER_ID удалён | — |
