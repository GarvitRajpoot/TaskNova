import React from 'react';
import { Plus } from 'lucide-react';
import TaskCard from './TaskCard';

export default function KanbanColumn({ title, statusName, tasks, onDrop, onDragStart, onEditTask, onDeleteTask, onAddTask, onTaskClick }) {
  return (
    <div 
      className="kanban-column" 
      onDragOver={(e) => e.preventDefault()} 
      onDrop={(e) => onDrop(e, statusName)}
    >
      <div className="column-header">
        <h3>{title} <span className="task-count">{tasks.length}</span></h3>
        {statusName === "Pending" && (
          <button className="add-task-btn" onClick={onAddTask}>
            <Plus size={18} />
          </button>
        )}
      </div>
      <div className="task-list">
        {tasks.map(task => (
          <TaskCard 
            key={task._id} 
            task={task} 
            onDragStart={onDragStart} 
            onEditTask={onEditTask} 
            onDeleteTask={onDeleteTask}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>
    </div>
  );
}