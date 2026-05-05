import React from 'react'
import TaskItem from './TaskItem'

function TaskList({ tasks, onToggle }) {
    if (tasks.length === 0) {
        return <p>Задач пока нет. Добавьте первую!</p>
    }

    return (
        <div>
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                />
            ))}
        </div>
    )
}

export default TaskList
