const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize('taskhub_db', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});
    
const User = sequelize.define('User', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
});

const Task = sequelize.define('Task', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  status: { type: DataTypes.ENUM('open', 'done'), defaultValue: 'open' },
  priority: { type: DataTypes.INTEGER, defaultValue: 3 },
});

const Attachment = sequelize.define('Attachment', {
  filename: { type: DataTypes.STRING, allowNull: false },
  path: { type: DataTypes.STRING, allowNull: false },
  mimetype: { type: DataTypes.STRING },
  size: { type: DataTypes.INTEGER },
});

User.hasMany(Task, { foreignKey: 'userId', as: 'tasks' });
Task.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Task.hasMany(Attachment, { foreignKey: 'taskId', as: 'attachments', onDelete: 'CASCADE' });
Attachment.belongsTo(Task, { foreignKey: 'taskId' });

module.exports = { sequelize, User, Task, Attachment };