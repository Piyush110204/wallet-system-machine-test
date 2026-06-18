const kycService = require('../services/kycService');
const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/apiResponse');

const submitKyc = asyncHandler(async (req, res) => {
  const kyc = await kycService.submitKyc(req.user.id, req.body);
  return successResponse(res, 201, 'KYC submitted successfully', { kyc });
});

const getPendingKycs = asyncHandler(async (req, res) => {
  const kycs = await kycService.getPendingKycs();
  return successResponse(res, 200, 'Pending KYC requests fetched successfully', { kycs });
});

const updateKycStatus = asyncHandler(async (req, res) => {
  const kyc = await kycService.updateKycStatus(req.params.id, req.user.id, req.body);
  return successResponse(res, 200, 'KYC updated successfully', { kyc });
});

module.exports = {
  submitKyc,
  getPendingKycs,
  updateKycStatus
};
