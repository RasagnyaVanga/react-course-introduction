import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);

  function addTaskFromEvent(e) {
    e.preventDefault(); // stop page reload
    const newtask = e.target.elements.task.value.trim();
    if (newtask === "") return;
    setTasks([...tasks, newtask]); //adding newtask to the tasks object
    e.target.reset(); // clear input
  }

  return (
    <div>
      <form onSubmit={addTaskFromEvent}>
        <label for="name">Task :</label>
        <input id="name" name="task" />
        <button type="submit">Add Task</button>
      </form>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}
