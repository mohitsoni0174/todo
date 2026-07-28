import { useState } from "react";
import { useSelector } from "react-redux";
import TodoApp from "./components/TodoApp.jsx";
import PremiumDashboard from "./components/PremiumDashboard.jsx";
import Sidebar from "./components/Sidebar.jsx";
import CategoryPie from "./components/CategoryPie.jsx";

const categoryPalette = {
  General: "#7c5cff",
  Work: "#60dbff",
  Design: "#ff8a8a",
};

export default function App() {
  const [theme, setTheme] = useState("dark");
  const { items } = useSelector((state) => state.todos);

  const categories = Object.keys(categoryPalette).map((category) => ({
    category,
    count: items.filter((todo) => todo.category === category).length,
    color: categoryPalette[category],
  }));

  const toggleTheme = () =>
    setTheme((value) => (value === "dark" ? "light" : "dark"));

  return (
    <div className={`app-shell ${theme}`}>
      <header className="hero-panel">
        <div>
          <p className="eyebrow">Todo</p>
          <h1>Task tracking dashboard.</h1>
          <p className="hero-copy">
            Stay focused on the work that matters and keep your todo list easy
            to manage.
          </p>
        </div>
      </header>

      <div className="app-layout">
        <Sidebar theme={theme} onToggleTheme={toggleTheme} />
        <main className="main-grid">
          <section className="panel panel-primary">
            <TodoApp />
          </section>
          <section className="panel panel-secondary">
            <PremiumDashboard />
            <CategoryPie categories={categories} />
          </section>
        </main>
      </div>
    </div>
  );
}
