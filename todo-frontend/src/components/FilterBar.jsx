import './FilterBar.css';

export default function FilterBar({ filter, onFilterChange, stats }) {
  const buttons = [
    { key: 'all', label: '📋 ทั้งหมด', count: stats.total },
    { key: 'active', label: '⏳ ยังไม่เสร็จ', count: stats.active },
    { key: 'completed', label: '✅ เสร็จแล้ว', count: stats.completed },
  ];

  return (
    <div className="filter-bar">
      <div className="filter-tabs">
        {buttons.map(({ key, label, count }) => (
          <button
            key={key}
            className={`filter-btn ${filter === key ? 'active' : ''}`}
            onClick={() => onFilterChange(key)}
          >
            {label}
            <span className="filter-count">{count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
