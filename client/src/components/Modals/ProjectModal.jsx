import React, { useState } from 'react';
import './Modals.css';

export default function ProjectModal({ onClose, onSave, initialData }) {
  // If initialData exists (we are editing), use its values. Otherwise, start fresh.
  const [name, setName] = useState(initialData ? initialData.name : '');
  const [color, setColor] = useState(initialData ? initialData.color : '#6366f1');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    // Pass the data back to the Dashboard
    onSave({ name, color });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Dynamic Title based on mode */}
        <h3 style={{ marginBottom: '20px' }}>
          {initialData ? 'Edit Project' : 'Create New Project'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600', textTransform: 'uppercase' }}>
              Project Name
            </label>
            <input
              type="text"
              className="modal-input"
              placeholder="e.g. Website Redesign"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              required
            />
          </div>
          
          <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(15, 23, 42, 0.3)', padding: '10px 15px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <label style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Theme Color</label>
            <input 
              type="color" 
              value={color}
              onChange={(e) => setColor(e.target.value)}
              style={{ background: 'transparent', border: 'none', width: '35px', height: '35px', cursor: 'pointer', padding: 0 }}
            />
          </div>

          <div className="modal-actions" style={{ marginTop: '24px' }}>
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            {/* Dynamic Button Text */}
            <button type="submit" className="save-btn">
              {initialData ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}