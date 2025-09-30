import React, { Fragment } from 'react';
export default function TaskItem({ task, onToggle, onRemove }) {
  return (
    <Fragment>
      <div className={`task-item ${task.done ? 'done' : ''}`}>
        <label>
          <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
          <span className="task-text">{task.text}</span>
        </label>
        <div className="task-actions">
          <button onClick={() => onRemove(task.id)}>Remove</button>
        </div>
      </div>
    </Fragment>
  );
}
