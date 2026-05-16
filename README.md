## Author
Layal

# Todo App

A small, browser-based Todo application built with plain HTML, CSS, and JavaScript.

## Overview

This project provides a simple Todo list you can open in any modern browser. Tasks are stored in the browser's `localStorage` so they persist across page reloads.

## Features

- Add tasks
- Mark tasks complete (toggle)
- Delete tasks
- Persistent storage via `localStorage`

## Files

- `index.html` — app UI
- `style.css` — styling
- `script.js` — app logic and persistence

## Usage

Open the app in your browser by double-clicking `index.html` or serving the folder with a simple HTTP server. Examples:

Using Python 3:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Using VS Code Live Server extension: right-click `index.html` and choose "Open with Live Server".

## Development

- Edit `script.js` to modify behavior.
- Edit `style.css` to change appearance.
- No build step required—just reload the page after making changes.

## Persistence

Tasks are saved to `localStorage` under the key `tasks` as JSON. Clearing browser storage will remove saved tasks.

## Contributing

Small improvements or bug fixes welcome. Open a pull request or fork and submit changes.

## License

This project is provided under the MIT license. Feel free to reuse the code.
