# WorldWise 🌍

A small React application built with Vite that lets users browse and explore city data on an interactive map.

The project uses modern React (v19), React Router for navigation, and Leaflet for map rendering. A simple JSON server provides the backend data during development.

---

## Features

- Browse countries and their cities
- View city details with map location
- Search and pagination
- Protected routes with fake authentication
- Responsive layout with sidebar and navigation

---

## 📦 Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/<your-username>/react-vite-worldwise.git
   cd react-vite-worldwise
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or yarn
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open http://localhost:5173 in your browser.

4. **Start the fake API server**

   ```bash
   npm run server
   ```

   This serves `data/cities.json` on http://localhost:8000.

5. **Run linter**

   ```bash
   npm run lint
   ```

6. **Build for production**

   ```bash
   npm run build
   ```

7. **Preview build**
   ```bash
   npm run preview
   ```

---

## 🛠 Stack

- [React](https://reactjs.org)
- [Vite](https://vitejs.dev)
- [React Router](https://reactrouter.com)
- [Leaflet](https://leafletjs.com) / [React-Leaflet](https://react-leaflet.js.org)
- [json-server](https://github.com/typicode/json-server) for mock API
- ESLint for code quality

---

## 📝 License

This project is licensed under the [MIT License](LICENSE).

---

_For details on design decisions or roadmap, see the repository wiki or open an issue._
