import React from 'react'

function TaskItem({ task, onToggle }) {
    return (
        <div className="task-item">
            <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggle(task.id)}
            />
            <span style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
                {task.text}
            </span>
            <span className="task-date">{task.createdAt}</span>
        </div>
    )
}

export default TaskItem
