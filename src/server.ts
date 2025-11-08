// server.ts
import 'dotenv/config';
import express, { Request, Response } from 'express';
import sequelize from './config/db';
import { User, Product } from './Model/Model';

const app = express();
app.use(express.json());

app.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

const PORT = 3000;

sequelize.authenticate()
  .then(() => {
    console.log('✅ Подключение к БД успешно');
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
    });
  })
  .catch((err: Error) => {
    console.error('❌ Не удалось подключиться к БД:', err);
  });