const fs = require('fs');

const DATA_FILE = 'users.json';

// Проверяем, существует ли файл с данными
if (!fs.existsSync(DATA_FILE)) {
  // Если нет — создаём с пустым массивом
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  console.log('📄 Создан новый файл users.json');
}

// 1. Читаем существующих пользователей
const rawData = fs.readFileSync(DATA_FILE, 'utf8');
const users = JSON.parse(rawData);

console.log('👥 Текущие пользователи:', users);

// 2. Добавляем нового пользователя
const newUser = {
  id: users.length + 1,
  name: 'Анна',
  email: 'anna@example.com',
  createdAt: new Date().toISOString()
};

users.push(newUser);

// 3. Сохраняем обновлённый список
fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
console.log(`✅ Добавлен пользователь: ${newUser.name}`);
console.log('📊 Обновлённый список:', users);