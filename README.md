# BusinessHub

A lightweight business management dashboard built with React and Vite.

BusinessHub provides a centralized interface for managing customers, projects, and tasks. It includes project details, task tracking, business reports, and profile settings—all wrapped in a clean, responsive dashboard.

This project was built to practice modern React development, component reusability, state management, and building interactive user interfaces.

## Features

### Dashboard

- Centralized application layout with sidebar navigation.
- Page-specific header titles.
- Dedicated sections for business management.

### Customers

- Customer management page.

### Projects

- Create, view, edit, and delete projects.
- Search and filter projects.
- Reusable project cards and forms.
- View detailed project information, including customer, status, budget, and progress.
- View tasks associated with each project.

### Tasks

- Create, view, edit, and delete tasks.
- Assign tasks to projects.
- Track task status and priority.
- View related project information.

### Reports

- Overview of total projects and tasks.
- Completed and in-progress task counts.
- Overall task completion rate.
- Task breakdown by project.
- Report data updates automatically when projects or tasks change.

### Settings

- Edit profile name and email.
- Basic form validation.
- Save confirmation feedback.

## Tech Stack

- **React** — Component-based user interface.
- **Vite** — Development server and build tooling.
- **JavaScript (ES6+)** — Application logic.
- **CSS** — Styling and responsive layouts.
- **PureUI-React** — Custom UI library components, including modal dialogs.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone or download this repository.

2. Open a terminal in the project directory.

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## What I Learned

Building BusinessHub provided practical experience with:

- Managing shared application state with React's `useState`.
- Passing data and callbacks between components using props.
- Implementing CRUD operations with array methods such as `map()` and `filter()`.
- Building reusable forms and components.
- Creating controlled form inputs and handling form submissions.
- Using conditional rendering for modals, confirmation dialogs, and empty states.
- Deriving report metrics from existing application data.
- Keeping related pages synchronized through shared state.

## Project Scope

BusinessHub is a portfolio project focused on core frontend functionality and maintainable React patterns.

Application data is managed in local React state and initialized from sample data. Changes are not persisted after a page refresh.

The project does not currently include a backend, database, authentication, or permanent data storage.

## Future Improvements

Potential improvements for a future iteration include:

- Persistent data storage.
- Backend integration and authentication.
- More comprehensive form validation.
- Additional reporting and analytics.
- Expanded application preferences.

## Author

**Marius Zanou**

Built as part of my ongoing journey in frontend development and software engineering.
