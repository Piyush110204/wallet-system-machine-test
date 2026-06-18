const { sequelize, Kyc, KycAuditLog, User } = require('../models');
const AppError = require('../utils/AppError');
const { KYC_STATUS, KYC_ACTION } = require('../utils/constants');

const submitKyc = async (userId, payload) => {
  return sequelize.transaction(async (transaction) => {
    const existingPendingOrApproved = await Kyc.findOne({
      where: {
        userId,
        status: [KYC_STATUS.PENDING, KYC_STATUS.APPROVED]
      },
      transaction,
      lock: transaction.LOCK.UPDATE
    });

    if (existingPendingOrApproved) {
      throw new AppError('A pending or approved KYC already exists', 409);
    }

    const kyc = await Kyc.create({
      userId,
      documentNumber: payload.documentNumber,
      documentType: payload.documentType,
      status: KYC_STATUS.PENDING
    }, { transaction });

    await KycAuditLog.create({
      kycId: kyc.id,
      action: KYC_ACTION.SUBMITTED,
      performedBy: userId,
      remarks: 'KYC submitted'
    }, { transaction });

    return kyc;
  });
};

const getPendingKycs = async () => {
  return Kyc.findAll({
    where: { status: KYC_STATUS.PENDING },
    include: [{
      model: User,
      as: 'user',
      attributes: ['id', 'name', 'email']
    }],
    order: [['createdAt', 'ASC']]
  });
};

const updateKycStatus = async (kycId, adminId, { status, remarks }) => {
  return sequelize.transaction(async (transaction) => {
    const kyc = await Kyc.findByPk(kycId, {
      transaction,
      lock: transaction.LOCK.UPDATE
    });

    if (!kyc) {
      throw new AppError('KYC request not found', 404);
    }

    if (kyc.status !== KYC_STATUS.PENDING) {
      throw new AppError('Only pending KYC requests can be updated', 409);
    }

    kyc.status = status;
    kyc.remarks = remarks || null;
    kyc.approvedBy = adminId;
    kyc.approvedAt = new Date();
    await kyc.save({ transaction });

    await KycAuditLog.create({
      kycId: kyc.id,
      action: status === KYC_STATUS.APPROVED ? KYC_ACTION.APPROVED : KYC_ACTION.REJECTED,
      performedBy: adminId,
      remarks: remarks || null
    }, { transaction });

    return kyc;
  });
};

module.exports = {
  submitKyc,
  getPendingKycs,
  updateKycStatus
};
