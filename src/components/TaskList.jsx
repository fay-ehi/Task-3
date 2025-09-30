import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onRemove }) {
  if (tasks.length === 0) return <p>No tasks. Add one above.</p>;

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onRemove={onRemove} />
      ))}
    </div>
  );
}