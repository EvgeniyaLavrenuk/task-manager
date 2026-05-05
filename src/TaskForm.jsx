import React, { useState } from 'react'

function TaskForm({ onAdd }) {
    const [text, setText] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (text.trim() === '') return
        onAdd(text.trim())
        setText('')
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Введите задачу..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit">
                Добавить
            </button>
        </form>
    )
}

export default TaskForm
