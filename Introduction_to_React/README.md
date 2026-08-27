# Изучение React: первый проект

## Описание проекта

Практическая работа по изучению библиотеки React на операционной системе Windows. В ходе работы были освоены базовые навыки разработки интерфейсов: установка окружения, создание React-приложения через `create-react-app`, написание функциональных компонентов, работа с состоянием через хук `useState` и обработка событий.

---

## Цель работы

Изучение процесса установки и настройки React-приложения, освоение базовых концепций: компоненты, JSX, состояние (`state`) и обработка событий (`onClick`).

---

## Ход выполнения работы

### 1. Установка React

Была создана папка для React-проектов и установлено приложение с помощью `create-react-app`.

**Команды:**
```bash
mkdir React-projects
cd React-projects
mkdir my-first-react-app
cd my-first-react-app
npx create-react-app .
npm start
```

**Проверка:** в браузере открылась стандартная страница React с вращающимся логотипом.

---

### 2. Первое React-приложение

Стандартный код `App.js` был заменён на простой компонент, выводящий текст.

**Код компонента:**
```javascript
import React from 'react';

function App() {
  return (
    <div>
      <h1>🍕 Привет, я учу любимый React!</h1>
      <p>Это моё первое приложение.</p>
      <p>Сегодня я узнала про компоненты!</p>
      <img src="https://reactjs.org/logo-og.png" alt="React Logo" width="200" />
    </div>
  );
}

export default App;
```

**Что было освоено:**
- Структура React-компонента (функция, возвращающая JSX)
- Использование JSX (HTML-подобный синтаксис внутри JavaScript)
- Импорт и экспорт компонентов

---

### 3. Интерактивный компонент: Счётчик калорий

Был создан компонент с использованием хука `useState` для хранения и изменения данных.

**Функционал:**
- Кнопка **"🍕 Пицца"** — добавляет 500 калорий
- Кнопка **"🥗 Салат"** — вычитает 200 калорий
- Кнопка **"♻️ Сброс"** — обнуляет счётчик
- При превышении 2000 калорий появляется предупреждение **"🔥 Ого, много!"**

**Код компонента:**
```javascript
import React, { useState } from 'react';

function App() {
  const [calories, setCalories] = useState(0);

  const increase = () => setCalories(calories + 500);
  const decrease = () => setCalories(calories - 200);
  const reset = () => setCalories(0);

  return (
    <div style={styles.container}>
      <h1>Счётчик</h1>
      <h2>{calories}</h2>
      {calories > 2000 && <p>🔥 Ого, много!</p>}
      <div>
        <button onClick={increase} style={styles.button}>🍕 Пицца</button>
        <button onClick={decrease} style={styles.button}>🥗 Салат</button>
        <button onClick={reset} style={{...styles.button, backgroundColor: '#f44336'}}>♻️</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '50px',
    fontFamily: 'Arial, sans-serif'
  },
  button: {
    fontSize: '24px',
    padding: '10px 20px',
    margin: '10px',
    cursor: 'pointer',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '5px'
  }
};

export default App;
```

**Что было освоено:**
- Хук `useState` — хранение данных в компоненте
- Обработка событий `onClick`
- Условный рендеринг (`{calories > 2000 && <p>...</p>}`)
- Стилизация через объекты JavaScript
- Обновление состояния и автоматическая перерисовка интерфейса

---

### 4. Управление списком дел (Todo List)

Был создан компонент для управления списком дел с возможностью добавления, удаления, отметки о выполнении и фильтрации.

**Функционал:**
- **Добавление** — поле ввода и кнопка "Добавить"
- **Удаление** — кнопка "✖ Удалить" у каждого дела
- **Отметка о выполнении** — клик по тексту дела переключает статус
- **Очистка всех дел** — кнопка "🗑️ Очистить всё" с подтверждением
- **Фильтрация** — кнопки "📋 Все", "✅ Выполненные", "⬜ Активные" с подсветкой активного фильтра
- **Статистика** — отображение количества всех, выполненных и активных дел
- **Быстрое добавление** — клавиша Enter в поле ввода

