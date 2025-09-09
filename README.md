# MemoMate - Advanced Note Taking App

MemoMate is a feature-rich note-taking application built with React, TypeScript, and Vite. It allows users to create, edit, search, and delete notes with a beautiful dark theme UI, with data persistence using localStorage.

## Features

- **Create new notes** with titles and descriptions
- **Edit existing notes** with a seamless editing experience
- **Search notes** by title or description
- **Delete notes** you no longer need
- **Date tracking** for creation and modification times
- **Responsive design** that works on mobile, tablet, and desktop
- **Data persistence** across sessions using localStorage
- **Dark theme design** with modern UI elements

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS (for styling)
- React Icons (for icons)

## Project Structure

- `src/`: Contains all source code
  - `components/`: Reusable components
    - `Background.tsx`: Background component with app branding
    - `NoteCard.tsx`: Displays individual notes with edit/delete functionality
    - `NoteForm.tsx`: Form for creating and editing notes
    - `SearchBar.tsx`: Search input component
  - `App.tsx`: Main application component with state management
  - `main.tsx`: Entry point for the application
  - `index.css`: Global styles

## Getting Started

1. Clone the repository
2. Install dependencies: `pnpm install`
3. Start development server: `pnpm run dev`

## Building for Production

To create a production build, run:

```bash
pnpm run build
```

## New Improvements

### Enhanced User Experience
- **Note Editing**: Edit existing notes directly by clicking the "Edit" button on any note card
- **Improved UI**: Modern dark theme with better visual hierarchy, hover effects, and transitions
- **Responsive Grid**: Notes are displayed in a responsive grid that adapts to different screen sizes
- **Better Form Design**: Enhanced form styling with improved focus states and visual feedback

### Advanced Functionality
- **Date Tracking**: Each note now displays creation/modification dates
- **Enhanced Search**: Search works in both note titles and descriptions
- **Empty State Handling**: Helpful messages when notes exist or match search criteria

### Technical Improvements
- **Type Safety**: Improved TypeScript interfaces for better code reliability
- **State Management**: Proper state handling for editing workflows
- **Code Organization**: Better component structure and organization
- **Accessibility**: Enhanced accessibility with proper focus states and button labeling

## Usage Guide

1. **Creating Notes**: Click the "+" button in the top-right corner to open the note form, then enter a title and description
2. **Editing Notes**: Click the "Edit" button on any note card to modify its content
3. **Deleting Notes**: Click the "X" button on any note card to delete it
4. **Searching Notes**: Use the search bar to find notes by title or content
5. **Canceling Edits**: When editing a note, use the "Cancel" button to return to create mode

## ESLint Configuration

This project uses ESLint with TypeScript support. For production applications, consider updating the ESLint configuration to enable type-aware lint rules:

```js
export default tseslint.config({
  extends: [
    // Remove ...tseslint.configs.recommended and replace with this
    ...tseslint.configs.recommendedTypeChecked,
    // Alternatively, use this for stricter rules
    ...tseslint.configs.strictTypeChecked,
    // Optionally, add this for stylistic rules
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  plugins: {
    // Add the react-x and react-dom plugins
    'react-x': reactX,
    'react-dom': reactDom,
  },
  rules: {
    // other rules...
    // Enable its recommended typescript rules
    ...reactX.configs['recommended-typescript'].rules,
    ...reactDom.configs.recommended.rules,
 },
})
