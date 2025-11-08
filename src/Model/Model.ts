// Model/model.ts
import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/db';

// Модель User
class User extends Model {
  public id!: number;
  public name!: string;
  public email!: string;
  public image?: string;
  public role!: string;
}

// Модель Product
class Product extends Model {
  public id!: number;
  public name!: string;
  public photo!: string;        // ← вы использовали 'photo' в старом коде, а не 'image'
  public price!: number;
  public description!: string;
}

// Инициализация User
User.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  role: {
    type: DataTypes.STRING,
    defaultValue: 'user',
  },
}, {
  sequelize,
  modelName: 'User',
  tableName: 'users',
});

// Инициализация Product
Product.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  photo: { // ← важно: должно совпадать с названием в модели
    type: DataTypes.STRING,
    allowNull: false,
  },
  price: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  sequelize,
  modelName: 'Product',
  tableName: 'products',
});

// Именованный экспорт
export { User, Product };