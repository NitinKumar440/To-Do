import React from 'react';
import TaskItem from './TaskItem';
import './styles/TaskList.css';

const TaskList = ({ tasks, onEditTask, onDeleteTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="task-list-container">
        <h2>Your Tasks</h2>
        <p className="no-tasks">No tasks yet. Add one above!</p>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <h2>Your Tasks ({tasks.length})</h2>
      <div className="task-list">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;