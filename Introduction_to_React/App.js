import React, { useState } from 'react';

function App() {
  /* return (
    <div>
      <h1>🍕 Привет, я учу любимый React!</h1>
      <p>Это моё первое приложение.</p>
      <p>Сегодня я узнала про компоненты!</p>
      <img src="https://reactjs.org/logo-og.png" alt="React Logo" width="200" />
    </div>
  );*/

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
      {calories > 2000 && <p>🔥 Ого, много!</p>}  {/* Показывать, если count > 10 */}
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