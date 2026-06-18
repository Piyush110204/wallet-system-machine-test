const { Op, fn, col, literal } = require('sequelize');
const { sequelize, WalletTransaction, Kyc, User } = require('../models');
const AppError = require('../utils/AppError');
const { DAILY_DEBIT_LIMIT, KYC_STATUS, TRANSACTION_TYPES } = require('../utils/constants');

const toNumber = (value) => Number.parseFloat(value || 0);

const getBalance = async (userId, options = {}) => {
  const credit = await WalletTransaction.sum('amount', {
    where: {
      userId,
      transactionType: TRANSACTION_TYPES.CREDIT
    },
    transaction: options.transaction
  });

  const debit = await WalletTransaction.sum('amount', {
    where: {
      userId,
      transactionType: TRANSACTION_TYPES.DEBIT
    },
    transaction: options.transaction
  });

  return Number((toNumber(credit) - toNumber(debit)).toFixed(2));
};

const credit = async (userId, { amount, description }) => {
  const transactionRecord = await WalletTransaction.create({
    userId,
    transactionType: TRANSACTION_TYPES.CREDIT,
    amount,
    description: description || 'Wallet credit'
  });

  const balance = await getBalance(userId);

  return {
    transaction: transactionRecord,
    balance
  };
};

const debit = async (userId, { amount, description }) => {
  const debitAmount = toNumber(amount);

  return sequelize.transaction(async (transaction) => {
    await User.findByPk(userId, {
      transaction,
      lock: transaction.LOCK.UPDATE
    });

    const approvedKyc = await Kyc.findOne({
      where: {
        userId,
        status: KYC_STATUS.APPROVED
      },
      transaction
    });

    if (!approvedKyc) {
      throw new AppError('KYC approval is required before debit', 403);
    }

    const balance = await getBalance(userId, { transaction });

    if (balance < debitAmount) {
      throw new AppError('Insufficient wallet balance', 400);
    }

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const todayDebits = await WalletTransaction.sum('amount', {
      where: {
        userId,
        transactionType: TRANSACTION_TYPES.DEBIT,
        createdAt: {
          [Op.between]: [startOfDay, endOfDay]
        }
      },
      transaction
    });

    if (toNumber(todayDebits) + debitAmount > DAILY_DEBIT_LIMIT) {
      throw new AppError(`Daily debit limit of ${DAILY_DEBIT_LIMIT} exceeded`, 400);
    }

    const transactionRecord = await WalletTransaction.create({
      userId,
      transactionType: TRANSACTION_TYPES.DEBIT,
      amount,
      description: description || 'Wallet debit'
    }, { transaction });

    return {
      transaction: transactionRecord,
      balance: Number((balance - debitAmount).toFixed(2))
    };
  });
};

const getHistory = async (userId, { page = 1, limit = 10 }) => {
  const currentPage = Number(page);
  const pageSize = Number(limit);
  const offset = (currentPage - 1) * pageSize;

  const { rows, count } = await WalletTransaction.findAndCountAll({
    where: { userId },
    order: [['createdAt', 'DESC']],
    limit: pageSize,
    offset
  });

  return {
    transactions: rows,
    pagination: {
      page: currentPage,
      limit: pageSize,
      total: count,
      totalPages: Math.ceil(count / pageSize)
    }
  };
};

module.exports = {
  getBalance,
  credit,
  debit,
  getHistory
};
