import React, { useEffect, useState } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState(()=>{
    const saved_tasks = localStorage.getItem('tasks');
    return saved_tasks? JSON.parse(saved_tasks):[]
  }
//   [
//   {
//     id: 1,
//     title: "Sample Task",
//     description: "This is a sample task to get you started"
//   },
//   {
//     id: 2,
//     title: "Long Description Task",
//     description: "This is a task with a very long description to demonstrate the scroll functionality. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptate accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo."
//   }
// ]
);

useEffect(()=>{
  localStorage.setItem('tasks',JSON.stringify(tasks));
},[tasks])

  const addTask = (newTask) => {
    const task = {
      id: Date.now(),
      ...newTask
    };
    setTasks([...tasks, task]);
  };

  const editTask = (id, updatedTask) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, ...updatedTask } : task
    ));
  };
// const [sideLength, setSideLength] = useState(0);

// const area = (side) => {
//   return side ** 2;
// }

const deleteTask = (id) => {
  setTasks(tasks.filter(task => task.id !== id));
};

return (
  <div className="App">
    <div className="container">
      <h1 className="app-title">Daily Task</h1>
   
      {/* <div>
        <input 
          type="number" 
          placeholder="Enter side length"
          value={sideLength}
          onChange={(e) => setSideLength(e.target.value)}
        />
        <p>Area: {area(Number(sideLength))}</p>
      </div>  */}
      
      <TaskForm onAddTask={addTask} />
      <TaskList 
        tasks={tasks} 
        onEditTask={editTask} 
        onDeleteTask={deleteTask} 
        // area={area(Number(sideLength))}
      />
    </div>
  </div>
);
}
export default App;