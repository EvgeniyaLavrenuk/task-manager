import React, { useState, useEffect } from 'react'
import TaskForm from './TaskForm'
import TaskList from './TaskList'
import Stats from './Stats'

function App() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks')
        return saved ? JSON.parse(saved) : []
    })
    const [search, setSearch] = useState('')

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    const handleAdd = (text) => {
        const newTask = {
            id: Date.now(),
            text: text,
            done: false,
            createdAt: new Date().toLocaleString('ru-RU'),
        }
        setTasks([...tasks, newTask])
    }

    const handleToggle = (id) => {
        setTasks(tasks.map((task) =>
            task.id === id ? { ...task, done: !task.done } : task
        ))
    }

    const handleClearDone = () => {
        setTasks(tasks.filter((task) => !task.done))
    }

    const filteredTasks = tasks.filter((task) =>
        task.text.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div>
            <h1>Менеджер задач</h1>
            <TaskForm onAdd={handleAdd} />
            <input
                type="text"
                placeholder="Поиск задачи..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search"
            />
            <Stats tasks={tasks} onClearDone={handleClearDone} />
            <TaskList tasks={filteredTasks} onToggle={handleToggle} />
        </div>
    )
}

export default App
