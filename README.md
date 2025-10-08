# Memorizer

An engaging memory-training app: memorize card positions and match pairs. Challenge yourself or compete with friends to boost your cognitive skills and track your progress on mobile and desktop!

Built to showcase best coding practices.

## Tech Stack

This project is built with a modern, robust, and scalable tech stack:

- **[React](https://react.dev/)**: A JavaScript library for building user interfaces.
- **[Vite](https://vitejs.dev/)**: A next-generation frontend tooling that provides a faster and leaner development experience.
- **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that compiles to plain JavaScript.
- **[Material-UI (MUI)](https://mui.com/)**: A comprehensive suite of UI tools to help you ship new features faster.
- **[TanStack Router](https://tanstack.com/router/v1)**: A fully type-safe router with first-class search-param APIs.
- **[Zustand](https://github.com/pmndrs/zustand)**: A small, fast, and scalable state-management solution.
- **[Vitest](https://vitest.dev/) & [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)**: For robust and maintainable testing.

## Getting Started

To run this application:

```bash
npm install
npm run start
```

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (version 18 or higher) and [npm](https://www.npmjs.com/) installed on your machine.

### Installation

1.  **Clone the repository**

    ```sh
    git clone https://github.com/asashay/memorizer-demo-app.git
    cd memorizer-demo-app
    ```

2.  **Install NPM packages**

    ```sh
    npm install
    ```

## Available Scripts

In the project directory, you can run the following commands:

| Script              | Description                                                                                                      |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `npm start`         | Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in the browser. |
| `npm run dev`       | An alias for `npm start`.                                                                                        |
| `npm test`          | Launches the test runner in the interactive watch mode.                                                          |
| `npm run build`     | Builds the app for production to the `dist` folder.                                                              |
| `npm run serve`     | Serves the production build locally to preview before deployment.                                                |
| `npm run lint`      | Lints the codebase using ESLint to find and fix problems in your code.                                           |
| `npm run typecheck` | Runs the TypeScript compiler to check for type errors.                                                           |
| `npm run coverage`  | Checks tests coverage status                                                                                     |

## Project Structure

```
/memorizer-demo-app
|-- /public
|   |-- ...          (public files)
|-- /src
|   |-- /components  (for shared UI components)
|   |-- /hooks       (for shared hooks)
|   |-- /routes      (for file based routing)
|   |-- /store       (for global state management)
|   |-- /utils       (for shared utils)
|   |-- main.tsx     (entry point)
|-- eslint.config.js (eslint configuration)
|-- .gitignore       (git configuration)
|-- index.html       (index file)
|-- vitest.config.js (vitest configuration)
|-- package.json     (package configuration)
|-- README.md        (readme file)
|-- tsconfig.json    (typescript configuration)
|-- vite.config.ts   (vite configuration)
```

---

### Using A Layout

In the File Based Routing setup the layout is located in `src/routes/__root.tsx`. Anything you add to the root route will appear in all the routes. The route content will appear in the JSX where you use the `<Outlet />` component.

More information on layouts can be found in the [Layouts documentation](https://tanstack.com/router/latest/docs/framework/react/guide/routing-concepts#layouts).

### React-Query

You can find out everything you need to know on how to use React-Query in the [React-Query documentation](https://tanstack.com/query/latest/docs/framework/react/overview).

## State Management

You can find out everything you need to know on how to use Zustand in the [Zustand documentation](https://github.com/pmndrs/zustand).
