const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Мой первый сервер на Node.js работает!\n');
});

server.listen(3000, '127.0.0.1', () => {
    console.log('Сервер запущен! Открой браузер и перейди по адресу: http://127.0.0.1:3000');
});
//нажать "ctrl + c" в терминале чтобы завершить текущий процесс