**Код компонента (App.js):**
```javascript
import React, { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  const addTodo = () => {
    if (inputValue.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const deleteAllTodo = () => {
    if (window.confirm('Удалить все дела?')) {
      setTodos([]);
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'done') return todo.completed;
    if (filter === 'active') return !todo.completed;
    return true;
  });

  return (
    <div style={styles.container}>
      <h1>📝 Мой список дел</h1>

      <div style={styles.inputContainer}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Введите дело..."
          style={styles.input}
        />
        <button onClick={addTodo} style={styles.addButton}>➕ Добавить</button>
        <button onClick={deleteAllTodo} style={styles.deleteAllButton}>🗑️ Очистить всё</button>
      </div>

      <div style={styles.filterContainer}>
        <button
          onClick={() => setFilter('all')}
          style={{
            ...styles.filterButton,
            backgroundColor: filter === 'all' ? '#4CAF50' : '#ddd',
            color: filter === 'all' ? 'white' : '#333'
          }}
        >📋 Все</button>
        <button
          onClick={() => setFilter('done')}
          style={{
            ...styles.filterButton,
            backgroundColor: filter === 'done' ? '#4CAF50' : '#ddd',
            color: filter === 'done' ? 'white' : '#333'
          }}
        >✅ Выполненные</button>
        <button
          onClick={() => setFilter('active')}
          style={{
            ...styles.filterButton,
            backgroundColor: filter === 'active' ? '#4CAF50' : '#ddd',
            color: filter === 'active' ? 'white' : '#333'
          }}
        >⬜ Активные</button>
      </div>

      <p style={styles.stats}>
        Всего: {todos.length} |
        Выполнено: {todos.filter(t => t.completed).length} |
        Активных: {todos.filter(t => !t.completed).length}
      </p>

      {filteredTodos.length === 0 ? (
        <p style={styles.empty}>
          {todos.length === 0 ? '🎉 У вас пока нет дел!' : '📭 Нет дел в этом списке'}
        </p>
      ) : (
        <ul style={styles.list}>
          {filteredTodos.map((todo) => (
            <li key={todo.id} style={styles.listItem}>
              <span
                onClick={() => toggleTodo(todo.id)}
                style={{
                  ...styles.todoText,
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? '#999' : '#333'
                }}
              >
                {todo.completed ? '✅' : '⬜'} {todo.text}
              </span>
              <button onClick={() => deleteTodo(todo.id)} style={styles.deleteButton}>✖ Удалить</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Стили (полный код стилей см. в файле App.js)
```

**Что было освоено:**
- **Массивы в `useState`** — хранение списка дел
- **`map()`** — отрисовка каждого элемента списка
- **`filter()`** — удаление элементов и фильтрация списка
- **`onChange`** — обработка ввода текста
- **`onKeyDown`** — обработка нажатия клавиш (Enter)
- **Условный рендеринг** — отображение разных сообщений в зависимости от состояния
- **Стилизация активного фильтра** — подсветка выбранной кнопки

---

Отлично! Давай дополним README проектом №4 (Таймер). Вставь этот блок **после раздела про Todo List** (перед "Запуск проекта").

---

### 5. Таймер с установкой времени

Был создан компонент таймера с возможностью установки времени вручную.

**Функционал:**
- **Запуск/остановка** — кнопки "Старт" и "Стоп"
- **Сброс** — кнопка "Сброс" (обнуляет таймер и останавливает его)
- **Установка времени** — поле ввода минут и кнопка "Установить время"
- **Блокировка полей** — поле ввода и кнопка установки блокируются во время работы таймера
- **Валидация ввода** — проверка, что введено положительное число
- **Форматирование времени** — отображение в формате ММ:СС
- **Предупреждение** — уведомление "⏰ Прошла минута!" при достижении 60 секунд (показывается 1 раз)

