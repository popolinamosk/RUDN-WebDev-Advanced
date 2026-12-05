INSERT INTO users (email, display_name, password_hash, role)
VALUES
  ('anna@example.com',  'Анна',  '$2b$10$KVTX3/0jzl3qkiKA3Fhi7.GfU7kV.7eqK5iCK2hgsx6ipWSLZNKXe', 'user'),
  ('boris@example.com', 'Борис', '$2b$10$KVTX3/0jzl3qkiKA3Fhi7.GfU7kV.7eqK5iCK2hgsx6ipWSLZNKXe', 'moderator');

INSERT INTO cards (title, is_done, is_urgent, owner_id)
VALUES
  ('Спроектировать структуру доски', true, false, (SELECT id FROM users WHERE email = 'anna@example.com')),
  ('Подключить доску к серверу', false, true, (SELECT id FROM users WHERE email = 'anna@example.com')),
  ('Добавить фильтр выполненных карточек', false, false, (SELECT id FROM users WHERE email = 'boris@example.com'));
