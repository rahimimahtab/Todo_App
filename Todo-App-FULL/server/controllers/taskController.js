// مسیر فایل JSON رو مشخص می‌کنیم
const fs = require("fs"); // ماژول file system خود Node.js برای کار با فایل‌ها
const path = require("path"); // برای کار با مسیر فایل‌ها

const tasksFilePath = path.join(__dirname, "..", "tasks.json"); // مسیر فایل tasks.json
//حذف تمام تسک ها یصورت یکجا

exports.deleteAllTasks = (req, res) => {
  fs.writeFileSync(tasksFilePath, JSON.stringify([], null, 2));
  res.status(204).send();
};

// تابعی برای خواندن داده‌ها از فایل JSON
const loadTasks = () => {
  try {
    // اول چک می‌کنیم فایل وجود داره یا نه
    if (!fs.existsSync(tasksFilePath)) {
      // اگه نبود، یه آرایه خالی برمی‌گردونیم و یه فایل خالی می‌سازیم
      fs.writeFileSync(tasksFilePath, JSON.stringify([]));
      return [];
    }
    // فایل رو می‌خونیم (به صورت رشته)
    const data = fs.readFileSync(tasksFilePath, "utf8");
    // رشته JSON رو به آرایه جاوااسکریپت تبدیل می‌کنیم
    return JSON.parse(data);
  } catch (error) {
    console.error("خطا در خواندن فایل tasks.json:", error);
    // اگه مشکلی پیش اومد (مثلا فایل خراب باشه)، یه آرایه خالی برمی‌گردونیم
    return [];
  }
};

// تابعی برای نوشتن داده‌ها در فایل JSON
const saveTasks = (tasks) => {
  try {
    // آرایه جاوااسکریپت رو به رشته JSON تبدیل می‌کنیم (با فرمت‌بندی خوب برای خوانایی)
    const data = JSON.stringify(tasks, null, 2); // null, 2 برای pretty-print کردن JSON هست
    // فایل رو با داده‌های جدید می‌نویسیم (اگه فایل نباشه، می‌سازه)
    fs.writeFileSync(tasksFilePath, data);
  } catch (error) {
    console.error("خطا در نوشتن فایل tasks.json:", error);
  }
};

// فعلاً تسک‌ها رو به صورت موقت توی حافظه نگه نمی‌داریم، بلکه همیشه از فایل می‌خونیم
// let tasks = []; // این خط رو حذف می‌کنیم
// let nextId = 1; // این خط رو هم حذف می‌کنیم چون ID رو از فایل می‌خونیم یا موقع ذخیره جدید می‌سازیم

// ----- توابع Controller -----

// دریافت همه تسک‌ها
exports.getAllTasks = (req, res) => {
  const tasks = loadTasks(); // همیشه از فایل می‌خونیم
  res.json(tasks);
};

// ایجاد تسک جدید
exports.createTask = (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: "عنوان تسک الزامی است." });
  }

  const tasks = loadTasks(); // داده‌های فعلی رو بارگذاری می‌کنیم

  // محاسبه ID جدید
  // ID رو طوری محاسبه می‌کنیم که بیشترین ID موجود + 1 باشه
  const maxId = tasks.reduce((max, task) => (task.id > max ? task.id : max), 0);
  const newTask = {
    id: maxId + 1, // ID جدید
    title,
    description: description || "", // اگه توضیحات نبود، خالی می‌ذاریم
    completed: false, // تسک جدید همیشه incomplete هست
  };

  tasks.push(newTask); // تسک جدید رو به آرایه اضافه می‌کنیم
  saveTasks(tasks); // تغییرات رو توی فایل ذخیره می‌کنیم

  res.status(201).json(newTask); // تسک ساخته شده رو برمی‌گردونیم
};

// دریافت تسک بر اساس ID
exports.getTaskById = (req, res) => {
  const tasks = loadTasks(); // داده‌های فعلی رو بارگذاری می‌کنیم
  const task = tasks.find((t) => t.id === parseInt(req.params.id)); // ID رو از پارامتر درخواست می‌گیریم و تبدیل به عدد می‌کنیم

  if (!task) {
    return res.status(404).json({ message: "تسک یافت نشد." });
  }
  res.json(task);
};

// به‌روزرسانی تسک بر اساس ID
exports.updateTask = (req, res) => {
  const tasks = loadTasks(); // داده‌های فعلی رو بارگذاری می‌کنیم
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "تسک یافت نشد." });
  }

  const { title, description, completed } = req.body;

  // به‌روزرسانی فیلدهای تسک
  if (title !== undefined) {
    tasks[taskIndex].title = title;
  }
  if (description !== undefined) {
    tasks[taskIndex].description = description;
  }
  if (completed !== undefined) {
    tasks[taskIndex].completed = completed;
  }

  saveTasks(tasks); // تغییرات رو توی فایل ذخیره می‌کنیم
  res.json(tasks[taskIndex]); // تسک به‌روز شده رو برمی‌گردونیم
};

// حذف تسک بر اساس ID
exports.deleteTask = (req, res) => {
  let tasks = loadTasks(); // داده‌های فعلی رو بارگذاری می‌کنیم
  const taskId = parseInt(req.params.id);

  const initialLength = tasks.length;
  // فقط تسک‌هایی که ID شون با تسک مورد نظر یکی نیست رو نگه می‌داریم
  tasks = tasks.filter((t) => t.id !== taskId);

  if (tasks.length === initialLength) {
    // اگه طول آرایه تغییر نکرده بود، یعنی تسکی با اون ID پیدا نشده
    return res.status(404).json({ message: "تسک یافت نشد." });
  }

  saveTasks(tasks); // تغییرات رو توی فایل ذخیره می‌کنیم
  res.status(204).send(); // معمولا برای حذف موفق، کد 204 (No Content) برگردونده میشه
};
