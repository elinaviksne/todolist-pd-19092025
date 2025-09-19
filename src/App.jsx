import { useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [taskList, setTaskList] = useState([])

  function createTask(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const formJson = Object.fromEntries(formData.entries());
    console.log(formJson);
    setTask(formJson.taskInput)
    taskList.push({
      task: task
    });
    console.log(taskList);
  }

  return (
    <>
      <h1>Todo List</h1>
      <form method="post" onSubmit={createTask}>
        <input type="text" name='taskInput' placeholder='What needs to be done?' />

        <button type='submit'>Add</button>
      </form>
      <ul>
        {taskList.map(task => (
          <li key={task}>{task.task}</li>
        ))}
      </ul>

    </>
  )
}

export default App
