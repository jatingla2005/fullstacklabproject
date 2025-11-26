# Student Result Management System

A modern React-based web application for managing student information, academic sections, and examination results.

## Technologies Used

- **React 19.2.0** - Frontend framework
- **Vite** - Build tool and development server
- **Lucide React** - Icon library
- **UUID** - Unique identifier generation
- **ESLint** - Code linting

## Architecture

This application follows a component-based architecture built with React and Vite. It uses a single-page application (SPA) design with a tabbed interface for navigation between different management sections.

### Key Architectural Patterns

- **Component Composition**: Modular components organized into common reusable UI elements and feature-specific components
- **State Management**: Local state management using React hooks (useState) for data persistence during the session
- **Separation of Concerns**: Clear separation between data, components, and styling
- **Responsive Design**: CSS-based styling with variables for consistent theming

### Data Flow

The application manages three main data entities:
- **Students**: Basic student information including name, email, section assignment, and enrollment date
- **Sections**: Academic sections with descriptions and student counts
- **Results**: Examination results with subject-wise marks, grades, and exam dates

Data flows from mock data initialization through React state management, with components receiving data and update functions as props.

## File Structure

```
student-result-management-system/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   │   ├── Badge.jsx/css
│   │   │   ├── Button.jsx/css
│   │   │   ├── Input.jsx/css
│   │   │   ├── Modal.jsx/css
│   │   │   ├── Select.jsx/css
│   │   │   └── Table.jsx/css
│   │   └── features/        # Feature-specific components
│   │       ├── Features.css
│   │       ├── ResultsTab.jsx
│   │       ├── SectionsTab.jsx
│   │       └── StudentsTab.jsx
│   ├── data/
│   │   └── mockData.js      # Initial data for students, sections, and results
│   ├── styles/
│   │   └── variables.css    # CSS custom properties for theming
│   ├── App.jsx              # Main application component with tab navigation
│   ├── App.css              # Application-specific styles
│   ├── index.css            # Global styles
│   └── main.jsx             # Application entry point
├── index.html               # HTML template
├── package.json             # Project dependencies and scripts
├── vite.config.js           # Vite configuration
├── eslint.config.js         # ESLint configuration
└── README.md                # This file
```

### Directory Explanations

- **`src/components/common/`**: Contains reusable UI components like buttons, inputs, modals, etc. Each component has its own JSX and CSS files for modularity.
- **`src/components/features/`**: Feature-specific components that implement the main functionality for managing students, sections, and results.
- **`src/data/`**: Contains mock data used for initial state and demonstration purposes.
- **`src/styles/`**: Centralized styling with CSS variables for consistent theming across the application.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:5173` to view the application.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint