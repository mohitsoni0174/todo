export default function CategoryPie({ categories }) {
  const total = categories.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="pie-chart-card">
      <div className="section-header">
        <div>
          <p className="eyebrow">Category</p>
          <h2>Task distribution</h2>
        </div>
      </div>
      <div className="pie-container">
        <div className="pie-chart-frame">
          <svg viewBox="0 0 36 36" className="pie-chart">
            <circle
              r="14"
              cx="18"
              cy="18"
              fill="transparent"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="8"
            />
            {
              categories.reduce(
                (acc, item) => {
                  const offset = acc.total;
                  const value = total ? (item.count / total) * 100 : 0;
                  const slice = (
                    <circle
                      key={item.category}
                      r="14"
                      cx="18"
                      cy="18"
                      fill="transparent"
                      stroke={item.color}
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${value} ${100 - value}`}
                      strokeDashoffset={`${-offset}`}
                      transform="rotate(-90 18 18)"
                    />
                  );
                  return {
                    total: offset + value,
                    slices: [...acc.slices, slice],
                  };
                },
                { total: 0, slices: [] },
              ).slices
            }
          </svg>
          <div className="pie-center">
            <strong>{total}</strong>
            <span>Tasks</span>
          </div>
        </div>
        <div className="pie-legend">
          {categories.map((item) => (
            <div key={item.category} className="legend-item">
              <span
                className="legend-color"
                style={{ background: item.color }}
              />
              <span>{item.category}</span>
              <strong>{item.count}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
