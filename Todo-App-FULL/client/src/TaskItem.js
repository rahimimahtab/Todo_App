import React, { useState, useEffect } from "react";
import "./App.css";

function TaskItem({ task, onSave, onDelete }) {
  const [openMenu, setOpenMenu] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingValue, setEditingValue] = useState("");

  // بررسی اینکه آیا همین تسک در حالت ویرایش است
  const isEditing = editingTaskId === task.id;

  const handleEditClick = (taskId, currentTitle) => {
    setEditingTaskId(taskId);
    setEditingValue(currentTitle);
    setOpenMenu(false); // بستن منو هنگام ورود به حالت ویرایش
  };

  const handleSave = () => {
    if (!editingValue.trim()) return;
    onSave(task.id, editingValue.trim());
    setEditingTaskId(null); // خروج از حالت ویرایش
  };

  const handleCancel = () => {
    setEditingValue(task.title);
    setEditingTaskId(null); // خروج از حالت ویرایش
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  };

  // بستن منو هنگام کلیک خارج از آن
  useEffect(() => {
    const handleClose = () => setOpenMenu(false);
    window.addEventListener("click", handleClose);
    return () => window.removeEventListener("click", handleClose);
  }, []);

  return (
    <li className="task-item" onClick={(e) => e.stopPropagation()}>
      <div className="task-content">
        {/* دکمه آدمک منو - در حالت ویرایش غیرفعال می‌شود */}
        <button
          className={`menu-button ${isEditing ? "disabled" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            if (!isEditing) setOpenMenu((prev) => !prev);
          }}
          disabled={isEditing}
          title={isEditing ? "در حال ویرایش - منو غیرفعال است" : "گزینه‌ها"}
        >
          🙋‍♀️
        </button>

        {/* حالت نمایش یا ویرایش */}
        {isEditing ? (
          <div className="edit-container">
            <input
              value={editingValue}
              onChange={(e) => setEditingValue(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              className="edit-input"
            />

            <button className="save-btn" onClick={handleSave}>
              ✔ ذخیره
            </button>

            <button className="cancel-btn" onClick={handleCancel}>
              ✖ لغو
            </button>
          </div>
        ) : (
          <span>{task.title}</span>
        )}
      </div>

      {/* پاپ‌آپ منوی ویرایش/حذف — فقط اگر در حالت ویرایش نیست */}
      {!isEditing && openMenu && (
        <div className="menu-popup" onClick={(e) => e.stopPropagation()}>
          <button
            className="menu-option"
            onClick={() => handleEditClick(task.id, task.title)}
          >
            ✏️ ویرایش
          </button>

          <button className="menu-option" onClick={() => onDelete(task.id)}>
            ❌ حذف
          </button>
        </div>
      )}
    </li>
  );
}

export default TaskItem;
