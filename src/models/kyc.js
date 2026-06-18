const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { KYC_STATUS } = require('../utils/constants');

const Kyc = sequelize.define('Kyc', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  documentNumber: {
    type: DataTypes.STRING,
    allowNull: false
  },
  documentType: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM(KYC_STATUS.PENDING, KYC_STATUS.APPROVED, KYC_STATUS.REJECTED),
    allowNull: false,
    defaultValue: KYC_STATUS.PENDING
  },
  remarks: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  approvedBy: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  approvedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'kycs'
});

module.exports = Kyc;
