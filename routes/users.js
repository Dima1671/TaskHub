const express = require('express');
const { User } = require('../models');

const router = express.Router();


router.post('/', async (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: "Ім'я та email обов'язкові" });
    }
    const user = await User.create({ name, email });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});

module.exports = router;