import { useState } from 'react'
import './App.css'


let nextId = 0;

function App() {
  const [task, setTask] = useState('')
  const [taskList, setTaskList] = useState([])

  return (
    <>
      <h1>Todo List</h1>

      <input value={task} onChange={e => setTask(e.target.value)} placeholder='What needs to be done?' />
      <button onClick={() => {
        setTaskList([
          ...taskList,
          { id: nextId++, task: task }
        ])
      }}>Add</button>

      <ul>
        {taskList.map(task => (
          <li key={task.id}>{task.task}{' '}
            <button onClick={() => { setTaskList(taskList.filter(t => t.id !== task.id)) }}>
              x</button></li>
        ))}
      </ul>

    </>
  )
}

export default App
