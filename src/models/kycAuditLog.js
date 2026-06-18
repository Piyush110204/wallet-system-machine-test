const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { KYC_ACTION } = require('../utils/constants');

const KycAuditLog = sequelize.define('KycAuditLog', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  kycId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  action: {
    type: DataTypes.ENUM(KYC_ACTION.SUBMITTED, KYC_ACTION.APPROVED, KYC_ACTION.REJECTED),
    allowNull: false
  },
  performedBy: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  remarks: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'kyc_audit_logs',
  updatedAt: false
});

module.exports = KycAuditLog;
