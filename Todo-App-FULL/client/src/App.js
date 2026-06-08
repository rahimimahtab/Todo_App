import React, { useState, useEffect } from "react";
import "./App.css";
import AddTask from "./AddTask";
import TaskItem from "./TaskItem";
import Appli from "./Appli";

function App() {
  const [tasks, setTasks] = useState([]);

  // دریافت لیست از سرور
  function fetchTasks() {
    fetch("http://localhost:5000/tasks")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => setTasks(data))
      .catch((error) => console.error("Error fetching tasks:", error));
  }

  // لود اولیه
  useEffect(() => {
    fetchTasks();
  }, []);

  // افزودن
  const handleAddTaskFromChild = (newTaskTitle) => {
    const newTask = {
      title: newTaskTitle,
      completed: false,
    };

    fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((addedTask) => setTasks((prev) => [...prev, addedTask]))
      .catch((error) => console.error("Error adding task:", error));
  };

  // ویرایش
  const handleSaveTask = (taskId, newTitle) => {
    fetch(`http://localhost:5000/tasks/${taskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(() => fetchTasks())
      .catch((error) => console.error("Error saving task:", error));
  };

  // حذف همه
  const handleDeleteAll = () => {
    fetch("http://localhost:5000/tasks", {
      method: "DELETE",
    })
      .then((res) => {
        if (res.status === 204) return;
        if (!res.ok) throw new Error("Error deleting all tasks");
        return res.json();
      })
      .then(() => fetchTasks())
      .catch((err) => console.error("Error in delete request:", err));
  };

  // حذف یک آیتم
  const handleDeleteTask = async (taskId) => {
    try {
      console.log("Delete TaskItem....");
      const res = await fetch(`http://localhost:5000/tasks/${taskId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("خطا در حذف تسک");

      await fetchTasks();
    } catch (error) {
      console.error("خطا در حذف تسک:", error);
    }
  };

  // رندر نهایی کامپوننت
  return (
    <>
      <div className="cloud-container">
        <div className="App">
          <header className="App-header">
            <h1 className="title">مدیریت تسک‌ها</h1>
          </header>

          <AddTask onAddTask={handleAddTaskFromChild} />

          <ol className="task-list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onSave={handleSaveTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </ol>
        </div>
      </div>

      {/* --- دکمه مستقل زیر ابر --- */}
      <div className="bottom-btn-container">
        <button className="clear-btn" onClick={handleDeleteAll}>
          حذف همه تسک‌ها
        </button>
      </div>
      <div>
        <Appli />
      </div>
    </>
  );
}

export default App;
