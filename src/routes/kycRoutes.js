const express = require('express');
const kycController = require('../controllers/kycController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const validate = require('../validations/validationHandler');
const { USER_ROLES } = require('../utils/constants');
const { submitKycValidation, updateKycValidation } = require('../validations/kycValidation');

const router = express.Router();

router.post(
  '/kyc/submit',
  authMiddleware,
  roleMiddleware(USER_ROLES.USER),
  submitKycValidation,
  validate,
  kycController.submitKyc
);

router.get(
  '/admin/kyc/pending',
  authMiddleware,
  roleMiddleware(USER_ROLES.ADMIN),
  kycController.getPendingKycs
);

router.patch(
  '/admin/kyc/:id',
  authMiddleware,
  roleMiddleware(USER_ROLES.ADMIN),
  updateKycValidation,
  validate,
  kycController.updateKycStatus
);

module.exports = router;
