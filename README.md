# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
# Client React Optimization agent

This project is a React.js application that uses a public API to display optimized data for a commercial flight. The user must first fill in the data so that it can be optimized.

## Table of Contents

* [Built With](#built-with)
* [Getting Started](#getting-started)
* [Project Structure](#project-Structure)
* [Contact](#contact)

## Built With

* [React](https://react.dev/)
* [TypeScript](https://www.typescriptlang.org/)
* [JSX](https://react.dev/learn/writing-markup-with-jsx)
* [chart, moment, papaparse, react, react-chartjs-2, react-dom,react-papaparse, react-router-dom, tailwindcss]

### Prerequisites

* npm or yarn
* Node.js (or specify version)


### Installation

1. Clone the repo
   ///sh
   git clone https://github.com/ffernando1645/clientairlineagent.git
2. cd my-react-project
   npm install
   npm install vite
   npm install tailwindcss
   npm install tailwindcss @tailwindcss/vite
   # or using yarn
   # yarn install
   Usage

   To start the application in development mode:

   npm run dev
  
### Project Structure

clientairlineagent/
│
├── public/         # Static files
├── src/            # Source code
│   ├── components/ # React components
│   ├── entity/     # data structures
│   ├── style/      # CSS styles
│   ├── App.js      # Main component
│   └── index.js    # Entry point
├── package.json    # Dependencies and scripts
└── README.md       # Documentation
   
### Contact

	Luis Fernando Fernandez Claros
	starrolando@gmail.com
	GitHubName: ffernando1645
      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
