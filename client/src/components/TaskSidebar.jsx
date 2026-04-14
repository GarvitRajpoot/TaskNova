import React, { useState } from 'react';
import { X, Calendar, AlignLeft, Trash2, AlertCircle, CheckCircle2, ListTodo, Plus, Circle, CheckCircle } from 'lucide-react';
import './TaskSidebar.css';

export default function TaskSidebar({ task, isOpen, onClose, onUpdate, onDelete }) {
  const [newSubtask, setNewSubtask] = useState('');

  if (!task) return null;

  const handleAddSubtask = (e) => {
    if (e.key === 'Enter' && newSubtask.trim()) {
      // FIX 1: Use 'title' and 'isCompleted' to match MongoDB schema
      const updatedSubtasks = [...(task.subtasks || []), { id: Date.now(), title: newSubtask, isCompleted: false }];
      onUpdate({ ...task, subtasks: updatedSubtasks });
      setNewSubtask('');
    }
  };

  const toggleSubtask = (subtaskId) => {
    const updatedSubtasks = task.subtasks.map(st => 
      // FIX 2: Check for either MongoDB's '_id' OR our local 'id'
      (st._id === subtaskId || st.id === subtaskId) ? { ...st, isCompleted: !st.isCompleted } : st
    );
    onUpdate({ ...task, subtasks: updatedSubtasks });
  };

  const removeSubtask = (subtaskId) => {
    const updatedSubtasks = task.subtasks.filter(st => st._id !== subtaskId && st.id !== subtaskId);
    onUpdate({ ...task, subtasks: updatedSubtasks });
  };

  // Safe calculation for progress bar
  const totalSubtasks = task.subtasks?.length || 0;
  const completedSubtasks = task.subtasks?.filter(st => st.isCompleted).length || 0;
  const progressPercentage = totalSubtasks === 0 ? 0 : (completedSubtasks / totalSubtasks) * 100;

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>

      <div className={`task-detail-sidebar ${isOpen ? 'open' : ''}`}>
        
        {/* HEADER WITH TITLE */}
        <div className="task-sidebar-header">
          <input 
            className="sidebar-header-title-input"
            value={task.title || ''}
            onChange={(e) => onUpdate({ ...task, title: e.target.value })}
            placeholder="Task Title..."
          />
          <div className="task-sidebar-actions">
            <button className="sidebar-action-btn delete" onClick={() => onDelete(task._id)} title="Delete Task">
              <Trash2 size={16} />
            </button>
            <button className="sidebar-action-btn close" onClick={onClose} title="Close Panel">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* BODY */}
        <div className="task-sidebar-body">
          
          {/* Properties Card */}
          <div className="sidebar-properties-card">
            <div className="property-row">
              <label className="property-label"><CheckCircle2 size={14} /> Status</label>
              <select 
                className="property-select"
                value={task.status}
                onChange={(e) => onUpdate({ ...task, status: e.target.value })}
              >
                <option value="To Do">Planned</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>

            <div className="property-divider"></div>

            <div className="property-row">
              <label className="property-label"><AlertCircle size={14} /> Priority</label>
              <select 
                className={`property-select ${task.priority?.toLowerCase()}`}
                value={task.priority}
                onChange={(e) => onUpdate({ ...task, priority: e.target.value })}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="property-divider"></div>

            <div className="property-row">
              <label className="property-label"><Calendar size={14} /> Due Date</label>
              <input 
                type="date" 
                className="property-date-input"
                value={task.dueDate ? task.dueDate.split('T')[0] : ''}
                onChange={(e) => onUpdate({ ...task, dueDate: e.target.value })}
              />
            </div>
          </div>

          {/* Description Section */}
          <div className="sidebar-section">
            <label className="section-label">
              <AlignLeft size={16} /> Description
            </label>
            <textarea 
              className="sidebar-textarea"
              placeholder="Add a more detailed description..."
              value={task.description || ""}
              onChange={(e) => onUpdate({ ...task, description: e.target.value })}
            />
          </div>

          {/* Subtasks Section */}
          <div className="sidebar-section">
            <label className="section-label">
              <ListTodo size={16} /> Subtasks
            </label>
            
            <div className="subtasks-container">
              {totalSubtasks > 0 && (
                <div className="subtask-progress">
                  <div 
                    className="subtask-progress-fill" 
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
              )}

              <div className="subtask-list">
                {task.subtasks?.map(st => {
                  // FIX 3: Always check for _id first, fallback to id
                  const uniqueId = st._id || st.id; 
                  return (
                    <div key={uniqueId} className={`subtask-item ${st.isCompleted ? 'completed' : ''}`}>
                      <button className="subtask-toggle" onClick={() => toggleSubtask(uniqueId)}>
                        {st.isCompleted ? <CheckCircle size={16} color="#10b981" /> : <Circle size={16} />}
                      </button>
                      <span className="subtask-text">{st.title}</span>
                      <button className="subtask-delete" onClick={() => removeSubtask(uniqueId)}>
                        <X size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="add-subtask-wrapper">
                <Plus size={14} className="add-subtask-icon" />
                <input 
                  type="text" 
                  className="add-subtask-input" 
                  placeholder="Add subtask and press Enter..." 
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e.target.value)}
                  onKeyDown={handleAddSubtask}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}