# mVoter Frontend (Тестовое задание)

Веб-приложение на React для управления динамическими таблицами с возможностью регистрации, авторизации и CRUD-операций над данными.

## 🚀 Особенности

- **Регистрация и авторизация** пользователей с JWT-токенами
- **Управление таблицами** - создание, просмотр списка таблиц
- **Работа с данными** - добавление, редактирование и удаление строк в таблицах
- **Адаптивный дизайн** с использованием Tailwind CSS
- **Современный стек** технологий с TypeScript

## 📁 Структура проекта

```
mvoter_frontend/
├── src/
│   ├── pages/               # Страницы приложения
│   ├── hooks/               # Tansatck Query: кастомные хуки
│   ├── store/               # Redux store и слайсы
│   ├── services/            # API запросы и конфигурация axios
│   ├── validations/         # Zod схемы валидации
│   ├── types/               # TypeScript типы
│   ├── router/              # Маршрутизация с React Router
│   └── App.tsx              # Корневой компонент
├── public/                  # Статические файлы
└── package.json
```

## 🛠 Технологический стек

### Основные зависимости:

- **React 19** - UI библиотека
- **TypeScript** - типизированный JavaScript
- **React Router DOM** - маршрутизация
- **Redux Toolkit** - управление состоянием
- **TanStack Query** - кэширование и синхронизация данных
- **Tailwind CSS** - CSS фреймворк
- **Axios** - HTTP клиент
- **React Hook Form** - работа с формами
- **Zod** - валидация схем данных
- **React Toastify** - уведомления
- **Lucide Icons** - иконки

### Инструменты разработки:

- **Vite** - сборщик проекта
- **ESLint** - линтер кода
- **Prettier** - форматтер кода

## 🚀 Запуск проекта

### Предварительные требования

- Node.js (версия 18.0.0 или выше)
- npm или yarn

### Установка зависимостей

```bash
npm install
# или
yarn install
```

### Настройка окружения

Создайте файл `.env.development` в корне проекта:

```env
VITE_BACKEND_API_URL=/api
```

Создайте файл `.env.production` для продакшена:

```env
VITE_BACKEND_API_URL=http://localhost:8080/api
```

### Команды для разработки

```bash
# Сборка проекта
npm run build

# Запуск в режиме разработки
npm run dev

# Предварительный просмотр собранного проекта
npm run preview

# Проверка кода с ESLint
npm run lint

# Форматирование кода с Prettier
npm run format
```

После запуска `npm run dev` приложение будет доступно по адресу: http://localhost:5173

## 🔗 API Взаимодействие

### Эндпоинты аутентификации

```typescript
// Регистрация
POST /register
Content-Type: application/json
{
  "username": "string",
  "password": "string"
}

// Авторизация
POST /login
Content-Type: application/json
{
  "username": "string",
  "password": "string"
}
// Ответ: { "token": "jwt_token_string" }
```

### Эндпоинты работы с таблицами

```typescript
// Получить список таблиц пользователя
GET /tables
Authorization: Bearer <jwt_token>

// Создать новую таблицу
POST /tables
Authorization: Bearer <jwt_token>
Content-Type: application/json
{
  "name": "string"
}

// Получить данные таблицы
GET /tables/:table_id/rows
Authorization: Bearer <jwt_token>

// Добавить строку в таблицу
POST /tables/:table_id/rows
Authorization: Bearer <jwt_token>
Content-Type: application/json
{
  // динамические поля в зависимости от структуры таблицы
}

// Обновить строку
PUT /tables/:table_id/rows/:row_id
Authorization: Bearer <jwt_token>
Content-Type: application/json
{
  // обновляемые поля
}

// Удалить строку
DELETE /tables/:table_id/rows/:row_id
Authorization: Bearer <jwt_token>
```

## 🎨 Особенности UI/UX

- **Адаптивный дизайн** - работает на всех размерах экранов
- **Интерактивные элементы** с анимациями на hover
- **Система уведомлений** для обратной связи с пользователем
- **Модальные окна** для подтверждения действий
- **Загрузочные состояния** для лучшего UX

## 🔒 Безопасность

- JWT токены сохраняются в localStorage
- Автоматическое перенаправление на страницу авторизации при истечении токена
- Все защищенные маршруты требуют авторизации
- Валидация данных на клиентской стороне с помощью Zod

## 📱 Поддерживаемые браузеры

- Chrome (последние 2 версии)
- Firefox (последние 2 версии)
- Safari (последние 2 версии)
- Edge (последние 2 версии)

## 🚀 Деплой

### Сборка для продакшена

```bash
npm run build
```

Собранные файлы будут в папке `dist/`. Их можно разместить на любом статическом хостинге.

### Рекомендуемые платформы для деплоя:

- **Vercel** - автоматический деплой из GitHub
- **Netlify** - простой деплой статических сайтов
- **GitHub Pages** - бесплатный хостинг для GitHub репозиториев

## 🤝 Разработка

### Код стайл

Проект использует ESLint и Prettier для поддержания единого стиля кода.

```bash
# Проверка линтером
npm run lint

# Автоматическое форматирование
npm run format
```

### Git workflow

1. Создайте ветку для новой функции: `git checkout -b feature/new-feature`
2. Сделайте коммит с описательным сообщением
3. Отправьте изменения: `git push origin feature/new-feature`
4. Создайте Pull Request

## 🐛 Сообщение об ошибках

Если вы обнаружили ошибку или у вас есть предложения по улучшению, создайте issue в репозитории проекта.

---
