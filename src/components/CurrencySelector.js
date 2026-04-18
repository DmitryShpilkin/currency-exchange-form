// Импортируем React и хук useState для управления состоянием компонента
import React, { useState } from 'react';

/**
 * CurrencySelector — компонент для выбора валюты и ввода суммы.
 * @param {function} onCurrencyChange — колбэк, вызываемый при изменении валюты или суммы.
 *  Получает два аргумента: выбранная валюта и введённая сумма.
 */
const CurrencySelector = ({ onCurrencyChange }) => {
  // Состояние для хранения выбранной валюты (по умолчанию — USD)
const [currency, setCurrency] = useState('USD');
  // Состояние для хранения введённой суммы (по умолчанию — пустая строка)
const [amount, setAmount] = useState('');

/**
   * handleCurrencyChange — обработчик события изменения валюты.
   * @param {object} e — объект события React.
   */
const handleCurrencyChange = (e) => {
    // Получаем новое значение валюты из события
    const newCurrency = e.target.value;
    // Обновляем локальное состояние валюты
    setCurrency(newCurrency);
    // Вызываем внешний обработчик, передавая новую валюту и текущую сумму
    onCurrencyChange(newCurrency, amount);
};

/**
   * handleAmountChange — обработчик события изменения суммы.
   * @param {object} e — объект события React.
   */
const handleAmountChange = (e) => {
    // Получаем новое значение суммы из события
    const newAmount = e.target.value;
    // Обновляем локальное состояние суммы
    setAmount(newAmount);
    // Вызываем внешний обработчик, передавая текущую валюту и новую сумму
    onCurrencyChange(currency, newAmount);
};

return (
    <div className="currency-selector">
      {/* Подпись к полю выбора валюты */}
    <label>Валюта</label>
      {/* Выпадающий список для выбора валюты */}
    <select value={currency} onChange={handleCurrencyChange}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="RUB">RUB</option>
    </select>

      {/* Подпись к полю ввода суммы */}
    <label>Сумма</label>
      {/* Поле ввода для суммы */}
    <input
        type="number"
        value={amount}
        onChange={handleAmountChange}
        placeholder="Введите сумму"
    />
    </div>
);
};

export default CurrencySelector;