# Smart Task Manager

A simple React task manager built with Vite. It lets you add tasks, search them, mark them complete, delete them, and view quick task stats.

## Tech Stack

- React
- Vite
- React Icons

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  components/
    cards/
    layout/
    tasks/
  pages/
  styles/
```

Tasks are stored in the browser's `localStorage`, so they persist between page reloads on the same device.
