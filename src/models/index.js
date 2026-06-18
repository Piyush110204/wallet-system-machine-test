const sequelize = require('../config/database');
const User = require('./user');
const Kyc = require('./kyc');
const KycAuditLog = require('./kycAuditLog');
const WalletTransaction = require('./walletTransaction');

const models = {
  User,
  Kyc,
  KycAuditLog,
  WalletTransaction
};

User.hasMany(Kyc, { foreignKey: 'userId', as: 'kycs' });
Kyc.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(Kyc, { foreignKey: 'approvedBy', as: 'approvedKycs' });
Kyc.belongsTo(User, { foreignKey: 'approvedBy', as: 'approver' });

Kyc.hasMany(KycAuditLog, { foreignKey: 'kycId', as: 'auditLogs' });
KycAuditLog.belongsTo(Kyc, { foreignKey: 'kycId', as: 'kyc' });
User.hasMany(KycAuditLog, { foreignKey: 'performedBy', as: 'kycActions' });
KycAuditLog.belongsTo(User, { foreignKey: 'performedBy', as: 'performer' });

User.hasMany(WalletTransaction, { foreignKey: 'userId', as: 'walletTransactions' });
WalletTransaction.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  sequelize,
  ...models
};
