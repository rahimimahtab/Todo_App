import React, { useState } from "react";

function AddTask({ onAddTask }) {
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const handleAddTask = () => {
    if (newTaskTitle.trim() === "") return;

    onAddTask(newTaskTitle);
    setNewTaskTitle("");
  };

  return (
    <div className="add-task-container">
      <input
        className="add-task-input"
        type="text"
        value={newTaskTitle}
        onChange={(e) => setNewTaskTitle(e.target.value)}
        placeholder="عنوان تسک جدید"
      />

      <button className="add-task-btn" onClick={handleAddTask}>
        +
      </button>
    </div>
  );
}

export default AddTask;
