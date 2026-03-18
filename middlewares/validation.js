const Joi = require('joi');

const taskSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  description: Joi.string().allow('', null),
  status: Joi.string().valid('open', 'done'),
  priority: Joi.number().integer().min(1).max(5),
  userId: Joi.number().integer().required()
});

const validateTask = (req, res, next) => {
  const { error } = taskSchema.validate(req.body);
  if (error) {
    const err = new Error(error.details[0].message);
    err.status = 400;
    return next(err);
  }
  next();
};

module.exports = { validateTask };