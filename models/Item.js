import { DataTypes } from 'sequelize'
import sequelize from '../db/conn.js'
import Order from './Order.js'

const Item = sequelize.define('Items', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  idItem: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  quantidadeItem: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  valorItem: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
})

Order.hasMany(Item, {
  foreignKey: 'orderId',
})

Item.belongsTo(Order, {
  foreignKey: 'orderId',
})

export default Item
