# COMMON — Вариант 16

Веб-приложение бренда **COMMON** (вариант 16 из 30), разработанное на **React 19 + Vite** с использованием чистого CSS на переменных без сторонних UI-библиотек, роутеров и CSS-фреймворков.

## Стек и структура проекта

- **React 19** (`react`, `react-dom`)
- **Vite 6** (`vite`, `@vitejs/plugin-react`)
- **Чистый CSS** на кастомных свойствах (`:root` в `src/styles/variables.css`)

```text
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── styles/
    │   └── variables.css
    ├── constants/
    │   └── navigation.js
    └── components/
        ├── Header/
        │   └── Navbar.jsx
        ├── Hero/
        │   ├── Hero.jsx
        │   ├── HeroCard.jsx
        │   └── HeroContent.jsx
        ├── Features/
        │   └── FeatureCards.jsx
        ├── Sections/
        │   └── SectionPlaceholder.jsx
        └── Modal/
            ├── ContactModal.jsx
            └── SelectionModal.jsx
```

## Требования

- **Node.js** версии `18+` (проверено на `v24.21.0`)
- **npm** (проверено на `11.19.0`)

## Инструкция по запуску

1. Клонируйте репозиторий и перейдите в директорию проекта:

   ```bash
   git clone <url-репозитория>
   cd RPI_common
   ```

2. Установите зависимости:

   ```bash
   npm install
   ```

3. Запустите сервер разработки:

   ```bash
   npm run dev
   ```

4. Соберите продакшен-версию и проверьте предпросмотр:

   ```bash
   npm run build
   npm run preview
   ```

## Измеренные метрики

### Продакшен-сборка (`npm run build`, Vite v6.4.6)

- **Время сборки:** `1.22s`
- **Преобразовано модулей:** `35`
- **Размеры артефактов в `dist/`:**
  - `dist/index.html` — `0.67 kB` (`gzip: 0.37 kB`)
  - `dist/assets/index-yGBGZxic.css` — `7.73 kB` (`gzip: 2.15 kB`)
  - `dist/assets/index-BERN7WnK.js` — `234.47 kB` (`gzip: 73.30 kB`)

### Проверка в браузере (`npm run preview` на `http://127.0.0.1:4173/`)

- Проведена на предыдущей сборке перед приведением геометрии к `RPI_Orbit`:
  - **Ошибки и предупреждения в консоли:** `0`
  - **Сетевые запросы к локальной сборке:** `3` запроса со статусом `200` (`document`, `script`, `stylesheet`).
  - **Проверенные сценарии:** переключение разделов с `aria-current="page"` и `SectionStub`, открытие/закрытие модалок этапов и `ContactModal` (`Escape`, `×`, оверлей), валидация формы и мобильная раскладка `390×844` без горизонтального переполнения.

