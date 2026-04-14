import React from 'react';
import KanbanColumn from './KanbanColumn';
import './Kanban.css';

export default function KanbanBoard({ tasks, onDrop, onDragStart, onEditTask, onDeleteTask, onAddTask, onTaskClick }) {
  const columns = [
    { title: "Planned", status: "Pending" },
    { title: "In Progress", status: "In Progress" },
    { title: "Done", status: "Completed" }
  ];

  return (
    <div className="kanban-container">
      <div className="kanban-board">
        {columns.map(col => (
          <KanbanColumn 
            key={col.status}
            title={col.title}
            statusName={col.status}
            tasks={tasks.filter(t => t.status === col.status)}
            onDrop={onDrop}
            onDragStart={onDragStart}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
            onAddTask={onAddTask}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>
    </div>
  );
}