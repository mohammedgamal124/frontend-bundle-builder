# Frontend Bundle Builder

A React-based bundle builder application created as a frontend take-home assignment.

## Features

- 4-step accordion bundle builder
- Live review panel
- Variant selection with independent quantities
- Synced quantity steppers
- Automatic total calculation
- Responsive design
- Save system for later using localStorage
- Restore saved configuration after page reload

## Tech Stack

- React
- Vite
- Tailwind CSS
- Context API
- useReducer

## Getting Started

```bash
npm install
npm run dev
```
## Project Structure

```text
src/
├── components/
├── data/
├── hooks/
├── pages/
├── store/
├── utils/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Notes

- The application is fully data-driven using a local JSON file.
- Product variants maintain separate quantities.
- The review panel updates automatically as the bundle changes.
- The saved bundle is persisted in localStorage.