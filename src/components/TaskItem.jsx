import React, { useState } from 'react';
import './styles/TaskItem.css';

const TaskItem = ({ task, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSave = () => {
    if (editTitle.trim() && editDescription.trim()) {
      onEdit(task.id, {
        title: editTitle.trim(),
        description: editDescription.trim()
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setIsEditing(false);
  };

  // Function to truncate text to specific word count
  const truncateText = (text, wordLimit) => {
    const words = text.split(' ');
    if (words.length <= wordLimit) {
      return text;
    }
    return words.slice(0, wordLimit).join(' ') + '...';
  };

  const shouldTruncate = task.description.split(' ').length > 20;
  const displayDescription = !isExpanded && shouldTruncate 
    ? truncateText(task.description, 20) 
    : task.description;

  if (isEditing) {
    return (
      <div className="task-item editing">
        <div className="form-group">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input"
            placeholder="Task title"
          />
        </div>
        <div className="form-group">
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="edit-textarea"
            placeholder="Task description"
            rows="4"
          />
        </div>
        <div className="task-actions">
          <button onClick={handleSave} className="btn btn-success">
            Save
          </button>
          <button onClick={handleCancel} className="btn btn-secondary">
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="task-item">
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        <div className="task-description-container">
          <div 
            className={`task-description ${isExpanded ? 'expanded' : 'collapsed'}`}
          >
            {isExpanded ? task.description : displayDescription}
          </div>
          {shouldTruncate && (
            <button 
              className="expand-toggle-btn"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? 'Show Less' : 'Show More'}
            </button>
          )}
        </div>
      </div>
      <div className="task-actions">
        <button 
          onClick={() => setIsEditing(true)} 
          className="btn btn-warning"
        >
          Edit
        </button>
        <button 
          onClick={() => onDelete(task.id)} 
          className="btn btn-danger"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;