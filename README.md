# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

Kanban Task Manager (React)

A Kanban-style task management application built using React JS that allows users to create, organize, edit, delete, and move tasks between different columns using drag-and-drop.
The application focuses on clean UI, smooth user experience, and local data persistence.

Live Features
 $ - Task Board Layout

Three Kanban columns:
To Do
In Progress
Done

Tasks are displayed as cards with title and description.

Responsive layout built using TailwindCSS.

$ -  Add / Edit / Delete Tasks

Single form to add tasks with:
Task Title
Description
Status (Category dropdown)
Edit tasks using a modal popup.
Delete tasks directly from the task card.

$ -  Drag and Drop

Implemented using dnd-kit.
Tasks can be dragged and dropped between columns.
Task status updates automatically on drop.

$ -  Data Persistence

Tasks are stored in localStorage.
Data remains intact even after page refresh.

$ -  Tech Stack Used

React JS
TailwindCSS (for UI & styling)
Context API (global state management)
React Hooks (useState, useEffect, useContext)
dnd-kit (drag and drop functionality)
localStorage (data persistence)
Vite (development & build tool)

This project demonstrates a complete Kanban Task Management System using modern React practices.
It fulfills all the requirements specified, including UI enhancement, drag-and-drop interaction, state management, and data persistence.