**Код компонента (App.js):**
```javascript
import React, { useState, useEffect } from 'react';

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [inputMinutes, setInputMinutes] = useState('');
  const [hasShownMinuteAlert, setHasShownMinuteAlert] = useState(false);

  // Таймер
  useEffect(() => {
    let interval = null;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => {
      clearInterval(interval);
    };
  }, [isRunning]);

  // Предупреждение о минуте
  useEffect(() => {
    if (seconds === 60 && !hasShownMinuteAlert) {
      alert('⏰ Прошла минута!');
      setHasShownMinuteAlert(true);
    }
  }, [seconds, hasShownMinuteAlert]);

  const startTimer = () => {
    if (seconds > 0) {
      setIsRunning(true);
    } else {
      alert('⏱️ Установите время через поле ввода минут');
    }
  };

  const stopTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(0);
    setInputMinutes('');
    setHasShownMinuteAlert(false);
  };

  const setTimeFromInput = () => {
    const trimmedValue = inputMinutes.trim();
    if (trimmedValue === '') {
      alert('Пожалуйста, введите количество минут');
      return;
    }
    const minutes = parseFloat(trimmedValue);
    if (!isNaN(minutes) && minutes > 0) {
      const totalSeconds = Math.floor(minutes * 60);
      setSeconds(totalSeconds);
      setInputMinutes('');
      setHasShownMinuteAlert(false);
    } else {
      alert('Пожалуйста, введите положительное число минут');
    }
  };

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  return (
    <div style={styles.container}>
      <h1>⏱️ Таймер</h1>
      <div style={styles.timerDisplay}>{formatTime(seconds)}</div>
      
      <div style={styles.inputContainer}>
        <input
          type="number"
          value={inputMinutes}
          onChange={(e) => setInputMinutes(e.target.value)}
          placeholder="Введите минуты"
          style={styles.input}
          disabled={isRunning}
        />
        <button
          onClick={setTimeFromInput}
          style={styles.setTimeButton}
          disabled={isRunning}
        >
          ⏱️ Установить время
        </button>
      </div>

      <div style={styles.buttonContainer}>
        {!isRunning ? (
          <button onClick={startTimer} style={{...styles.button, backgroundColor: '#4CAF50'}}>
            ▶️ Старт
          </button>
        ) : (
          <button onClick={stopTimer} style={{...styles.button, backgroundColor: '#ff9800'}}>
            ⏹️ Стоп
          </button>
        )}
        <button onClick={resetTimer} style={{...styles.button, backgroundColor: '#f44336'}}>
          🔄 Сброс
        </button>
      </div>

      <p style={styles.status}>
        Статус: {isRunning ? '🟢 Запущен' : '🔴 Остановлен'}
      </p>
      <p style={styles.info}>
        {seconds > 0 && !isRunning && '⏸️ Нажмите "Старт" чтобы запустить таймер'}
        {seconds === 0 && !isRunning && '⏱️ Введите минуты и нажмите "Старт"'}
      </p>
    </div>
  );
}

// Стили (полный код стилей см. в файле App.js)
```

**Что было освоено:**
- **`useEffect`** — выполнение побочных эффектов (таймеры, интервалы)
- **`setInterval`** — выполнение кода через заданные интервалы
- **`clearInterval`** — остановка интервала
- **Очистка (cleanup)** — функция, возвращаемая из `useEffect`, для предотвращения утечек памяти
- **Массив зависимостей** — управление перезапуском эффекта
- **Управляемые компоненты** — привязка полей ввода к состоянию
- **Валидация данных** — проверка ввода перед использованием
- **Условная блокировка** — `disabled` для полей и кнопок
- **Преобразование данных** — перевод минут в секунды
- **Форматирование времени** — отображение в формате ММ:СС

---

### 6. Калькулятор

Был создан компонент калькулятора с базовыми арифметическими операциями.

**Функционал:**
- **Два поля ввода** — для первого и второго числа
- **Четыре операции**:
  - Сложение (`+`)
  - Вычитание (`−`)
  - Умножение (`×`)
  - Деление (`÷`)
- **Отображение результата** — показывает выражение и результат
- **Сброс** — кнопка "Сброс" очищает все поля
- **Обработка ошибок**:
  - Проверка на пустые поля
  - Проверка на некорректные числа
  - Защита от деления на ноль

