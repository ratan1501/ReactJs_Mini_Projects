import React, { useState } from "react";
import TaskItem from "./TaskItem";

const TaskForm = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleTask = (e) => {
    setTask(e.target.value);
    console.log(task);
  };

  const addTask = () => {
    if (task.trim === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div>
      <div className="input-box">
        <form>
          <input
            type="text"
            value={task}
            onChange={handleTask}
            placeholder="What do you want to add 🤔"
          />
        </form>
        <button onChange={addTask}>Add Task</button>

        <TaskItem task={task} /> 
      </div>
    </div>
  );
};

export default TaskForm;
