const http = require('http');
const url = require('url');
const fs = require('fs');

const server = http.createServer((req, res) => {
  // Парсим URL, чтобы получить путь
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;

  console.log(`🔍 Запрос: ${req.method} ${path}`);

  if (path === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });  // ← заголовки только здесь
    res.end(`
      <h1>🏠 Главная страница</h1>
      <p>Добро пожаловать на мой первый Node.js сервер!</p>
      <ul>
        <li><a href="/about">О нас</a></li>
        <li><a href="/users">Пользователи</a></li>
        <li><a href="/time">Время</a></li>
      </ul>
    `);
  } else if (path === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
      <h1>📖 О нас</h1>
      <p>Этот сервер создан для изучения Node.js.</p>
      <p><a href="/">На главную</a></p>
    `);
  } else if (path === '/users') {
    // Читаем файл с пользователями
    fs.readFile('users-s-r.json', 'utf8', (err, data) => {
      if (err) {
        // Если файл не найден или ошибка чтения
        res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
            <h1>❌ Ошибка сервера</h1>
            <p>Не удалось загрузить список пользователей.</p>
            <p><a href="/">На главную</a></p>
          `);
          return;
      }

      // Преобразуем JSON в массив объектов
      const users = JSON.parse(data);
      // Создаем HTML-список пользователей
      let usersList = '';
      for (let i = 0; i < users.length; i++) {
            usersList += `
                <li>
                    <strong>${users[i].name}</strong>, 
                    ${users[i].age} лет, 
                    г. ${users[i].city}
                </li>
            `;
        }

      // Отправляем ответ
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`
          <h1>👥 Список пользователей</h1>
          <ul>
              ${usersList}
          </ul>
          <p><a href="/">На главную</a></p>
      `);
    });
  } else if (path === '/time') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    const now = new Date();
    res.end(`
      <h1>⏰ Текущее время</h1>
      <p>${now.toLocaleString('ru-RU')}</p>
      <p><a href="/">На главную</a></p>
    `);
  } else {
    // Для всех остальных путей (включая /favicon.ico) — 404
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
      <h1>❌ 404 — Страница не найдена</h1>
      <p>Путь "${path}" не существует.</p>
      <p><a href="/">На главную</a></p>
    `);
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на http://127.0.0.1:${PORT}`);
  console.log('📋 Доступные маршруты:');
  console.log('  - /        Главная');
  console.log('  - /about   О нас');
  console.log('  - /users   Пользователи');
  console.log('  - /time    Время');
});