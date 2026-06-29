# Tauri + Rust Input App

A simple desktop application built with **Tauri 2** featuring two input fields, a button, and a result display area.

## Technologies

| Technology | Description |
|---|---|
| **Tauri 2** | Desktop application framework with a web-based UI |
| **Rust** | Backend — data processing and Tauri commands |
| **HTML** | Frontend markup |
| **CSS** | UI styling (dark theme) |
| **JavaScript** | Frontend logic and Tauri API interaction |

## Screenshots

### Empty State
![Empty fields](screenshots/app-empty.png)

### With Data
![With result](screenshots/app-filled.png)

## Getting Started

```bash
# Install dependencies
npm install

# Run in development mode
cargo tauri dev
```

## Project Structure

```
.
├── frontend/
│   ├── index.html        # Application HTML layout
│   └── app.js            # JavaScript logic
└── src-tauri/
    ├── src/
    │   ├── lib.rs        # Tauri command (process_data)
    │   └── main.rs       # Entry point
    ├── tauri.conf.json   # Tauri configuration
    ├── Cargo.toml        # Rust dependencies
    └── icons/            # Application icons
```
