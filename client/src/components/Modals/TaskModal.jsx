import React, { useState, useEffect } from 'react';
import './Modals.css';

export default function TaskModal({ editingTask, onSave, onClose }) {
  const [formData, setFormData] = useState({ title: '', description: '', priority: 'Medium' });

  useEffect(() => {
    if (editingTask) setFormData(editingTask);
  }, [editingTask]);

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{editingTask ? 'Edit Task' : 'New Task'}</h3>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }}>
          <input 
            placeholder="Title" 
            value={formData.title} 
            onChange={e => setFormData({...formData, title: e.target.value})} 
            required 
          />
          <textarea 
            placeholder="Description" 
            value={formData.description} 
            onChange={e => setFormData({...formData, description: e.target.value})} 
          />
          <select value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <div className="modal-actions">
            <button type="button" className= "cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="save-btn">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}