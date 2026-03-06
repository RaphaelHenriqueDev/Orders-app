import { DataTypes } from 'sequelize'
import sequelize from '../db/conn.js'

const Order = sequelize.define('Orders', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  numeroPedido: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },

  valorTotal: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },

  dataCriacao: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
})

export default Order
