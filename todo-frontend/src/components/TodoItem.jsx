import './TodoItem.css';

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('th-TH', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button
        className="todo-checkbox"
        onClick={() => onToggle(todo)}
        title={todo.completed ? 'ทำเครื่องหมายว่ายังไม่เสร็จ' : 'ทำเครื่องหมายว่าเสร็จแล้ว'}
        aria-label="toggle complete"
      >
        {todo.completed ? (
          <span className="check-icon">✓</span>
        ) : (
          <span className="check-empty" />
        )}
      </button>

      <div className="todo-content">
        <p className="todo-title">{todo.title}</p>
        {todo.description && (
          <p className="todo-description">{todo.description}</p>
        )}
        <p className="todo-date">
          🕐 สร้างเมื่อ {formatDate(todo.createdAt)}
          {todo.updatedAt !== todo.createdAt && (
            <span> · แก้ไขเมื่อ {formatDate(todo.updatedAt)}</span>
          )}
        </p>
      </div>

      <div className="todo-actions">
        <button
          className="action-btn edit-btn"
          onClick={() => onEdit(todo)}
          title="แก้ไข"
          disabled={todo.completed}
        >✏️</button>
        <button
          className="action-btn delete-btn"
          onClick={() => onDelete(todo.id)}
          title="ลบ"
        >🗑️</button>
      </div>
    </div>
  );
}
