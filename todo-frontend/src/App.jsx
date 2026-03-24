import { useState, useEffect, useCallback } from 'react';
import { todoApi } from './api/todoApi';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import FilterBar from './components/FilterBar';
import './App.css';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editingTodo, setEditingTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await todoApi.getAll();
      setTodos(data);
    } catch {
      setError('ไม่สามารถเชื่อมต่อ API ได้ กรุณาตรวจสอบว่า backend กำลังรันอยู่');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTodos(); }, [loadTodos]);

  const handleCreate = async (todoData) => {
    try {
      const newTodo = await todoApi.create(todoData);
      setTodos(prev => [newTodo, ...prev]);
      showToast('เพิ่มรายการสำเร็จ! 🎉');
    } catch {
      showToast('เกิดข้อผิดพลาดในการเพิ่มรายการ', 'error');
    }
  };

  const handleUpdate = async (todoData) => {
    try {
      const updated = await todoApi.update(editingTodo.id, {
        ...editingTodo,
        ...todoData,
      });
      setTodos(prev => prev.map(t => t.id === updated.id ? updated : t));
      setEditingTodo(null);
      showToast('แก้ไขรายการสำเร็จ! ✏️');
    } catch {
      showToast('เกิดข้อผิดพลาดในการแก้ไขรายการ', 'error');
    }
  };

  const handleToggle = async (todo) => {
    try {
      const updated = await todoApi.update(todo.id, {
        ...todo,
        completed: !todo.completed,
      });
      setTodos(prev => prev.map(t => t.id === updated.id ? updated : t));
      showToast(updated.completed ? 'เสร็จแล้ว! ✅' : 'ยังไม่เสร็จ ⏳');
    } catch {
      showToast('เกิดข้อผิดพลาด', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('ต้องการลบรายการนี้หรือไม่?')) return;
    try {
      await todoApi.delete(id);
      setTodos(prev => prev.filter(t => t.id !== id));
      showToast('ลบรายการสำเร็จ! 🗑️');
    } catch {
      showToast('เกิดข้อผิดพลาดในการลบรายการ', 'error');
    }
  };

  const filteredTodos = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  };

  const progress = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="app">
      {/* Background Blobs */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />

      <div className="container">
        {/* Header */}
        <header className="app-header">
          <div className="header-top">
            <div>
              <h1 className="app-title">
                <span className="title-icon">✅</span> Todo List
              </h1>
              <p className="app-subtitle">จัดการงานของคุณได้อย่างมีประสิทธิภาพ</p>
            </div>
            <div className="header-stats">
              <div className="stat-card">
                <span className="stat-value">{stats.active}</span>
                <span className="stat-label">รอดำเนินการ</span>
              </div>
              <div className="stat-card stat-done">
                <span className="stat-value">{stats.completed}</span>
                <span className="stat-label">เสร็จแล้ว</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          {stats.total > 0 && (
            <div className="progress-section">
              <div className="progress-label">
                <span>ความคืบหน้า</span>
                <span className="progress-pct">{progress}%</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </header>

        {/* Form */}
        <TodoForm
          onSubmit={editingTodo ? handleUpdate : handleCreate}
          editingTodo={editingTodo}
          onCancel={() => setEditingTodo(null)}
        />

        {/* Filter */}
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          stats={stats}
        />

        {/* Content */}
        <div className="todo-list-section">
          {loading && (
            <div className="state-box">
              <div className="spinner" />
              <p>กำลังโหลดข้อมูล...</p>
            </div>
          )}

          {error && !loading && (
            <div className="state-box error-state">
              <span className="state-icon">⚠️</span>
              <p>{error}</p>
              <button className="retry-btn" onClick={loadTodos}>
                🔄 ลองใหม่
              </button>
            </div>
          )}

          {!loading && !error && filteredTodos.length === 0 && (
            <div className="state-box empty-state">
              <span className="state-icon">
                {filter === 'completed' ? '🎯' : filter === 'active' ? '🎉' : '📝'}
              </span>
              <p>
                {filter === 'completed'
                  ? 'ยังไม่มีรายการที่เสร็จแล้ว'
                  : filter === 'active'
                  ? 'ไม่มีรายการที่รอดำเนินการ ทำทุกอย่างเสร็จหมดแล้ว!'
                  : 'ยังไม่มีรายการ กรอกด้านบนเพื่อเริ่มต้น'}
              </p>
            </div>
          )}

          {!loading && !error && filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onEdit={setEditingTodo}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
