/*
import React, { useState } from 'react';

  ПЕРВЫЙ ПРОЕКТ -------------------------------------------
function App() {
   return (
    <div>
      <h1>🍕 Привет, я учу любимый React!</h1>
      <p>Это моё первое приложение.</p>
      <p>Сегодня я узнала про компоненты!</p>
      <img src="https://reactjs.org/logo-og.png" alt="React Logo" width="200" />
    </div>
  );

  ВТОРОЙ ПРОЕКТ -------------------------------------------
  // 1. СОСТОЯНИЕ (state) — это данные, которые React запоминает
  // count — переменная с числом
  // setCount — функция для изменения count
  const [calories, setCount] = useState(0);

  // 2. ФУНКЦИИ-ОБРАБОТЧИКИ (что делать при клике)
  const increase = () => {
    setCount(calories + 500); // увеличить на 1
  };
  const decrease = () => {
    setCount(calories - 200); // уменьшить на 1
  };
  const reset = () => {
    setCount(0); // сбросить в 0
  };

  // 3. РЕНДЕР (что показывать на экране)
  return (
    <div style={styles.container}>
      <h1>Счётчик</h1>
      <h2>{calories}</h2>
      {calories > 2000 && <p>🔥 Ого, много!</p>}  //{ Показывать, если count > 10 }
      <div>
        <button onClick={increase} style={styles.button}>🍕 Пицца</button>
        <button onClick={decrease} style={styles.button}>🥗 Салат</button>
        <button onClick={reset} style={{...styles.button, backgroundColor: '#f44336'}}>♻️</button>
      </div>
    </div>
  );
}

// 4. СТИЛИ (объекты для красоты)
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
    borderRadius: '5px',
    //width: '100px'
  }
};

export default App;

  //ТРЕТИЙ ПРОЕКТ -------------------------------------------
import React, { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  // Добавить дело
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

  // Удалить дело
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Удалить все дела
  const deleteAllTodo = () => {
    if (window.confirm('Удалить все дела?')) {
      setTodos([]);
    }
  };

  // Переключить статус
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Фильтрация
  const filteredTodos = todos.filter(todo => {
    if (filter === 'done') return todo.completed;
    if (filter === 'active') return !todo.completed;
    return true;
  });

  return (
    <div style={styles.container}>
      <h1>📝 Мой список дел</h1>

      // Поле ввода и кнопки
      <div style={styles.inputContainer}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Введите дело..."
          style={styles.input}
        />
        <button onClick={addTodo} style={styles.addButton}>
          ➕ Добавить
        </button>
        <button onClick={deleteAllTodo} style={styles.deleteAllButton}>
          🗑️ Очистить всё
        </button>
      </div>

      // Кнопки фильтрации (ОДИН РАЗ, с подсветкой)
      <div style={styles.filterContainer}>
        <button
          onClick={() => setFilter('all')}
          style={{
            ...styles.filterButton,
            backgroundColor: filter === 'all' ? '#4CAF50' : '#ddd',
            color: filter === 'all' ? 'white' : '#333'
          }}
        >
          📋 Все
        </button>
        <button
          onClick={() => setFilter('done')}
          style={{
            ...styles.filterButton,
            backgroundColor: filter === 'done' ? '#4CAF50' : '#ddd',
            color: filter === 'done' ? 'white' : '#333'
          }}
        >
          ✅ Выполненные
        </button>
        <button
          onClick={() => setFilter('active')}
          style={{
            ...styles.filterButton,
            backgroundColor: filter === 'active' ? '#4CAF50' : '#ddd',
            color: filter === 'active' ? 'white' : '#333'
          }}
        >
          ⬜ Активные
        </button>
      </div>

      // Статистика
      <p style={styles.stats}>
        Всего: {todos.length} |
        Выполнено: {todos.filter(t => t.completed).length} |
        Активных: {todos.filter(t => !t.completed).length}
      </p>

      // Список дел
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
              <button
                onClick={() => deleteTodo(todo.id)}
                style={styles.deleteButton}
              >
                ✖ Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '500px',
    margin: '50px auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  inputContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  },
  input: {
    flex: 1,
    padding: '10px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '5px'
  },
  addButton: {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  deleteAllButton: {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  filterContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    justifyContent: 'center'
  },
  filterButton: {
    padding: '8px 16px',
    fontSize: '14px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  },
  stats: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '10px',
    textAlign: 'center'
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    fontSize: '18px'
  },
  list: {
    listStyle: 'none',
    padding: 0
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px',
    marginBottom: '10px',
    backgroundColor: 'white',
    borderRadius: '5px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  todoText: {
    cursor: 'pointer',
    fontSize: '16px',
    flex: 1
  },
  deleteButton: {
    padding: '5px 10px',
    fontSize: '14px',
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  }
};

export default App;
  //ТРЕТИЙ ДОПОЛНИТЕЛЬНЫЙ ПРОЕКТ С SVG ГРАФИКОЙ -------------------------------------------
import React, { useState } from 'react';

export default function App() {
  // --- Состояние ToDo приложения ---
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  // --- Функции управления задачами ---
  const addTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
    setInputValue('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearAll = () => {
    setTodos([]);
  };

  // --- Фильтрация ---
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true; // 'all'
  });

  // --- Константы для генерации цветочков на фоне ---
  // Каждая строка задает: [отступ слева %, отступ сверху %, цвет лепестков, скорость вращения в сек]
  const flowerStyles = [
    { left: '10%', top: '15%', color: '#64b5f6', duration: '25s' }, // Голубой
    { left: '85%', top: '10%', color: '#f48fb1', duration: '30s' }, // Розовый
    { left: '75%', top: '75%', color: '#e57373', duration: '22s' }, // Красный
    { left: '15%', top: '70%', color: '#f50057', duration: '28s' }, // Фуксия
    { left: '50%', top: '85%', color: '#64b5f6', duration: '35s' }, // Голубой
    { left: '80%', top: '45%', color: '#f50057', duration: '20s' }, // Фуксия
    { left: '5%', top: '45%', color: '#e57373', duration: '32s' },  // Красный
  ];

  return (
    <div style={styles.container}>
      // Стили и СVA-анимация вращения
      <style>{`
        @keyframes slow-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .flower {
          animation: slow-spin linear infinite;
        }
        .todo-item:hover {
          background-color: #ffe4ec;
        }
      `}</style>

      // --- Цветочный фон --- 
      {flowerStyles.map((f, index) => (
        <div 
          key={index} 
          className="flower"
          style={{
            ...styles.flowerWrapper,
            left: f.left,
            top: f.top,
            animationDuration: f.duration
          }}
        >
          // СВГ-иконка правильного пятилистника с желтым центром
          <svg width="60" height="60" viewBox="0 0 100 100">
            // 5 лепестков по формуле правильного пятиугольника
            <circle cx="50" cy="23" r="18" fill={f.color} />
            <circle cx="76" cy="41" r="18" fill={f.color} />
            <circle cx="66" cy="72" r="18" fill={f.color} />
            <circle cx="34" cy="72" r="18" fill={f.color} />
            <circle cx="24" cy="41" r="18" fill={f.color} />
            // Желтый центр
            <circle cx="50" cy="50" r="15" fill="#ffeb3b" />
          </svg>
        </div>
      ))}

      // --- Интерфейс приложения --- 
      <div style={styles.card}>
        <h1 style={styles.title}>🌸 Мой список дел</h1>
        
        // Форма ввода 
        <form onSubmit={addTodo} style={styles.form}>
          <input
            type="text"
            placeholder="Что нужно сделать?..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.addButton}>Добавить</button>
        </form>
        // Панель фильтров и управления
        <div style={styles.filterBar}>
          <button 
            onClick={() => setFilter('all')} 
            style={{...styles.filterBtn, fontWeight: filter === 'all' ? 'bold' : 'normal', backgroundColor: filter === 'all' ? '#f48fb1' : '#fff'}}
          >
            Все
          </button>
          <button 
            onClick={() => setFilter('active')} 
            style={{...styles.filterBtn, fontWeight: filter === 'active' ? 'bold' : 'normal', backgroundColor: filter === 'active' ? '#f48fb1' : '#fff'}}
          >
            Активные
          </button>
          <button 
            onClick={() => setFilter('completed')} 
            style={{...styles.filterBtn, fontWeight: filter === 'completed' ? 'bold' : 'normal', backgroundColor: filter === 'completed' ? '#f48fb1' : '#fff'}}
          >
            Выполненные
          </button>
        </div>

        //Список задач
        <div style={styles.todoList}>
          {filteredTodos.length === 0 ? (
            <p style={styles.emptyText}>Список пуст 🐾</p>
          ) : (
            filteredTodos.map(todo => (
              <div key={todo.id} className="todo-item" style={styles.todoItem}>
                <label style={styles.todoLabel}>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    style={styles.checkbox}
                  />
                  <span style={{
                    ...styles.todoText,
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#aaa' : '#333'
                  }}>
                    {todo.text}
                  </span>
                </label>
                <button onClick={() => deleteTodo(todo.id)} style={styles.deleteBtn}>❌</button>
              </div>
            ))
          )}
        </div>

        // Кнопка глобальной очистки
        {todos.length > 0 && (
          <button onClick={clearAll} style={styles.clearAllBtn}>🗑️ Удалить все дела</button>
        )}
      </div>
    </div>
  );
}
// --- Inline-стили для кастомизации интерфейса ---
const styles = {
  container: {
    position: 'relative',
    width: '100%',
    minHeight: '100vh',
    backgroundColor: '#ffe0e9', // Нежно-розовый фон страницы
    fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    padding: '20px',
    boxSizing: 'border-box',
  },
  flowerWrapper: {
    position: 'absolute',
    pointerEvents: 'none', // Чтобы цветочки не мешали кликать по кнопкам
    zIndex: 1,
  },
  card: {
    position: 'relative',
    zIndex: 2, // Карточка поверх цветочков
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: '20px',
    padding: '30px',
    width: '100%',
    maxWidth: '450px',
    boxShadow: '0 10px 25px rgba(245, 0, 87, 0.1)',
  },
  title: {
    textAlign: 'center',
    color: '#d81b60',
    fontSize: '28px',
    margin: '0 0 20px 0',
  },
  form: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
  },
  input: {
    flex: 1,
    padding: '12px 15px',
    borderRadius: '10px',
    border: '2px solid #f8bbd0',
    outline: 'none',
    fontSize: '16px',
    transition: 'border-color 0.2s',
  },
  addButton: {
    backgroundColor: '#e91e63',
    color: '#fff',
    border: 'none',
    padding: '0 20px',
    borderRadius: '10px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  filterBar: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '5px',
    marginBottom: '20px',
  },
  filterBtn: {
    flex: 1,
    padding: '8px 5px',
    border: '1px solid #f8bbd0',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#c2185b',
    transition: 'all 0.2s',
  },
  todoList: {
    maxHeight: '300px',
    overflowY: 'auto',
    marginBottom: '20px',
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    fontStyle: 'italic',
  },
  todoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 10px',
    borderBottom: '1px solid #fbc4d6',
    borderRadius: '6px',
    transition: 'background-color 0.2s',
  },
  todoLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flex: 1,
    cursor: 'pointer',
  },
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
    accentColor: '#e91e63',
  },
  todoText: {
    fontSize: '16px',
    wordBreak: 'break-word',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    padding: '0 5px',
  },
  clearAllBtn: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#fff',
    color: '#d81b60',
    border: '2px dashed #f48fb1',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
    transition: 'background-color 0.2s',
  }
}; 

//ЧЕТВЕРТЫЙ ПРОЕКТ ТАЙМЕР
import React, { useState, useEffect } from 'react';

function App() {
  // 1. СОСТОЯНИЯ
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [inputMinutes, setInputMinutes] = useState('');
  const [hasShownMinuteAlert, setHasShownMinuteAlert] = useState(false); // чтобы предупреждение показывалось только 1 раз

  // 2. ЭФФЕКТ (таймер)
  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000); // ← вернула 1000 (1 секунда)
    } else {
      clearInterval(interval);
    }

    return () => {
      clearInterval(interval);
    };
  }, [isRunning]);

  // 3. ЭФФЕКТ (предупреждение о минуте)
  useEffect(() => {
    if (seconds === 60 && !hasShownMinuteAlert) {
      alert('⏰ Прошла минута!');
      setHasShownMinuteAlert(true); // больше не показываем
    }
  }, [seconds, hasShownMinuteAlert]);

  // 4. ФУНКЦИИ-ОБРАБОТЧИКИ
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
    setHasShownMinuteAlert(false); // сбрасываем флаг предупреждения
  };

  // 5. УСТАНОВИТЬ ВРЕМЯ ИЗ ПОЛЯ ВВОДА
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
      setHasShownMinuteAlert(false); // сбрасываем флаг, чтобы предупреждение сработало для нового времени
    } else {
      alert('Пожалуйста, введите положительное число минут');
    }
  };

  // 6. ФОРМАТИРОВАНИЕ ВРЕМЕНИ
  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  // 7. РЕНДЕР
  return (
    <div style={styles.container}>
      <h1>⏱️ Таймер</h1>

      <div style={styles.timerDisplay}>
        {formatTime(seconds)}
      </div>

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

// 8. СТИЛИ
const styles = {
  container: {
    maxWidth: '400px',
    margin: '50px auto',
    padding: '30px',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  timerDisplay: {
    fontSize: '60px',
    fontWeight: 'bold',
    color: '#333',
    margin: '30px 0',
    fontFamily: 'monospace'
  },
  inputContainer: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginBottom: '20px'
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    width: '150px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    textAlign: 'center'
  },
  setTimeButton: {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#2196F3',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  },
  buttonContainer: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center',
    marginBottom: '20px'
  },
  button: {
    padding: '12px 30px',
    fontSize: '18px',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  },
  status: {
    fontSize: '16px',
    color: '#666',
    marginBottom: '5px'
  },
  info: {
    fontSize: '14px',
    color: '#999'
  }
};

export default App; */

