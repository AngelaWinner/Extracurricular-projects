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
      {calories > 2000 && <p>🔥 Ого, много!</p>}  {/* Показывать, если count > 10 */}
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
| **`onClick`** | Обработка кликов на кнопках |
| **Условный рендеринг** | Отображение элементов по условию |
| **Стилизация** | Использование объектов для CSS-стилей |

---

**Дата выполнения:** Август 2026  
**Среда разработки:** Windows 11 + VS Code  
**Версия React:** 19.0.0 (или твоя версия)
```