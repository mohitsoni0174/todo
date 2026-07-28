import { useSelector } from "react-redux";

const categories = ["General", "Work", "Design"];
const categoryPalette = {
  General: "#7c5cff",
  Work: "#60dbff",
  Design: "#ff8a8a",
};

export default function Sidebar({ theme, onToggleTheme }) {
  const { items } = useSelector((state) => state.todos);
  const categoryCounts = categories.map((category) => ({
    category,
    count: items.filter((todo) => todo.category === category).length,
    color: categoryPalette[category],
  }));

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <p className="eyebrow">Workspace</p>
        <h2>Todo SaaS</h2>
        <span className="sidebar-subtitle">
          Focus, categorize, and ship faster.
        </span>
      </div>

      <div className="sidebar-panel sidebar-theme-panel">
        <div className="sidebar-panel-header">
          <p className="sidebar-title">Theme</p>
          <span className="theme-pill">{theme}</span>
        </div>
        <button className="theme-toggle" onClick={onToggleTheme}>
          <span className="theme-switch-dot" />
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </div>

      <div className="sidebar-panel sidebar-categories-panel">
        <div className="sidebar-panel-header">
          <p className="sidebar-title">Categories</p>
          <span className="sidebar-meta">Quick view</span>
        </div>
        <div className="category-grid">
          {categoryCounts.map((item) => (
            <div key={item.category} className="category-card">
              <div className="category-meta">
                <span
                  className="category-dot"
                  style={{ background: item.color }}
                />
                <span>{item.category}</span>
              </div>
              <strong>{item.count}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-panel sidebar-note">
        <p className="sidebar-title">Quick note</p>
        <p>
          Use categories to organize tasks and keep your dashboard clean and
          intentional.
        </p>
      </div>
    </aside>
  );
}
