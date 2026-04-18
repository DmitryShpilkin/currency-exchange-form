// Импортируем React и хук useState для управления состоянием компонента
import React, { useState } from 'react';

/**
 * InputField — универсальный компонент поля ввода.
 * @param {string} label — текст для <label> (подпись к полю).
 * @param {string} type — тип <input> (например, "text", "email", "password").
 * @param {string} name — имя поля (используется для идентификации).
 * @param {string} placeholder — текст-подсказка внутри поля.
 * @param {function} onChange — колбэк, вызываемый при изменении значения.
 */
const InputField = ({ label, type, name, placeholder, onChange }) => {
  // useState управляет локальным состоянием значения поля
const [value, setValue] = useState('');

/**
   * handleChange — обработчик события изменения значения в поле.
   * @param {object} e — объект события React.
   */
const handleChange = (e) => {
    // Обновляем локальное состояние компонента
    setValue(e.target.value);
    // Вызываем переданный извне обработчик onChange,
    // передавая имя поля и новое значение
    onChange(name, e.target.value);
};

return (
    // Контейнер для поля ввода и подписи
    <div className="input-field">
      {/* Подпись к полю */}
    <label>{label}</label>
      {/* Поле ввода с переданными и управляемыми свойствами */}
    <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
    />
    </div>
);
};

// Экспортируем компонент для использования в других файлах
export default InputField;