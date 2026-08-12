/* 
const fs = require('fs');  // подключаем встроенный модуль file system для работы с файлами

// 1. Пишем текст в файл (асинхронно)
fs.writeFile('my-file-1.txt', 'Привет, это мой первый файл, созданный Node.js!\n', (err) => {
  if (err) {
    console.error('Ошибка при записи:', err);
    return;
  }
  console.log('✅ Файл my-file-1.txt успешно создан и записан!');

  // 2. Читаем этот же файл
  fs.readFile('my-file-1.txt', 'utf8', (err, data) => {
    if (err) {
      console.error('Ошибка при чтении:', err);
      return;
    }
    console.log('📄 Содержимое файла:');
    console.log(data);
  });
});

fs.writeFile('todo.txt', 'Купить молоко\nПокормить кота\nВыучить Node.js', 'utf8', (err) => {
  if (err){
    console.eroor('Ошибка записи!', err);
    return;
  }
  console.log('✅ Файл todo.txt УСПЕШНО создан и заполнен!');

  fs.readFile('todo.txt', 'utf8', (err, data) => {
    if (err) {
      console.error('Ошибка чтения!', err);
      return;
    }
    console.log('📄 Содержимое файла:');
    console.log(data);
  });
});
*/

//зачем два раза вводить одинаковый текст, исправляем ситуацию функцией
const fs = require('fs');
function createAndReadFile(filename, content) {
  fs.writeFile(filename, content, 'utf8', (err) => {
    if (err) {
      console.error(`❌ Ошибка при записи ${filename}:`, err);
      return;
    }
    console.log(`✅ Файл ${filename} создан!`);

    fs.readFile(filename, 'utf8', (err, data) => {
      if (err) {
        console.error(`❌ Ошибка при чтении ${filename}:`, err);
        return;
      }
      console.log(`📄 Содержимое ${filename}:`);
      console.log(data);
      console.log('---'); // Разделитель для красоты
    });
  });
}

// Используем функцию для двух файлов
createAndReadFile('my-file-1.txt', 'Привет, это мой первый файл, созданный Node.js!');
createAndReadFile('todo.txt', 'Купить молоко\nПокормить кота\nВыучить Node.js');