# Как использовать этот boilerplate

## Что включено

Этот boilerplate содержит минимальную, но полнофункциональную настройку для React приложения с:

### Основные технологии

- **React 19** с TypeScript
- **Redux Toolkit** для управления состоянием
- **Mantine 7** как UI библиотека
- **React Router 7** для навигации
- **Vite 6** как сборщик
- **Tailwind CSS** для стилизации

### Демо фича

Включен простой **Counter** компонент, который демонстрирует:

- Создание Redux slice с actions и selectors
- Использование типизированных хуков Redux
- Интеграцию с Mantine UI компонентами
- Навигацию между страницами

## Структура проекта

```
src/
├── features/counter/          # Пример фичи
│   ├── components/Counter.tsx # UI компонент
│   └── store/counter.slice.ts # Redux логика
├── pages/                     # Страницы приложения
│   ├── HomePage.tsx          # Главная страница
│   └── CounterPage.tsx       # Страница счетчика
├── routes/index.tsx          # Конфигурация роутов
├── shared/store/             # Настройка Redux
│   ├── index.ts             # Конфигурация store
│   └── types.ts             # Типизированные хуки
├── main.tsx                  # Точка входа
└── AppProvider.tsx           # Провайдеры (Redux, Mantine, Router)
```

## Как добавить новую фичу

1. **Создайте папку фичи:**

```
src/features/my-feature/
├── components/
├── store/
└── index.ts
```

2. **Создайте Redux slice:**

```typescript
// src/features/my-feature/store/my-feature.slice.ts
import { createSlice } from '@reduxjs/toolkit';

export const myFeatureSlice = createSlice({
  name: 'myFeature',
  initialState: {
    /* ваше состояние */
  },
  reducers: {
    /* ваши actions */
  },
  selectors: {
    /* ваши selectors */
  },
});
```

3. **Добавьте slice в store:**

```typescript
// src/shared/store/index.ts
import { myFeatureSlice } from '@/features/my-feature/store/my-feature.slice';

export const rootReducer = combineSlices({
  counter: counterSlice.reducer,
  myFeature: myFeatureSlice.reducer, // добавьте здесь
});
```

4. **Создайте компоненты:**

```typescript
// src/features/my-feature/components/MyComponent.tsx
import { useAppSelector, useAppDispatch } from '@/shared/store/types';

export function MyComponent() {
  const data = useAppSelector(/* ваш selector */);
  const dispatch = useAppDispatch();

  return (
    // ваш JSX с Mantine компонентами
  );
}
```

## Полезные паттерны

### Использование Mantine компонентов

```typescript
import { Button, Paper, Title, Group } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';

<Paper p="md" shadow="sm" withBorder>
  <Title order={2}>Заголовок</Title>
  <Group>
    <Button leftSection={<IconPlus size={16} />}>
      Кнопка с иконкой
    </Button>
  </Group>
</Paper>
```

### Работа с Redux

```typescript
// В компоненте
const data = useAppSelector(selectMyData);
const dispatch = useAppDispatch();

const handleClick = () => {
  dispatch(myAction(payload));
};
```

### Навигация

```typescript
import { Link } from 'react-router-dom';

<Button component={Link} to="/my-route">
  Перейти на страницу
</Button>
```

## Расширение

Этот boilerplate легко расширяется:

- Добавьте новые фичи в `src/features/`
- Создайте новые страницы в `src/pages/`
- Добавьте роуты в `src/routes/index.tsx`
- Настройте дополнительные middleware в store
- Кастомизируйте Mantine тему в `AppProvider.tsx`

## Следующие шаги

1. Изучите демо Counter
2. Создайте свою первую фичу
3. Настройте дополнительные инструменты (ESLint, тесты)
4. Добавьте API интеграцию
5. Настройте деплой
