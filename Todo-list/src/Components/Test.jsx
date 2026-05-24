// with props

import React, { useState } from "react";
import TaskList from "./TaskList";

const TaskForm = () => {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleChange = (e) => {
    setTask(e.target.value);
  };

  const addTask = () => {

    if (task.trim() === "") return;

    setTasks([...tasks, task]);

    setTask("");
  };

  return (
    <div>

      <input
        type="text"
        value={task}
        onChange={handleChange}
        placeholder="Add task"
      />

      <button onClick={addTask}>
        Add Task
      </button>

      {/* Separate component */}
      <TaskList tasks={tasks} />

    </div>
  );
};

export default TaskForm;