import { useState } from 'react'
import './App.css'
import { use } from 'react'

function App() {
  const [task, setTask] = useState()
  const [taskList, setTaskList] = useState()

  function createTask() {
    
  }

  return (
    <>
      <h1>Todo List</h1>
      <input type="text" placeholder='What needs to be done?' 
      onChange={e => setTask(e.target.value)}/>

      <button onClick={createTask}>Add</button>
    </>
  )
}

export default App
