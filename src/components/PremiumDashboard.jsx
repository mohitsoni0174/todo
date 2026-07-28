import { useSelector } from "react-redux";

export default function PremiumDashboard() {
  const { items } = useSelector((state) => state.todos);
  const completedCount = items.filter((todo) => todo.completed).length;

  return (
    <div>
      <div className="section-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h2>Quick insights</h2>
        </div>
      </div>

      <div className="metric-grid">
        <div className="metric-card">
          <p>Total tasks</p>
          <strong>{items.length}</strong>
        </div>
        <div className="metric-card">
          <p>Completed</p>
          <strong>{completedCount}</strong>
        </div>
        <div className="metric-card">
          <p>Completion rate</p>
          <strong>
            {items.length
              ? Math.round((completedCount / items.length) * 100)
              : 0}
            %
          </strong>
        </div>
        <div className="metric-card">
          <p>Completion rate</p>
          <strong>
            {items.length
              ? Math.round((completedCount / items.length) * 100)
              : 0}
            %
          </strong>
        </div>
      </div>
    </div>
  );
}
