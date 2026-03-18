const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const taskRoutes = require('./routes/tasks');
const userRoutes = require('./routes/users');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json()); 


app.use('/tasks', taskRoutes);
app.use('/users', userRoutes);


app.use(errorHandler);

const PORT = 3000;


sequelize.sync({ alter: true }).then(() => {
  console.log('✅ Базу даних синхронізовано');
  app.listen(PORT, () => {
    console.log(`🚀 Сервер запущено на http://localhost:${PORT}`);
  });
}).catch(err => console.error('Помилка підключення до БД:', err));