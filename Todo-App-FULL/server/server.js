// --- server.js ---
const taskRoutes = require("./routes/taskRoutes");
// پکیج‌های لازم رو ایمپورت می‌کنیم
const express = require("express");
const cors = require("cors");

// ساخت سرور Express
const app = express();

// فعال کردن CORS برای ارتباط Front-end با Back-end
app.use(cors());

// تنظیم برای اینکه بتونیم JSON دریافت کنیم
app.use(express.json());

// مسیر تستی برای اطمینان از کارکرد سرور
app.get("/", (req, res) => {
  res.send("✅ Server is running successfully 🚀");
});

// پورت سرور (هر عددی می‌تونه باشه)
const PORT = 5000;

app.use("/tasks", taskRoutes); // همه درخواست‌هایی که با /tasks شروع میشن به taskRoutes برن

// راه‌اندازی سرور
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
