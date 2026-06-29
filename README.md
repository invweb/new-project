# Tauri + Rust Input App

Простое десктопное приложение на **Tauri 2** с двумя полями ввода, кнопкой и отображением результата.

## Технологии

| Технология | Описание |
|---|---|
| **Tauri 2** | Фреймворк для создания десктопных приложений с веб-интерфейсом |
| **Rust** | Backend — обработка данных и Tauri commands |
| **HTML** | Структура фронтенда |
| **CSS** | Стилизация интерфейса (тёмная тема) |
| **JavaScript** | Логика взаимодействия с Tauri API |

## Скриншоты

### Начальное состояние
![Пустые поля](screenshots/app-empty.png)

### С заполненными данными
![С результатом](screenshots/app-filled.png)

## Запуск

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
cargo tauri dev
```

## Структура проекта

```
.
├── frontend/
│   ├── index.html        # HTML-разметка приложения
│   └── app.js            # JavaScript-логика
└── src-tauri/
    ├── src/
    │   ├── lib.rs        # Tauri command (process_data)
    │   └── main.rs       # Точка входа
    ├── tauri.conf.json   # Конфигурация Tauri
    ├── Cargo.toml        # Rust зависимости
    └── icons/            # Иконки приложения
```