// ПЯТЫЙ ПРОЕКТ КАЛЬКУЛЯТОР
import React, { useState } from 'react';

function App() {
  // 1. СОСТОЯНИЯ
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);
  const [operation, setOperation] = useState('');

  // 2. ФУНКЦИЯ ВЫЧИСЛЕНИЯ
  const calculate = (operator) => {
    // Проверяем, что оба поля заполнены
    if (num1 === '' || num2 === '') {
      alert('Пожалуйста, введите оба числа');
      return;
    }

    // Преобразуем строки в числа
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    // Проверяем, что введены корректные числа
    if (isNaN(a) || isNaN(b)) {
      alert('Пожалуйста, введите корректные числа');
      return;
    }

    let calcResult;
    let operationSymbol;

    // Выполняем операцию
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

    // Сохраняем результат и операцию
    setResult(calcResult);
    setOperation(`${a} ${operationSymbol} ${b} =`);
  };

  // 3. СБРОС
  const resetCalculator = () => {
    setNum1('');
    setNum2('');
    setResult(null);
    setOperation('');
  };

  // 4. РЕНДЕР
  return (
    <div style={styles.container}>
      <h1>🧮 Калькулятор</h1>

      {/* Поля ввода */}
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

      {/* Кнопки операций */}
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

      {/* Кнопка сброса */}
      <div style={styles.resetContainer}>
        <button onClick={resetCalculator} style={styles.resetButton}>
          🔄 Сброс
        </button>
      </div>

      {/* Результат */}
      {result !== null && (
        <div style={styles.resultContainer}>
          <h2 style={styles.operationDisplay}>{operation}</h2>
          <h1 style={styles.resultDisplay}>{result}</h1>
        </div>
      )}

      {/* Подсказка */}
      <p style={styles.hint}>
        {result === null ? 'Введите числа и выберите операцию' : 'Введите новые числа для расчёта'}
      </p>
    </div>
  );
}

// 5. СТИЛИ
const styles = {
  container: {
    maxWidth: '400px',
    margin: '50px auto',
    padding: '30px',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  inputContainer: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginBottom: '20px'
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    width: '120px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    textAlign: 'center'
  },
  buttonContainer: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginBottom: '20px'
  },
  operationButton: {
    padding: '15px 25px',
    fontSize: '24px',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    width: '70px'
  },
  resetContainer: {
    marginBottom: '20px'
  },
  resetButton: {
    padding: '10px 30px',
    fontSize: '16px',
    backgroundColor: '#9E9E9E',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  },
  resultContainer: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '5px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    marginBottom: '20px'
  },
  operationDisplay: {
    fontSize: '20px',
    color: '#666',
    marginBottom: '10px'
  },
  resultDisplay: {
    fontSize: '48px',
    color: '#333',
    margin: 0
  },
  hint: {
    fontSize: '14px',
    color: '#999'
  }
};

export default App;