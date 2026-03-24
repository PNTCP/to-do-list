import { useState, useEffect } from 'react';
import './TodoForm.css';

export default function TodoForm({ onSubmit, editingTodo, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title || '');
      setDescription(editingTodo.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editingTodo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    try {
      await onSubmit({ title: title.trim(), description: description.trim() });
      setTitle('');
      setDescription('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <h2 className="form-title">
        {editingTodo ? '✏️ แก้ไขรายการ' : '➕ เพิ่มรายการใหม่'}
      </h2>
      <div className="form-group">
        <label htmlFor="title">ชื่องาน <span className="required">*</span></label>
        <input
          id="title"
          type="text"
          placeholder="กรอกชื่องาน..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          autoFocus
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">รายละเอียด</label>
        <textarea
          id="description"
          placeholder="กรอกรายละเอียด (ถ้ามี)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </div>
      <div className="form-actions">
        {editingTodo && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            ยกเลิก
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={loading || !title.trim()}>
          {loading ? '⏳ กำลังบันทึก...' : editingTodo ? '💾 บันทึก' : '➕ เพิ่มรายการ'}
        </button>
      </div>
    </form>
  );
}
