const walletService = require('../services/walletService');
const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/apiResponse');

const credit = asyncHandler(async (req, res) => {
  const data = await walletService.credit(req.user.id, req.body);
  return successResponse(res, 201, 'Wallet credited successfully', data);
});

const debit = asyncHandler(async (req, res) => {
  const data = await walletService.debit(req.user.id, req.body);
  return successResponse(res, 201, 'Wallet debited successfully', data);
});

const getBalance = asyncHandler(async (req, res) => {
  const balance = await walletService.getBalance(req.user.id);
  return successResponse(res, 200, 'Wallet balance fetched successfully', { balance });
});

const getHistory = asyncHandler(async (req, res) => {
  const data = await walletService.getHistory(req.user.id, req.query);
  return successResponse(res, 200, 'Wallet history fetched successfully', data);
});

module.exports = {
  credit,
  debit,
  getBalance,
  getHistory
};
