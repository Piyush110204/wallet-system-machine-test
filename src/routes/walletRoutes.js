const express = require('express');
const walletController = require('../controllers/walletController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const validate = require('../validations/validationHandler');
const { USER_ROLES } = require('../utils/constants');
const { creditValidation, debitValidation, historyValidation } = require('../validations/walletValidation');

const router = express.Router();

router.use(authMiddleware, roleMiddleware(USER_ROLES.USER));

router.post('/wallet/credit', creditValidation, validate, walletController.credit);
router.post('/wallet/debit', debitValidation, validate, walletController.debit);
router.get('/wallet/balance', walletController.getBalance);
router.get('/wallet/history', historyValidation, validate, walletController.getHistory);

module.exports = router;
