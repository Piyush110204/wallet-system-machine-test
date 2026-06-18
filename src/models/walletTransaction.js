const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { TRANSACTION_TYPES } = require('../utils/constants');

const WalletTransaction = sequelize.define('WalletTransaction', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  transactionType: {
    type: DataTypes.ENUM(TRANSACTION_TYPES.CREDIT, TRANSACTION_TYPES.DEBIT),
    allowNull: false
  },
  amount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  description: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'wallet_transactions',
  updatedAt: false
});

module.exports = WalletTransaction;
