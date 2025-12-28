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

Kanban Board – Task Management App

A modern Kanban-style task management application built with React JS and Tailwind CSS. This project allows users to create, organize, and move tasks across different stages such as To Do, In Progress, and Done using smooth drag-and-drop interactions. All data is stored locally using localStorage, so tasks remain safe even after refreshing the page.

Task Board Layout

$ Three main columns:

1. To Do
2. In Progress
3. Done

Clean and responsive UI

Add / Edit / Delete Tasks

$ Create new tasks with:

1. Title
2. Description
3. Status

Delete tasks easily

$ Drag and Drop

Move tasks between columns using drag-and-drop
Task status updates automatically
Changes are saved instantly

$ Task Details Modal

Click on any task to view full details.
Inline editing of task information.

$ Local Storage Persistence

Tasks are saved in localStorage
Data remains even after page refresh or browser restart

$ Tech Stack

React JS (Vite)
Tailwind CSS (Styling)
React Hooks (useState, useEffect, useContext)
Context API (Global state management)
localStorage (Data persistence)
Drag & Drop (Custom implementation / dnd-kit compatible)



