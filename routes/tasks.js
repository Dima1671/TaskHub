const express = require('express');
const multer = require('multer');
const TaskService = require('../services/task.service');
const { validateTask } = require('../middlewares/validation');
const { Attachment } = require('../models');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', async (req, res, next) => {
  try {
    const result = await TaskService.getTasks(req.query);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
});

router.post('/', validateTask, async (req, res, next) => {
  try {
    const task = await TaskService.createTask(req.body);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
});

router.post('/:id/attachments', upload.array('files', 3), async (req, res, next) => {
  try {
    const taskId = req.params.id;
    const files = req.files;
    if (!files || files.length === 0) return res.status(400).json({ message: 'Файли не завантажено' });

    const attachments = await Promise.all(files.map(file => {
      return Attachment.create({
        taskId, filename: file.originalname, path: file.path, mimetype: file.mimetype, size: file.size
      });
    }));
    res.status(201).json(attachments);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const task = await TaskService.getTaskById(req.params.id);
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});


router.patch('/:id', async (req, res, next) => {
  try {
    const task = await TaskService.updateTask(req.params.id, req.body);
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});


router.delete('/:id', async (req, res, next) => {
  try {
    const result = await TaskService.deleteTask(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
});


router.get('/:id/attachments', async (req, res, next) => {
  try {
    const files = await Attachment.findAll({ where: { taskId: req.params.id } });
    res.status(200).json(files);
  } catch (error) {
    next(error);
  }
});
module.exports = router;