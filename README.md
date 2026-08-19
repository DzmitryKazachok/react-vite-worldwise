# Pin The World 🌍📌

A small React application built with Vite that lets users log cities they have visited on an interactive map.

The project uses React 19, React Router, and Leaflet. During local development a JSON server provides the city API. In production (Netlify) cities are stored in the browser via `localStorage`.

---

## Features

- Browse countries and their cities
- View city details with map location
- Add and delete cities
- Protected routes with fake authentication
- Responsive layout with sidebar and navigation

---

## 📦 Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/<your-username>/react-vite-pintheworld.git
   cd react-vite-pintheworld
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the fake API server** (development only)

   ```bash
   npm run server
   ```

   This serves `data/cities.json` on http://localhost:8000.

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Open http://localhost:5173 in your browser.

5. **Run linter**

   ```bash
   npm run lint
   ```

6. **Build for production**

   ```bash
   npm run build
   ```

   The production build does **not** call `localhost:8000`. Cities are read from and written to `localStorage` (`pintheworld.cities`).

7. **Preview build**

   ```bash
   npm run preview
   ```

---

## 🚀 Deploy on Netlify

The repo includes `netlify.toml` (`npm run build`, publish `dist`, Node 22, SPA fallback).

1. Push this repository to GitHub.
2. In [Netlify](https://app.netlify.com) choose **Import from Git** and select the repo.
3. Leave the build settings from `netlify.toml` as-is.
4. Deploy.

After deploy, confirm:

- Refreshing `/app/cities` does not 404 (SPA redirect works).
- Login works with the fake user: `dzmitry@example.com` / `qwerty`.
- Adding a city, refreshing the page, and deleting a city persist in that browser.
- Network tab has no requests to `localhost:8000`.

Production data lives in the visitor's browser. Clearing site data removes saved cities.

---

## 🛠 Stack

- [React](https://reactjs.org)
- [Vite](https://vitejs.dev)
- [React Router](https://reactrouter.com)
- [Leaflet](https://leafletjs.com) / [React-Leaflet](https://react-leaflet.js.org)
- [json-server](https://github.com/typicode/json-server) for the local mock API
- [Netlify](https://www.netlify.com) for static hosting
- ESLint for code quality

---

## 📝 License

This project is licensed under the [MIT License](LICENSE).
