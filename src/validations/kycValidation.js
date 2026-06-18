const { body, param } = require('express-validator');
const { KYC_STATUS } = require('../utils/constants');

const submitKycValidation = [
  body('documentNumber').trim().notEmpty().withMessage('Document number is required'),
  body('documentType').trim().notEmpty().withMessage('Document type is required')
];

const updateKycValidation = [
  param('id').isInt({ min: 1 }).withMessage('Valid KYC id is required'),
  body('status')
    .isIn([KYC_STATUS.APPROVED, KYC_STATUS.REJECTED])
    .withMessage('Status must be APPROVED or REJECTED'),
  body('remarks').optional({ nullable: true }).trim().isLength({ max: 1000 }).withMessage('Remarks are too long')
];

module.exports = {
  submitKycValidation,
  updateKycValidation
};
