// --- routes/taskRoutes.js ---

const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController"); // کنترلر رو ایمپورت می‌کنیم

// تعریف مسیرها برای عملیات CRUD
// وقتی درخواستی به /tasks میاد، به کنترلر ارجاع داده میشه

// 1. دریافت همه تسک‌ها
router.get("/", taskController.getAllTasks);

// 2. ایجاد تسک جدید
router.post("/", taskController.createTask);

// 3. دریافت یک تسک خاص بر اساس ID
router.get("/:id", taskController.getTaskById);

// 4. به‌روزرسانی یک تسک خاص بر اساس ID
router.put("/:id", taskController.updateTask);

// 5. حذف یک تسک خاص بر اساس ID
router.delete("/:id", taskController.deleteTask);
// 6. حذف تمام تسک ها بصورت یکجا
router.delete("/", taskController.deleteAllTasks);
// در نهایت این روتر رو Export می‌کنیم تا در server.js قابل استفاده باشه
module.exports = router;
