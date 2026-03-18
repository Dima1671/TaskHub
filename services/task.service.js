const { Task, Attachment } = require('../models');
const { Op } = require('sequelize');

class TaskService {
  static async getTasks(query) {
    const { status, priority, search, sort, order, page = 1, limit = 10 } = query;
    const where = {};
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }
    const orderConfig = [[sort || 'createdAt', order ? order.toUpperCase() : 'DESC']];
    const offset = (page - 1) * limit;

    return await Task.findAndCountAll({
      where, order: orderConfig, limit: parseInt(limit), offset: parseInt(offset)
    });
  }

  static async createTask(data) {
    return await Task.create(data);
  }


  static async getTaskById(id) {
    const task = await Task.findByPk(id, { include: ['attachments'] });
    if (!task) throw Object.assign(new Error('Task not found'), { status: 404 });
    return task;
  }


  static async updateTask(id, data) {
    const task = await Task.findByPk(id);
    if (!task) throw Object.assign(new Error('Task not found'), { status: 404 });
    return await task.update(data);
  }

 
  static async deleteTask(id) {
    const task = await Task.findByPk(id);
    if (!task) throw Object.assign(new Error('Task not found'), { status: 404 });
    await task.destroy();
    return { message: 'Task successfully deleted' };
  }
}

module.exports = TaskService;