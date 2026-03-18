const TaskService = require('../services/task.service');
const { Task } = require('../models');


jest.mock('../models', () => ({
  Task: { findAndCountAll: jest.fn(), create: jest.fn() }
}));

describe('TaskService Unit Tests', () => {
  afterEach(() => jest.clearAllMocks());

  test('createTask має створювати нову задачу', async () => {
    const mockData = { title: 'Test Task', userId: 1 };
    

    Task.create.mockResolvedValue({ id: 1, ...mockData });

    // Викликаємо наш сервіс
    const result = await TaskService.createTask(mockData);

   
    expect(Task.create).toHaveBeenCalledWith(mockData);
    expect(result.id).toBe(1);
    expect(result.title).toBe('Test Task');
  });
});