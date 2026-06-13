const { User } = require('../models');
const { Op } = require('sequelize');

exports.register = async (req, res) => {
  try {
    const { email, username, password, firstName, lastName, phone } = req.body;

    if (!email || !username || !password) {
      return res.status(400).json({ error: true, message: 'Email, username, and password required' });
    }

    const existingUser = await User.findOne({
      where: { [Op.or]: [{ email }, { username }] }
    });

    if (existingUser) {
      return res.status(400).json({ error: true, message: 'Email or username already exists' });
    }

    const user = await User.create({ email, username, password, firstName, lastName, phone });

    res.status(201).json({
      error: false,
      message: 'User registered successfully',
      data: {
        id: user.id,
        email: user.email,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName
      }
    });
  } catch (error) {
    res.status(500).json({ error: true, message: 'Registration failed', details: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: true, message: 'Email and password required' });
    }

    const user = await User.findOne({ where: { email } });

    if (!user || user.password !== password) {
      return res.status(401).json({ error: true, message: 'Invalid email or password' });
    }

    res.json({
      error: false,
      message: 'Login successful',
      data: {
        id: user.id,
        email: user.email,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName
      }
    });
  } catch (error) {
    res.status(500).json({ error: true, message: 'Login failed', details: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] },
      order: [['createdAt', 'DESC']]
    });
    res.json({ error: false, message: 'Users retrieved', count: users.length, data: users });
  } catch (error) {
    res.status(500).json({ error: true, message: 'Failed to retrieve users', details: error.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
    if (!user) {
      return res.status(404).json({ error: true, message: 'User not found' });
    }
    res.json({ error: false, message: 'User retrieved', data: user });
  } catch (error) {
    res.status(500).json({ error: true, message: 'Failed to retrieve user', details: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, phone, username } = req.body;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ error: true, message: 'User not found' });
    }

    if (username && username !== user.username) {
      const existing = await User.findOne({ where: { username } });
      if (existing) {
        return res.status(400).json({ error: true, message: 'Username already exists' });
      }
    }

    await user.update({ firstName, lastName, phone, username });
    res.json({ error: false, message: 'User updated successfully', data: user });
  } catch (error) {
    res.status(500).json({ error: true, message: 'Failed to update user', details: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ error: true, message: 'User not found' });
    }
    await user.destroy();
    res.json({ error: false, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: true, message: 'Failed to delete user', details: error.message });
  }
};
