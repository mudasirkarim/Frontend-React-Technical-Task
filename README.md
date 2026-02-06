# Tahwul: Digital Transformation Auditing System

**Tahwul** is a high-fidelity React-based dashboard designed to track and enable digital transformation progress. Built with **TypeScript** and **Tailwind CSS**, it provides a streamlined interface for strategic planning, evidence collection, and performance monitoring.

## 🚀 Key Features

* **Project Timeline & Analytics**: Visual tracking of milestones from Kickoff to Cycle Conclusion, including a 12-month performance bar chart.
* **Strategic Planning Overview**: Detailed breakdown of objectives, implementation requirements, and scopes with a clean, row-based UI.
* **Evidence Management**: A robust document tracking table with status indicators such as "Approved" and "Pending Review".
* **Collaboration Suite**: Integrated commenting system with user avatars and a real-time "Recent Activities" feed for team transparency.
* **Responsive Layout**: Fully optimized for full-screen width with ultra-soft geometry (`rounded-[40px]`) and professional navy branding (`#1e2b44`).

## 🛠️ Tech Stack

* **Framework**: React 18+
* **Language**: TypeScript (Strictly typed interfaces for props and data models)
* **Styling**: Tailwind CSS
* **Icons**: Lucide React
* **Routing**: React Router v6

## 📂 Project Structure

```text
src/
├── components/
│   ├── Sidebar.tsx         # Fixed-width navigation menu
│   ├── Header.tsx          # Search and User Profile area
│   ├── StatCard.tsx        # Reusable metric cards
│   ├── LeaderCard.tsx      # Specialized leader profile cards
│   └── EvidenceView.tsx    # Document table and comment section
├── pages/
│   ├── Dashboard.tsx       # 12-Month Performance & Timeline
│   └── StrategicPlanning.tsx # Tabbed view (Overview/Evidence)
└── types/
    └── index.ts            # Centralized TypeScript interfaces

----------------------------------------------------------------------------------------------------------------------------------------------------------

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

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
