const { sequelize, Sequelize } = require('../config/database');
const UserModel = require('./User');
const TaskModel = require('./Task');

const User = UserModel(sequelize);
const Task = TaskModel(sequelize);

User.hasMany(Task, { foreignKey: 'userId', onDelete: 'CASCADE' });
Task.belongsTo(User, { foreignKey: 'userId' });

module.exports = { sequelize, Sequelize, User, Task };
