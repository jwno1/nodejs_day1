const { Task, User } = require('../models');

exports.createTask = async (req, res) => {
  try {
    const { userId, title, description, status, priority, dueDate } = req.body;

    if (!userId || !title) {
      return res.status(400).json({ error: true, message: 'userId and title required' });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ error: true, message: 'User not found' });
    }

    const task = await Task.create({
      userId, title, description,
      status: status || 'pending',
      priority: priority || 'medium',
      dueDate
    });

    res.status(201).json({ error: false, message: 'Task created successfully', data: task });
  } catch (error) {
    res.status(500).json({ error: true, message: 'Failed to create task', details: error.message });
  }
};

exports.getAllTasks = async (req, res) => {
  try {
    const { status, priority, userId } = req.query;
    const where = {};
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (userId) where.userId = userId;

    const tasks = await Task.findAll({
      where,
      include: { model: User, attributes: ['id', 'email', 'username', 'firstName', 'lastName'] },
      order: [['createdAt', 'DESC']]
    });

    res.json({ error: false, message: 'Tasks retrieved', count: tasks.length, data: tasks });
  } catch (error) {
    res.status(500).json({ error: true, message: 'Failed to retrieve tasks', details: error.message });
  }
};

exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id, {
      include: { model: User, attributes: ['id', 'email', 'username', 'firstName', 'lastName'] }
    });
    if (!task) {
      return res.status(404).json({ error: true, message: 'Task not found' });
    }
    res.json({ error: false, message: 'Task retrieved', data: task });
  } catch (error) {
    res.status(500).json({ error: true, message: 'Failed to retrieve task', details: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority, dueDate } = req.body;

    const task = await Task.findByPk(id);
    if (!task) {
      return res.status(404).json({ error: true, message: 'Task not found' });
    }

    await task.update({
      title: title || task.title,
      description: description !== undefined ? description : task.description,
      status: status || task.status,
      priority: priority || task.priority,
      dueDate: dueDate || task.dueDate
    });

    res.json({ error: false, message: 'Task updated successfully', data: task });
  } catch (error) {
    res.status(500).json({ error: true, message: 'Failed to update task', details: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) {
      return res.status(404).json({ error: true, message: 'Task not found' });
    }
    await task.destroy();
    res.json({ error: false, message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: true, message: 'Failed to delete task', details: error.message });
  }
};
