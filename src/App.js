import React from 'react';

// Импортируем основной компонент формы для обмена валюты
import ContactForm from './components/ContactForm';

// Импортируем глобальные стили для всего приложения
import './App.css';

/**
 * App — корневой компонент приложения.
 * Отвечает за общую структуру страницы и рендерит основной функционал.
 */
function App() {
  return (
    <div className="app">
      {/* Рендерим компонент формы обмена валюты */}
      <ContactForm />
    </div>
  );
}

export default App;
