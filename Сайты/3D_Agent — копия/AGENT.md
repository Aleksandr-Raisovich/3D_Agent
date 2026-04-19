# Three.js Agent

Профессиональный AI-агент для Three.js разработки с поддержкой шейдеров, оптимизации и интерактивных эффектов.

## Быстрый старт

### Prerequisites
```bash
node --version  # >= 18
npm --version
```

### Установка примеров
```bash
cd example-particle-cloud
npm install
npm run dev
```

## Структура агента

### System Prompt
Файл: `SYSTEM_PROMPT.md`

Содержит системные инструкции для AI модели:
- Роль: Expert Creative Developer & Three.js Architect
- Технический стек: Three.js, R3F, GSAP, GLSL
- Правила оптимизации и архитектуры кода

### Конфигурация MCP
Файл: `AGENT_CONFIG.md`

Инструменты для работы агента:
- Filesystem - создание файлов проекта
- Browser - чтение Three.js документации
- Memory - сохранение контекста проекта

## Доступные примеры проектов

### 1. Interactive Particle Cloud
```bash
cd example-particle-cloud
npm install
npm run dev
```
- 5000 частиц с реакцией на курсор
- Кастомный GLSL шейдер
- GSAP анимация появления
- Attraction effect

## Использование с OpenCode

### Базовые команды
```bash
# Создать новый Three.js проект
npm create vite@latest my-project -- --template vanilla

# Запустить dev сервер  
npm run dev

# Собрать проект
npm run build
```

### Типичные задачи для агента

1. **Создание эффекта частиц**
   - Указать количество частиц (1000-10000)
   - Определить тип взаимодействия (attraction, repulsion, trail)
   - Выбрать стиль (sci-fi, organic, minimal)

2. **3D скролл**
   - Определить контроллер (ScrollControls, generic scroll)
   - Настроить timeline анимации
   - Добавить parallax эффекты

3. **Пост-процессинг**
   - Bloom (свечение)
   - DOF (глубина резкости)
   - Film Grain (зерно)
   - Chromatic Aberration

## Рекомендации по оптимизации

| Параметр | Desktop | Mobile |
|----------|---------|--------|
| Частицы | до 10000 | до 2000 |
| Разрешение | pixelRatio: 2 | pixelRatio: 1 |
| Draw calls | < 50 | < 20 |

## Технические детали

### Shader Tips
- Используйте ShaderMaterial для производительности
- Применяйте size attenuation в вершинном шейдере
- Используйте AdditiveBlending для частиц

### GSAP анимации
- `expo.out` - быстрое появление с затуханием
- `elastic.out` - упругое появление
- `power2.out` - плавное замедление