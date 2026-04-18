// Импортируем React и хук useState для управления состоянием компонента
import React, { useState } from 'react';

// Импортируем дочерние компоненты для формы
import InputField from './InputField';
import CurrencySelector from './CurrencySelector';

/**
 * ContactForm — основной компонент формы обмена валюты.
 * Собирает данные пользователя, управляет их состоянием и отправляет на сервер.
 */
const ContactForm = () => {
// useState для хранения всех данных формы в одном объекте.
// Инициализируем поля: имя, email, сообщение, валюта (по умолчанию USD), сумма.
const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    currency: 'USD',
    amount: '',
});

/**
   * handleInputChange — универсальный обработчик для полей ввода InputField.
   * Обновляет соответствующее поле в состоянии formData.
   * @param {string} name — имя поля (например, "name", "email").
   * @param {string} value — новое значение поля.
   */
const handleInputChange = (name, value) => {
    // Создаём новый объект состояния, чтобы не мутировать старый
    setFormData({ ...formData, [name]: value });
};

/**
   * handleCurrencyChange — обработчик для компонента CurrencySelector.
   * Обновляет сразу два поля: выбранную валюту и сумму.
   * @param {string} currency — код выбранной валюты (например, "USD").
   * @param {string} amount — введённая пользователем сумма.
   */
const handleCurrencyChange = (currency, amount) => {
    setFormData({ ...formData, currency, amount });
};

/**
   * handleSubmit — обработчик отправки формы.
   * Предотвращает перезагрузку страницы, собирает данные и отправляет их на сервер.
   * 
   * @param {object} e — объект события формы.
   */
const handleSubmit = async (e) => {
    e.preventDefault(); // Отменяем стандартное поведение формы

    // Создаём объект FormData для удобной отправки на сервер (поддерживает файлы)
    const data = new FormData();
    // Добавляем все поля из formData в объект FormData
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));

    try {
    // Отправляем POST-запрос на указанный эндпоинт
    const response = await fetch('https://example.com/api/submit', {
        method: 'POST',
        body: data,
    });

    // Проверяем успешность ответа от сервера
    if (response.ok) {
        alert('Форма успешно отправлена!');
        // Сбрасываем состояние формы после успешной отправки
        setFormData({
        name: '',
        email: '',
        message: '',
        currency: 'USD',
        amount: '',
        });
    } else {
        alert('Ошибка при отправке формы.');
    }
    } catch (error) {
      // Ловим сетевые или другие ошибки
    console.error('Ошибка:', error);
    alert('Ошибка при отправке формы.');
    }
};

return (
    <form className="contact-form" onSubmit={handleSubmit}>
    <h2>Обмен валюты</h2>
    
      {/* Поля ввода для имени, email и сообщения */}
    <InputField
        label="Имя"
        type="text"
        name="name"
        placeholder="Введите ваше имя"
        onChange={handleInputChange}
    />

    <InputField
        label="Email"
        type="email"
        name="email"
        placeholder="Введите ваш email"
        onChange={handleInputChange}
    />

    <InputField
        label="Сообщение"
        type="text"
        name="message"
        placeholder="Введите сообщение"
        onChange={handleInputChange}
    />

      {/* Компонент для выбора валюты и суммы */}
    <CurrencySelector onCurrencyChange={handleCurrencyChange} />

      {/* Кнопка отправки формы */}
    <button type="submit">Отправить заявку</button>
    </form>
);
};

export default ContactForm;