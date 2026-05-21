import React from "react";
import { Pencil, Trash2 } from "lucide-react";

const TaskItem = () => {
  return (
    <div>
      <div className="task">
        <div className="task-list">
              <input type="checkbox" />
              <label>Task 1</label>
              <label>Task 2</label>
              <label>Task 3</label>
              <label>Task 4</label>
              <label>Task 5</label>
        </div>
        <div className="task-icons">
          <Pencil /> <Trash2 />
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
