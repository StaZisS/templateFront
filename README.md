# React Template

Современный шаблон React-проекта с TypeScript, Vite, Tailwind CSS и shadcn/ui.

## Технологии

- **React 18** - React с хуками
- **TypeScript** - Полная типизация в strict mode
- **Vite** - Быстрая сборка с HMR
- **Tailwind CSS** - Utility-first стилизация
- **shadcn/ui** - Доступные UI-компоненты
- **TanStack Router** - Типобезопасный роутинг
- **TanStack Query** - Управление серверным состоянием
- **Zustand** - Управление клиентским состоянием

## Быстрый старт

```bash
# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр продакшен-сборки
npm run preview
```

## Структура проекта

```
src/
├── app/                    # Точка входа и провайдеры
│   ├── main.tsx           # Рендер React DOM
│   ├── App.tsx            # Корневой компонент
│   ├── router.tsx         # Конфигурация TanStack Router
│   └── providers/         # Context-провайдеры
│
├── features/              # Feature-модули (domain-driven)
│   └── example/           # Пример структуры фичи:
│       ├── api/           # API-вызовы
│       ├── components/    # Компоненты фичи
│       ├── hooks/         # Хуки фичи
│       ├── store/         # Zustand store (при необходимости)
│       ├── types/         # TypeScript типы
│       └── index.ts       # Публичные экспорты
│
├── layouts/               # Компоненты лейаутов
│   ├── root-layout.tsx
│   ├── main-layout.tsx
│   └── components/
│
├── pages/                 # Компоненты страниц
│
└── shared/                # Общие модули
    ├── components/ui/     # shadcn/ui компоненты
    ├── hooks/             # Общие хуки
    ├── lib/               # Утилиты
    ├── constants/         # Константы
    ├── types/             # Общие типы
    └── styles/            # Глобальные стили
```

## Добавление UI-компонентов

Используйте shadcn CLI для добавления новых компонентов:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
```

## Скрипты

- `npm run dev` - Запуск dev-сервера
- `npm run build` - Сборка для продакшена
- `npm run preview` - Предпросмотр продакшен-сборки
- `npm run lint` - Запуск ESLint
- `npm run lint:fix` - Исправление ошибок ESLint
- `npm run format` - Форматирование через Prettier
- `npm run type-check` - Проверка типов TypeScript
