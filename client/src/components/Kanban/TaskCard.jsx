import React from 'react';
import { Trash2, Calendar } from 'lucide-react';

export default function TaskCard({ task, onDragStart, onDeleteTask, onTaskClick }) {
  
  const formatDate = (dateString) => {
    if (!dateString) return null;
    const options = { month: 'short', day: 'numeric' };
    return new Date(dateString.includes('T') ? dateString : `${dateString}T12:00:00`).toLocaleDateString(undefined, options);
  };

  return (
    <div 
      className="task-card" 
      draggable 
      onDragStart={(e) => onDragStart(e, task._id)}
      onClick={() => onTaskClick(task)}
    >
      <div className="task-card-header">
        <span className={`priority-badge ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
        <div className="task-card-actions">
          {/* Edit button removed! Only the delete icon remains. */}
          <button className="delete-icon" onClick={(e) => { e.stopPropagation(); onDeleteTask(task._id); }}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      
      <h4>{task.title}</h4>
      <p>{task.description?.substring(0, 60)}{task.description?.length > 60 ? '...' : ''}</p>
      
      {task.dueDate && (
        <div className="task-date-indicator" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <Calendar size={12} />
          <span>{formatDate(task.dueDate)}</span>
        </div>
      )}
    </div>
  );
}