**Код компонента (App.js):**
```javascript
import React, { useState } from 'react';

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);
  const [operation, setOperation] = useState('');

  const calculate = (operator) => {
    if (num1 === '' || num2 === '') {
      alert('Пожалуйста, введите оба числа');
      return;
    }

    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      alert('Пожалуйста, введите корректные числа');
      return;
    }

    let calcResult;
    let operationSymbol;

    switch (operator) {
      case 'add':
        calcResult = a + b;
        operationSymbol = '+';
        break;
      case 'subtract':
        calcResult = a - b;
        operationSymbol = '-';
        break;
      case 'multiply':
        calcResult = a * b;
        operationSymbol = '×';
        break;
      case 'divide':
        if (b === 0) {
          alert('❌ Деление на ноль невозможно!');
          return;
        }
        calcResult = a / b;
        operationSymbol = '÷';
        break;
      default:
        return;
    }

    setResult(calcResult);
    setOperation(`${a} ${operationSymbol} ${b} =`);
  };

  const resetCalculator = () => {
    setNum1('');
    setNum2('');
    setResult(null);
    setOperation('');
  };

  return (
    <div style={styles.container}>
      <h1>🧮 Калькулятор</h1>

      <div style={styles.inputContainer}>
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="Первое число"
          style={styles.input}
        />
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Второе число"
          style={styles.input}
        />
      </div>

      <div style={styles.buttonContainer}>
        <button onClick={() => calculate('add')} style={{...styles.operationButton, backgroundColor: '#4CAF50'}}>
          +
        </button>
        <button onClick={() => calculate('subtract')} style={{...styles.operationButton, backgroundColor: '#2196F3'}}>
          −
        </button>
        <button onClick={() => calculate('multiply')} style={{...styles.operationButton, backgroundColor: '#FF9800'}}>
          ×
        </button>
        <button onClick={() => calculate('divide')} style={{...styles.operationButton, backgroundColor: '#f44336'}}>
          ÷
        </button>
      </div>

      <div style={styles.resetContainer}>
        <button onClick={resetCalculator} style={styles.resetButton}>
          🔄 Сброс
        </button>
      </div>

      {result !== null && (
        <div style={styles.resultContainer}>
          <h2 style={styles.operationDisplay}>{operation}</h2>
          <h1 style={styles.resultDisplay}>{result}</h1>
        </div>
      )}

      <p style={styles.hint}>
        {result === null ? 'Введите числа и выберите операцию' : 'Введите новые числа для расчёта'}
      </p>
    </div>
  );
}

// Стили (полный код стилей см. в файле App.js)

export default App;
```

**Что было освоено:**
- **Управляемые компоненты** — привязка полей ввода к состоянию
- **`parseFloat`** — преобразование строки в число
- **`isNaN`** — проверка валидности числа
- **`switch`** — выбор операции
- **Обработка ошибок** — валидация ввода
- **Условный рендеринг** — отображение результата только при его наличии

---

## Запуск проекта

1. Перейти в папку проекта:
```bash
cd my-first-react-app
```

2. Запустить приложение:
```bash
npm start
```

3. Открыть в браузере: [http://localhost:3000](http://localhost:3000)

---

## Итоговый список освоенных навыков

| Навык | Описание |
|-------|----------|
| **Установка React** | `create-react-app`, структура проекта, запуск |
| **Компоненты** | Функциональные компоненты, возвращающие JSX |
| **JSX** | HTML-разметка внутри JavaScript |
| **`useState`** | Хук для хранения состояния компонента |
| **`useEffect`** | Хук для выполнения побочных эффектов (таймеры, запросы) |
| **`onClick`** | Обработка кликов на кнопках |
| **`onChange`** | Обработка ввода текста в полях |
| **`onKeyDown`** | Обработка нажатия клавиш (Enter) |
| **`map()`** | Отрисовка списков из массивов |
| **`filter()`** | Фильтрация и удаление элементов |
| **`setInterval`** | Выполнение кода через интервалы |
| **`clearInterval`** | Остановка интервалов |
| **`parseFloat`** | Преобразование строк в числа |
| **`isNaN`** | Проверка валидности чисел |
| **`switch`** | Условная логика для выбора операции |
| **Условный рендеринг** | Отображение элементов по условию |
| **Стилизация** | Использование объектов для CSS-стилей |
| **Управляемые компоненты** | Привязка полей ввода к состоянию |
| **Валидация** | Проверка пользовательского ввода |
| **Форматирование** | Преобразование данных для отображения |

---

**Дата выполнения:** Август 2026  
**Среда разработки:** Windows 11 + VS Code