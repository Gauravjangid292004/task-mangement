const prisma = require("../config/db");

exports.createTask = async (req, res) => {
  const { title, description } = req.body;
  const task = await prisma.task.create({
    data: { title, description, userId: req.user.id },
  });
  res.json(task);
};

exports.getTasks = async (req, res) => {
  const tasks = await prisma.task.findMany({ where: { userId: req.user.id } });
  res.json(tasks);
};

exports.updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  const task = await prisma.task.updateMany({
    where: { id: Number(id), userId: req.user.id },
    data: { title, description, status },
  });

  if (task.count === 0) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task updated" });
};

exports.deleteTask = async (req, res) => {
  const { id } = req.params;

  const task = await prisma.task.deleteMany({ where: { id: Number(id), userId: req.user.id } });

  if (task.count === 0) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
};
