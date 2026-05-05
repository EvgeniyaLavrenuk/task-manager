import React from 'react'

function Stats({ tasks, onClearDone }) {
    const total = tasks.length
    const done = tasks.filter((task) => task.done).length
    const active = total - done

    return (
        <div className="stats">
            <p>Всего задач: {total}</p>
            <p>Активных: {active}</p>
            <p>Выполненных: {done}</p>
            <button onClick={onClearDone}>
                Очистить выполненные
            </button>
        </div>
    )
}

export default Stats
