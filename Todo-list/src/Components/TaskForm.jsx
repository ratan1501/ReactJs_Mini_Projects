import React from "react";

const TaskForm = () => {

  const [task, settask] = useState("")

  let AddTask = (e) => {
    task = e.target.value
    console.log(task);
    
  }


  return (
    <div>
      <div className="input-box">
        <form>
          <input type="text" onChange={AddTask} placeholder="What do you want to add 🤔" />
        </form>
        <button>Add Task</button>
      </div>
    </div>
  );
};

export default TaskForm;
