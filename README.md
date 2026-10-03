# BusinessHub

BusinessHub is a lightweight business management dashboard built with React and Vite. It provides a simple interface for managing customers, projects, tasks, reports, and basic profile settings.

The project was built as a portfolio project to practice React fundamentals, component design, state management, reusable forms, and working with derived data.

## Features

### Dashboard

- Business overview
- High-level project and task information

### Customers

- View customer information
- Browse customers within the dashboard

### Projects

- View project information
- Create projects
- Edit projects
- Delete projects
- Search projects
- Filter projects by status
- View individual project details
- View tasks associated with a project

### Tasks

- View tasks
- Create tasks
- Edit tasks
- Delete tasks
- Assign tasks to projects
- Set task status
- Set task priority

### Reports

- Total project count
- Total task count
- Completed task count
- In-progress task count
- Task completion percentage
- Tasks grouped by project

### Settings

- Edit profile name
- Edit email address
- Basic form validation
- Save changes feedback

## Tech Stack

- **React 19**
- **Vite 8**
- **JavaScript (ES6+)**
- **CSS**
- **ESLint**
- **PureUI-React**

### PureUI-React

BusinessHub uses components from **PureUI-React**, a custom React UI component library developed as a separate portfolio project.

PureUI-React is currently located alongside BusinessHub within the same portfolio directory and is imported directly from its source code.

For example:

```jsx
import { Modal } from "../../../pureui-react/src/components/Modal/Modal.jsx";
```

Because of this local relationship, PureUI-React is not currently installed as an npm package dependency.

## Getting Started

### Prerequisites

Make sure you have a recent version of Node.js and npm installed.

### Project Setup

Clone or place the BusinessHub project within the same portfolio directory structure as the PureUI-React project.

The projects are expected to have a structure similar to:

```text
Portfolio/
├── business-hub/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── pureui-react/
│   ├── src/
│   └── ...
│
└── other-projects/
```

Navigate into the BusinessHub directory:

```bash
cd business-hub
```

Install the BusinessHub dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will provide a local development URL in the terminal.

> **Important:** BusinessHub currently references PureUI-React using relative imports. If BusinessHub is moved or cloned independently from the portfolio directory, the PureUI-React project must also be available at the expected relative path, or those imports will need to be updated.

## Available Scripts

### Start the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Run ESLint

```bash
npm run lint
```

## Project Structure

The application uses a simple React architecture with application state managed at the `App.jsx` level.

```text
src/
├── components/
├── data/
├── pages/
├── App.jsx
└── ...
```

The main application manages shared state such as:

- Current page
- Projects
- Selected project
- Tasks

That state is passed to the relevant pages and components through props.

Navigation is handled through application state rather than a routing library. This keeps the project intentionally lightweight and makes the navigation flow easier to understand.

## State Management

BusinessHub currently uses React's built-in `useState` for application state.

For example, project and task collections are maintained in `App.jsx` and updated using standard JavaScript array methods such as:

- `map()`
- `filter()`

This approach keeps the project simple while demonstrating fundamental React state-management concepts.

## Data Persistence

BusinessHub currently uses local React state and sample data.

There is:

- No backend
- No database
- No authentication system
- No API
- No persistent storage

As a result, changes made while using the application are reset when the page is refreshed.

This is intentional for the current portfolio scope.

## What I Learned

Building BusinessHub provided practice with several React and JavaScript concepts:

- Managing state with `useState`
- Passing data and callbacks through props
- Lifting state to a common parent component
- Building reusable React components
- Creating reusable forms for adding and editing data
- Controlled form inputs
- Form validation
- Conditional rendering
- CRUD operations with `map()` and `filter()`
- Derived data and calculated metrics
- Working with reusable UI components
- Organizing a multi-page React application without adding unnecessary dependencies

## Project Scope

BusinessHub is intentionally a lightweight portfolio project rather than a production business-management platform.

The goal was to demonstrate the ability to build an interactive React application while keeping the architecture understandable and avoiding unnecessary complexity.

Future production-oriented versions could introduce persistent data, authentication, APIs, and a backend.

## Future Improvements

Possible future improvements include:

- Persistent data storage
- Backend API
- Authentication and user accounts
- More advanced form validation
- Additional reporting and analytics
- User preferences
- More comprehensive customer management
- Production-grade error handling
- Improved accessibility
- Expanded responsive design

## Author

**Marius Zanou**

BusinessHub is part of my portfolio of web development projects, built to demonstrate my progression with React, JavaScript, UI development, and application architecture.
